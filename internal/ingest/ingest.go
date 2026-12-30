// Package ingest translates wire.Envelope events into state-store
// writes. It is the only path data takes from the UDS layer into
// SQLite, and the only place v0 contains business logic — everything
// else is plumbing.
package ingest

import (
	"context"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"log/slog"
	"sync"
	"time"

	"github.com/bolkedebruin/openaps/codec"
	"github.com/bolkedebruin/openaps/internal/events"
	"github.com/bolkedebruin/openaps/internal/store"
	"github.com/bolkedebruin/openaps/wire"
)

// Ingestor owns the store handle and turns wire events into rows.
// One Ingestor is shared by all connection goroutines; the underlying
// store handles its own write serialisation.
//
// Pub, when non-nil, receives a fan-out copy of every successfully
// decoded telemetry envelope (RawFrame after decode, or a legacy
// Telemetry frame as-received). Per-event publish happens after the
// state-store writes so subscribers never see a row the daemon failed
// to persist.
//
// Probe, when non-nil, receives a non-blocking signal on every
// successful telemetry ingest. The probe's SQL gate
// (model_code/software_version IS NULL) makes redundant signals cheap,
// so this side doesn't deduplicate.
type Ingestor struct {
	S     *store.Store
	Pub   *events.Publisher
	Probe chan<- struct{}

	// Router, when non-nil, dispatches Envelope_Send / Envelope_Broadcast
	// frames received from peer connections (typically the inv-driver
	// CLI) to a named backend (typically the active ecu-zb publisher).
	// Without a Router these envelopes are dropped with a log line.
	Router Router

	// RouteBackend names the backend that receives downstream Send /
	// Broadcast envelopes routed through Router. Empty disables routing.
	RouteBackend string

	// ControllerBackends names the set of peer backends permitted to
	// inject Envelope_Send / Envelope_Broadcast frames. A peer whose
	// Hello backend is not on this list is refused. The publisher
	// backend named in RouteBackend is always refused (loopback). Empty
	// list disables Send/Broadcast routing entirely.
	ControllerBackends []string

	// ControllerUIDs is the OS-level UID allow-list for peers permitted
	// to inject Envelope_Send / Envelope_Broadcast. The peer UID is
	// resolved at connect time via SO_PEERCRED (Linux). A nil/empty list
	// disables the UID gate (legacy / non-Linux); a non-empty list
	// rejects any UID not listed. The Hello.Backend string remains
	// informational and ControllerBackends still gates by backend name.
	ControllerUIDs []int

	// protMu guards latestProt, the most-recent Protection envelope per
	// inverter UID. Kept in memory (not the store) and replayed to
	// subscribers on attach so a late-joining ecu-sunspec sees current
	// grid-protection state without waiting for the next poll cycle.
	protMu     sync.RWMutex
	ctMu       sync.RWMutex
	lastCT     *wire.CTSample
	latestProt map[string]*wire.Protection
	// protPages buffers the latest paged protection reply frame per
	// inverter UID, keyed by page id (0xDD/0xDE/0xD9), so the 3 pages
	// (which arrive as separate replies) can be decoded together.
	protPages map[string]map[byte][]byte
	// protSig is the last-logged decoded-values signature per UID, so a
	// steady poll only logs grid-protection state when it changes.
	protSig map[string]string
	// protValues caches the latest decoded protection values per UID, keyed
	// by APsystems 2-letter code in native units (V, Hz, s). Populated
	// alongside latestProt from DecodeProtectionReply.Values so callers can
	// read native values without re-decoding the wire.Protection proto.
	protValues map[string]map[string]float64
	// protSeen marks UIDs already given their one-shot startup protection
	// read (on first telemetry), so reads are on-demand (first-seen +
	// after-write) rather than a continuous poll.
	protSeen map[string]bool
	// protLastSeen is the wall-clock of the last telemetry per UID. A gap
	// larger than protReseenGap means the inverter dropped and rejoined, so
	// the first-seen path (startup read + reconcile) is re-armed — this is how
	// a setting applied while the inverter was dark gets pushed when it returns.
	protLastSeen map[string]time.Time
	// protValueSeq is a per-UID monotonic counter incremented each time
	// cacheProtectionValues updates the values map.  Callers can compare
	// the sequence before and after a send to detect a stale cache.
	protValueSeq map[string]uint64

	// OnFirstSeen, when non-nil, is called in a new goroutine the first
	// time telemetry is received for a UID.  The model code is resolved
	// by the hook implementation (e.g. from the state store).
	// Intended for hooking VerifyStartup from the gridprofile reconciler.
	OnFirstSeen func(uid string)

	// PairingResults, when non-nil, receives every inbound PairingCmdResult
	// so the pairing transport can correlate it (by req_id) to the waiting
	// primitive. Implemented by *pairing.Transport. Lives here to avoid an
	// ingest -> pairing import.
	PairingResults PairingResultSink
	// protFamily caches whether each UID is DS3-family (from telemetry),
	// so a protection reply whose inferred family contradicts the known
	// model is rejected (guards against reply cross-talk on the modem).
	protFamily map[string]bool
	// modelByUID caches each UID's model code from its info reply so a
	// telemetry reply can be decoded with the right field layout. The
	// shared 0xBB DS3-class reply (DS3, QS2, …) is disambiguated only by
	// the model code; until an info reply arrives the model is unknown
	// and the reply decodes as DS3. Guarded by protMu.
	modelByUID map[string]uint8
	// capReassertAt is the wall-clock of the last output-cap re-assert per
	// UID, rate-limiting re-sends to an inverter that won't hold its cap.
	// Guarded by protMu.
	capReassertAt map[string]time.Time
	// protReadQueue serialises on-demand reads through a single worker so
	// queries are spaced on the wire (concurrent unspaced reads make
	// ecu-zb's single-frame reassembly cross-talk between inverters).
	protReadOnce  sync.Once
	protReadQueue chan string

	// online tracker maintains per-uid online/offline transitions (debounced
	// for offline so radio flaps don't spam the events log) and fleet-level
	// sunrise/sundown. See online_events.go. Started by StartOnlineSweep.
	// Initialised exactly once via onlineOnce.
	onlineOnce sync.Once
	online     *onlineTracker

	// faults tracker maintains per-uid fault-bit transitions and emits
	// fault_raised / fault_cleared events into the store with the live
	// grid context at the moment of the transition. See fault_events.go.
	// Initialised exactly once via faultsOnce on first markFaults call.
	faultsOnce sync.Once
	faults     *faultTracker
}

// cacheProtection stores the latest Protection per UID for replay.
func (in *Ingestor) cacheProtection(p *wire.Protection) {
	if p.GetPeerUid() == "" {
		return
	}
	in.protMu.Lock()
	if in.latestProt == nil {
		in.latestProt = make(map[string]*wire.Protection)
	}
	in.latestProt[p.GetPeerUid()] = p
	in.protMu.Unlock()
}

// SnapshotProtection returns a copy of the latest Protection per UID,
// for replay to a newly-attached subscriber.
func (in *Ingestor) SnapshotProtection() []*wire.Protection {
	in.protMu.RLock()
	defer in.protMu.RUnlock()
	out := make([]*wire.Protection, 0, len(in.latestProt))
	for _, p := range in.latestProt {
		out = append(out, p)
	}
	return out
}

// peerUIDUnknown is the sentinel meaning "no peer UID was resolved".
// On non-Linux hosts and from in-process test callers the UID gate is
// implicitly bypassed when ControllerUIDs is empty.
const peerUIDUnknown = -1

// Router is the subset of ipc.Server the Ingestor needs to forward
// downstream envelopes. Lives here to avoid an ingest -> ipc import.
type Router interface {
	SendToBackend(backend string, env *wire.Envelope) bool
}

// PairingResultSink receives inbound PairingCmdResult envelopes for req_id
// correlation. Implemented by *pairing.Transport. Deliver returns false when
// no waiter is registered (late/duplicate/unknown id) — informational only.
type PairingResultSink interface {
	Deliver(res *wire.PairingCmdResult) bool
}

// Handle dispatches an Envelope by oneof body. Returns an error only
// on hard malformed input; transient DB errors are returned so the
// connection layer can decide whether to drop the peer.
//
// Handle does not resolve the peer's OS UID; the ControllerUIDs gate is
// implicitly skipped. Callers that have a verified peer UID should call
// HandleWithPeer instead so the gate fires for downstream injections.
func (in *Ingestor) Handle(ctx context.Context, backend string, env *wire.Envelope) error {
	return in.HandleWithPeer(ctx, peerUIDUnknown, backend, env)
}

// HandleWithPeer is Handle with the verified peer UID supplied. Used by
// the IPC server to feed SO_PEERCRED-resolved credentials into the
// downstream-injection gate. peerUID == peerUIDUnknown disables the UID
// check (matches Handle behaviour).
func (in *Ingestor) HandleWithPeer(ctx context.Context, peerUID int, backend string, env *wire.Envelope) error {
	switch b := env.GetBody().(type) {
	case *wire.Envelope_Hello:
		if b.Hello == nil {
			return fmt.Errorf("hello envelope without body")
		}
		slog.Debug("ingest hello",
			"backend", b.Hello.GetBackend(), "version", b.Hello.GetVersion(),
			"hostname", b.Hello.GetHostname(), "role", b.Hello.GetRole().String())
		return nil
	case *wire.Envelope_Telemetry:
		if b.Telemetry == nil {
			return fmt.Errorf("telemetry envelope without body")
		}
		if err := in.handleTelemetry(ctx, b.Telemetry); err != nil {
			return err
		}
		in.publish(env)
		return nil
	case *wire.Envelope_RawFrame:
		if b.RawFrame == nil {
			return fmt.Errorf("raw_frame envelope without body")
		}
		return in.handleRawFrame(ctx, b.RawFrame)
	case *wire.Envelope_Info:
		if b.Info == nil {
			return fmt.Errorf("inverter_info envelope without body")
		}
		if err := in.handleInverterInfo(ctx, b.Info); err != nil {
			return err
		}
		in.publish(env)
		return nil
	case *wire.Envelope_Protection:
		if b.Protection == nil {
			return fmt.Errorf("protection envelope without body")
		}
		in.cacheProtection(b.Protection)
		in.publish(env)
		return nil
	case *wire.Envelope_CtSample:
		if b.CtSample == nil {
			return fmt.Errorf("ct_sample envelope without body")
		}
		in.cacheCTSample(b.CtSample)
		in.publish(env)
		return nil
	case *wire.Envelope_DecodeFailed:
		if b.DecodeFailed == nil {
			return fmt.Errorf("decode_failed envelope without body")
		}
		df := b.DecodeFailed
		return in.S.AppendDecodeFailed(ctx, df.GetTsMs(), df.GetShortAddr(), df.GetError(), df.GetRawHex())
	case *wire.Envelope_Send, *wire.Envelope_Broadcast:
		return in.routeDownstream(peerUID, backend, env)
	case *wire.Envelope_PairingResult:
		if b.PairingResult == nil {
			return fmt.Errorf("pairing_result envelope without body")
		}
		// Only the registered bus backend (the same backend that executes
		// pairing primitives) may deliver results. Reject a forged result
		// from a second publisher; non-fatal (log + drop).
		if in.RouteBackend == "" || backend != in.RouteBackend {
			slog.Warn("ingest pairing_result dropped: not from the bus backend", "backend", backend, "bus_backend", in.RouteBackend)
			return nil
		}
		if in.PairingResults == nil {
			slog.Warn("ingest pairing_result dropped: no pairing transport configured")
			return nil
		}
		if !in.PairingResults.Deliver(b.PairingResult) {
			slog.Debug("ingest pairing_result had no waiter (late/duplicate)", "req_id", b.PairingResult.GetReqId())
		}
		return nil
	case nil:
		return fmt.Errorf("envelope without body")
	default:
		return fmt.Errorf("unhandled envelope body type %T", b)
	}
}

// routeDownstream forwards an Envelope_Send / Envelope_Broadcast to the
// configured backend via Router. Three gates apply:
//
//  1. sender backend must not equal RouteBackend (loopback).
//  2. sender backend must be on ControllerBackends.
//  3. when ControllerUIDs is non-empty and peerUID != peerUIDUnknown,
//     peerUID must be on ControllerUIDs.
func (in *Ingestor) routeDownstream(peerUID int, sender string, env *wire.Envelope) error {
	if in.Router == nil || in.RouteBackend == "" {
		slog.Warn("ingest downstream envelope dropped: no router/backend configured")
		return nil
	}
	if sender == in.RouteBackend {
		return fmt.Errorf("downstream route refused: sender backend %q matches RouteBackend (loopback)", sender)
	}
	if !isControllerBackend(in.ControllerBackends, sender) {
		return fmt.Errorf("downstream route refused: sender backend %q is not an allowed controller", sender)
	}
	if len(in.ControllerUIDs) > 0 && peerUID != peerUIDUnknown && !isControllerUID(in.ControllerUIDs, peerUID) {
		return fmt.Errorf("downstream route refused: peer uid=%d not in controller-uids allow-list", peerUID)
	}
	if !in.Router.SendToBackend(in.RouteBackend, env) {
		return fmt.Errorf("downstream route to backend %q failed (publisher absent or queue full)", in.RouteBackend)
	}
	in.maybeReadAfterWrite(env)
	in.auditWrite(env, sender)
	in.recordCapIntent(env, sender)
	return nil
}

// auditWrite appends a power_cap_set or protection_set event when the routed
// Send is recognised as such, attributing it to the originating controller
// backend. Detail is left empty for v1 — the value flows back via the read-back
// (DA for set-power; the protection-page decode for protection writes).
func (in *Ingestor) auditWrite(env *wire.Envelope, sender string) {
	s := env.GetSend()
	if s == nil || in.S == nil {
		return
	}
	frame := s.GetFrame()
	var kind string
	switch {
	case codec.IsSetPower(frame):
		kind = "power_cap_set"
	case codec.IsProtectionWrite(frame):
		kind = "protection_set"
	default:
		return
	}
	_ = in.S.AppendEvent(context.Background(), time.Now().UnixMilli(), s.GetPeerUid(), kind, "info", sender, "")
}

// isControllerUID reports whether peerUID is on the allow-list.
func isControllerUID(allow []int, peerUID int) bool {
	for _, u := range allow {
		if u == peerUID {
			return true
		}
	}
	return false
}

// isControllerBackend reports whether sender is on the allow-list.
func isControllerBackend(allow []string, sender string) bool {
	for _, b := range allow {
		if b == sender {
			return true
		}
	}
	return false
}

// IsControllerBackend reports whether backend is on the ControllerBackends
// allow-list. Exported so the IPC server can apply the same gate to
// GridProfileRequest envelopes without duplicating the logic.
func (in *Ingestor) IsControllerBackend(backend string) bool {
	return isControllerBackend(in.ControllerBackends, backend)
}

// IsControllerUID reports whether peerUID satisfies the ControllerUIDs gate.
// Returns true when the allow-list is empty (gate disabled) or when peerUID
// is peerUIDUnknown (non-Linux host where SO_PEERCRED is unavailable).
func (in *Ingestor) IsControllerUID(peerUID int) bool {
	if len(in.ControllerUIDs) == 0 || peerUID == peerUIDUnknown {
		return true
	}
	return isControllerUID(in.ControllerUIDs, peerUID)
}

// Telemetry-row caps. Real frames carry at most 4 panels (QS1A) and at
// most 4 lifetime rows; the caps add headroom for future models without
// permitting a hostile peer to grow store rows unbounded.
const (
	maxTelemetryPanels       = 16
	maxTelemetryLifetimeRows = 16
)

func (in *Ingestor) handleTelemetry(ctx context.Context, t *wire.Telemetry) error {
	uid := t.GetPeerUid()
	if !isValidPeerUID(uid) {
		return fmt.Errorf("telemetry: invalid peer_uid (expected 12 decimal digits)")
	}
	in.noteProtFamily(uid, t.GetModel())
	in.protReadOnFirstSeen(uid)
	in.markSeen(uid, t.GetTsMs())
	if n := len(t.GetPanels()); n > maxTelemetryPanels {
		return fmt.Errorf("telemetry: panel count %d exceeds cap %d", n, maxTelemetryPanels)
	}
	if n := len(t.GetLifetimeRaw()); n > maxTelemetryLifetimeRows {
		return fmt.Errorf("telemetry: lifetime row count %d exceeds cap %d", n, maxTelemetryLifetimeRows)
	}
	fam := familyFromModel(t.GetModel())
	// short_addr on the wire is uint32 (proto has no uint16); guard
	// before narrowing so a malformed frame doesn't silently alias to
	// a different inverter's SA at the store boundary.
	if t.GetShortAddr() > 0xFFFF {
		return fmt.Errorf("telemetry: short_addr 0x%X exceeds uint16 max", t.GetShortAddr())
	}
	shortAddr := uint16(t.GetShortAddr())
	if err := in.checkNewUIDShortAddr(ctx, uid, shortAddr); err != nil {
		return fmt.Errorf("telemetry: %w", err)
	}
	tsMs := t.GetTsMs()
	if err := in.S.UpsertInverterFromTelemetry(ctx, uid, shortAddr, fam, t.GetModel(), tsMs); err != nil {
		return err
	}
	in.signalProbe()
	// Capture previous frame's ts before WriteTelemetryLive overwrites
	// it, so we can stamp t.PrevFrameMs and feed RecordInterval. A
	// zero result (no prior row) is fine — subscribers see 0 and skip
	// interval calc on first frame.
	prevTsMs, err := in.S.PrevTelemetryTsMs(ctx, uid)
	if err != nil {
		return err
	}
	t.PrevFrameMs = prevTsMs
	if err := in.S.WriteTelemetryLive(ctx, uid, tsMs, t.GetCmd(),
		t.GetActivePowerW(), t.GetGridV(), t.GetFreqHz(), t.GetBusV(), t.GetReportSec()); err != nil {
		return err
	}
	if _, err := in.S.RecordInterval(ctx, uid, prevTsMs, tsMs); err != nil {
		return err
	}
	if pp := t.GetPanels(); len(pp) > 0 {
		rows := make([]store.PanelRow, 0, len(pp))
		for _, p := range pp {
			rows = append(rows, store.PanelRow{
				ChannelIdx: int(p.GetIndex()),
				DCV:        p.GetDcV(),
				DCI:        p.GetDcI(),
				W:          p.GetW(),
			})
		}
		if err := in.S.WritePanels(ctx, uid, tsMs, rows); err != nil {
			return err
		}
	}
	if raw := t.GetLifetimeRaw(); len(raw) > 0 {
		scale := t.GetLifetimeScale()
		rows := make([]store.EnergyRow, 0, len(raw))
		for i, r := range raw {
			rows = append(rows, store.EnergyRow{
				ChannelIdx: i,
				Raw:        r,
				Scale:      scale,
			})
		}
		maxChannelW := maxChannelWForCmd(t.GetCmd(), len(raw))
		if err := in.S.WriteEnergyLifetime(ctx, uid, tsMs, rows, maxChannelW); err != nil {
			return err
		}
	}
	// Telemetry is stored in telemetry_live; it is not an audit event, so
	// it is not appended to the events log (which would flood it and slow
	// operational-event queries).
	in.markFaults(uid, tsMs, t.GetFaults(), t.GetFreqHz(), t.GetGridV(), t.GetActivePowerW())
	return nil
}

// handleInverterInfo stores the identity / pair-state columns. Optional
// proto3 fields map to pointer-typed store columns so an unset field
// leaves the prior column value untouched.
func (in *Ingestor) handleInverterInfo(ctx context.Context, info *wire.InverterInfo) error {
	uid := info.GetPeerUid()
	if !isValidPeerUID(uid) {
		return fmt.Errorf("inverter_info: invalid peer_uid (expected 12 decimal digits)")
	}
	if info.GetShortAddr() > 0xFFFF {
		return fmt.Errorf("inverter_info: short_addr 0x%X exceeds uint16 max", info.GetShortAddr())
	}
	if err := in.checkNewUIDShortAddr(ctx, uid, uint16(info.GetShortAddr())); err != nil {
		return fmt.Errorf("inverter_info: %w", err)
	}
	tsMs := info.GetTsMs()
	upd := store.InverterInfoUpdate{
		UID:         uid,
		TsMs:        tsMs,
		ShortAddr:   uint16(info.GetShortAddr()),
		ModelCode:   info.ModelCode,
		SoftwareVer: info.SoftwareVersion,
		Phase:       info.Phase,
		Bound:       info.ZigbeeBound,
		RptOff:      info.TurnedOffRpt,
	}
	_, err := in.S.UpsertInverterInfo(ctx, upd)
	// Update the decoder cache only after a successful database write.
	if err == nil && info.ModelCode != nil {
		if code := *info.ModelCode; code > 0 && code <= 0xff {
			in.noteModel(uid, uint8(code))
		}
	}
	return err
}

// handleRawFrame parses the L1 envelope once, then dispatches the L2
// body through the registered decoders in priority order. The first
// success wins; no match falls to a decode_failed event.
//
// Decoder ordering: telemetry first (dominant frame kind), then info
// reply, then pair frames. Add new decoders by appending to the slice
// returned by rawFrameDecoders.
//
// Note on trust: any peer with UDS write access can submit RawFrame
// envelopes that exercise these decoders. Successful pair-frame
// dispatch mutates inverter state (zigbee_bound / short_addr). Under
// the same-host-root trust model this is accepted; a future capability
// gate could require an outbound-pair-in-flight before accepting an
// inbound pair frame for the same short_addr.
func (in *Ingestor) handleRawFrame(ctx context.Context, rf *wire.RawFrame) error {
	raw := rf.GetL1Frame()
	tsMs := rf.GetTsMs()
	if tsMs == 0 {
		tsMs = time.Now().UnixMilli()
	}

	env, err := codec.ParseL1(raw)
	if err != nil {
		return in.S.AppendDecodeFailed(ctx, tsMs, rf.GetShortAddr(), err.Error(), truncHex(raw))
	}
	// Record the last-observed frame type per inverter for the pairing
	// encryption badge. The L1 gate byte distinguishes AES-wrapped from
	// plaintext; ecu-zb forwards both kinds with the gate intact. A known
	// peer UID is required to attribute it (best-effort, never fatal).
	if uid := env.PeerUIDString(); isValidPeerUID(uid) {
		_ = in.S.SetInverterEncrypted(ctx, uid, env.Encrypted)
	}
	if env.Encrypted {
		return in.S.AppendDecodeFailed(ctx, tsMs, rf.GetShortAddr(), "L1 encrypted", truncHex(raw))
	}

	for _, try := range in.rawFrameDecoders() {
		handled, err := try(ctx, tsMs, env)
		if err != nil {
			return err
		}
		if handled {
			return nil
		}
	}
	return in.S.AppendDecodeFailed(ctx, tsMs, rf.GetShortAddr(), "no decoder matched", truncHex(raw))
}

type rawFrameTryFunc func(ctx context.Context, tsMs int64, env codec.L1Envelope) (handled bool, err error)

// rawFrameDecoders returns the decode-then-apply pipeline tried in
// order against each inbound L1 frame.
func (in *Ingestor) rawFrameDecoders() []rawFrameTryFunc {
	return []rawFrameTryFunc{
		in.tryTelemetry,
		in.tryProtectionReply,
		in.tryInfoReply,
		in.tryPairFrame,
		in.tryIgnorableFrame,
	}
}

// cmdIdleFrame is a well-formed L2 cmd the inverters emit that carries no
// telemetry we model — observed as a near-empty frame from QS1A units in
// a dusk/shutdown window. It is consumed quietly so it doesn't surface as
// a spurious "no decoder matched" warning in the events log.
const cmdIdleFrame = 0x00

// tryIgnorableFrame consumes well-formed frames whose L2 cmd is on the
// known-benign list. Genuinely unrecognised cmds still fall through to
// decode_failed so a new frame type isn't silently swallowed.
func (in *Ingestor) tryIgnorableFrame(_ context.Context, _ int64, env codec.L1Envelope) (bool, error) {
	l2, err := codec.ParseL2(env.L2Frame)
	if err != nil {
		return false, nil
	}
	return l2.Cmd == cmdIdleFrame, nil
}

// tryProtectionReply handles the paged grid-protection read replies.
// DS3 answers all three pages with cmd 0xDD (page selector at byte[4]);
// QS1/QS1A answers with a distinct cmd per page (0xDB page A / 0xDE page
// B / 0xD9 page C). 0xDD is shared with the info-extended query, so a
// 0xDD frame is treated as protection only when it's longer than any
// info reply (≥ protReplyMinLen); shorter 0xDD frames fall through to
// tryInfoReply. 0xDB/0xDE/0xD9 are unambiguous QS1 pages.
//
// The family is inferred from the reply cmd: 0xDD → DS3, 0xDB/0xDE/0xD9
// → QS1A. The page is buffered and the per-UID set re-decoded + published.
func (in *Ingestor) tryProtectionReply(ctx context.Context, tsMs int64, env codec.L1Envelope) (bool, error) {
	l2, err := codec.ParseL2(env.L2Frame)
	if err != nil {
		return false, nil
	}
	var model uint8
	switch l2.Cmd {
	case codec.CmdProtReadPageA: // 0xDD → DS3 (all DS3 pages), or short info
		if len(env.L2Frame) < protReplyMinLen {
			return false, nil // short 0xDD = info-extended; let tryInfoReply handle
		}
		model = codec.ModelDS3
	case codec.CmdReplyQS1PageA: // 0xDB → QS1 page-A (reply to the 0xDD query)
		model = codec.ModelQS1A
	case codec.CmdProtReadPageB, codec.CmdProtReadPageC: // 0xDE/0xD9 → QS1
		model = codec.ModelQS1A
	default:
		return false, nil
	}
	in.handleProtectionPage(ctx, tsMs, env, model)
	return true, nil
}

// protReplyMinLen is the shortest a 0xDD protection page-A reply can be;
// info-extended (0xDD) replies are ≤ ~19 bytes, full protection pages
// are far longer (DS3 page A inner-len ≥ 0x63).
const protReplyMinLen = 32

// noteModel records a UID's model code (from its info reply) so a later
// telemetry reply on the shared 0xBB DS3-class command can be decoded
// with the right per-model field layout.
func (in *Ingestor) noteModel(uid string, modelCode uint8) {
	if uid == "" || modelCode == 0 {
		return
	}
	in.protMu.Lock()
	if in.modelByUID == nil {
		in.modelByUID = make(map[string]uint8)
	}
	in.modelByUID[uid] = modelCode
	in.protMu.Unlock()
}

// LoadModelCodes restores the model cache from the store before telemetry
// processing starts. Stored codes are added to the cache; a code already
// learned from an info reply is kept. On error the cache is left as it is.
func (in *Ingestor) LoadModelCodes(ctx context.Context) error {
	codes, err := in.S.InverterModelCodes(ctx)
	if err != nil {
		return err
	}
	in.protMu.Lock()
	defer in.protMu.Unlock()
	if in.modelByUID == nil {
		in.modelByUID = make(map[string]uint8, len(codes))
	}
	for uid, code := range codes {
		if _, ok := in.modelByUID[uid]; !ok {
			in.modelByUID[uid] = code
		}
	}
	return nil
}

// modelFor returns the cached model code for a UID, or 0 if no info
// reply has been seen yet (the decoder then falls back to DS3).
func (in *Ingestor) modelFor(uid string) uint8 {
	in.protMu.RLock()
	defer in.protMu.RUnlock()
	return in.modelByUID[uid]
}

func (in *Ingestor) tryTelemetry(ctx context.Context, tsMs int64, env codec.L1Envelope) (bool, error) {
	rep, err := codec.DecodeReplyForModel(env, in.modelFor(env.PeerUIDString()))
	if err != nil {
		return false, nil
	}
	t := telemetryFromReply(rep, tsMs)
	// Carry the observed frame type so subscribers (the ecu-web encryption
	// badge) can show plaintext vs AES per inverter. env.Encrypted is always
	// false here (ciphertext frames return early in handleRawFrame), so this
	// records a definite "observed plaintext" rather than leaving it unset.
	enc := env.Encrypted
	t.Encrypted = &enc
	if err := in.handleTelemetry(ctx, t); err != nil {
		return true, err
	}
	in.publish(&wire.Envelope{Body: &wire.Envelope_Telemetry{Telemetry: t}})
	// Refresh fleet aggregate so today/month/year/lifetime tracks each
	// new sample without subscribers having to poll.
	in.publishFleetSummary(ctx)
	return true, nil
}

func (in *Ingestor) tryInfoReply(ctx context.Context, tsMs int64, env codec.L1Envelope) (bool, error) {
	info, err := codec.DecodeInfoReply(env.L2Frame)
	if err != nil {
		return false, nil
	}
	return true, in.applyInfoReply(ctx, tsMs, env, info)
}

func (in *Ingestor) tryPairFrame(ctx context.Context, tsMs int64, env codec.L1Envelope) (bool, error) {
	pf, ok := codec.ParsePairFrame(codec.DirInbound, env.L2Frame)
	if !ok {
		return false, nil
	}
	return true, in.applyPairFrame(ctx, tsMs, env, pf)
}

// applyInfoReply synthesises an InverterInfo from a decoded 0xDC reply.
// The phase column is the operator-assigned grid leg (1/2/3), owned by the
// SetInverterPhase control — telemetry never writes it, so an info reply
// cannot clobber an operator's assignment. An unset leg reads as L1 in the
// SunSpec encoder; connection type (single vs three-phase) is derived from
// the model, not this column.
func (in *Ingestor) applyInfoReply(ctx context.Context, tsMs int64, env codec.L1Envelope, info codec.InfoReply) error {
	modelWire := uint32(info.Model)
	sw := info.SoftwareVersion
	wireInfo := &wire.InverterInfo{
		TsMs:            tsMs,
		PeerUid:         env.PeerUIDString(),
		ShortAddr:       uint32(env.ShortAddr),
		ModelCode:       &modelWire,
		SoftwareVersion: &sw,
	}
	return in.storeAndPublishInfo(ctx, wireInfo)
}

// applyPairFrame synthesises an InverterInfo carrying the pair-state
// columns set by a matched inbound pair frame. A PairShortAddrReply
// with short_addr == 0 is ignored (sentinel for "no assignment"); a
// PairBindAck always emits because the ack itself is the state change.
//
// Pair frames only update inverters already in the store. Neither the L1
// envelope nor a pair body carries a checksum, so a damaged frame of any
// other kind can parse as a pair reply; letting it insert would create a
// phantom inverter that the probe then queries forever. The pairing
// runner registers new serials itself via SetInverterShortAddr.
func (in *Ingestor) applyPairFrame(ctx context.Context, tsMs int64, env codec.L1Envelope, pf codec.PairFrame) error {
	uid := env.PeerUIDString()
	if _, err := in.S.GetInverterPairing(ctx, uid); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			slog.Warn("pair frame for unknown inverter ignored", "uid", uid, "short_addr", env.ShortAddr)
			return nil
		}
		return err
	}
	wireInfo := &wire.InverterInfo{
		TsMs:      tsMs,
		PeerUid:   uid,
		ShortAddr: uint32(env.ShortAddr),
	}
	switch pf.Kind {
	case codec.PairBindAck:
		t := true
		wireInfo.ZigbeeBound = &t
		if pf.RptOff {
			r := true
			wireInfo.TurnedOffRpt = &r
		}
	case codec.PairShortAddrReply:
		// The reply body names the inverter it answers for; a body UID
		// that disagrees with the sender is a damaged frame, and taking
		// its short address would misroute every later send.
		if pf.ShortAddr == 0 || pf.PeerUID != uid {
			return nil
		}
		wireInfo.ShortAddr = uint32(pf.ShortAddr)
	default:
		return nil
	}
	return in.storeAndPublishInfo(ctx, wireInfo)
}

// storeAndPublishInfo upserts an InverterInfo into the store and
// publishes the envelope to subscribers. Common tail for the info /
// pair decoders. Also republishes a FleetSummary so subscribers can
// keep their fleet-nameplate aggregate fresh without re-attaching.
func (in *Ingestor) storeAndPublishInfo(ctx context.Context, wireInfo *wire.InverterInfo) error {
	if err := in.handleInverterInfo(ctx, wireInfo); err != nil {
		return err
	}
	in.publish(&wire.Envelope{Body: &wire.Envelope_Info{Info: wireInfo}})
	in.publishFleetSummary(ctx)
	return nil
}

// InverterRemoved forgets uid after its inventory rows were deleted and
// tells subscribers to drop it. The per-uid caches go too: latestProt is
// replayed to every attaching subscriber, so a stale entry would bring the
// inverter back into their fleet, and the online/fault trackers would
// otherwise keep emitting events for it.
func (in *Ingestor) InverterRemoved(ctx context.Context, uid string) {
	in.protMu.Lock()
	delete(in.latestProt, uid)
	delete(in.protPages, uid)
	delete(in.protSig, uid)
	delete(in.protValues, uid)
	delete(in.protSeen, uid)
	delete(in.protLastSeen, uid)
	delete(in.protValueSeq, uid)
	delete(in.protFamily, uid)
	delete(in.modelByUID, uid)
	delete(in.capReassertAt, uid)
	in.protMu.Unlock()

	in.ensureOnline()
	in.online.mu.Lock()
	delete(in.online.lastSeen, uid)
	delete(in.online.state, uid)
	in.online.mu.Unlock()

	in.initFaults()
	in.faults.mu.Lock()
	delete(in.faults.state, uid)
	in.faults.mu.Unlock()

	in.publish(&wire.Envelope{Body: &wire.Envelope_InverterRemoved{InverterRemoved: &wire.InverterRemoved{
		TsMs:    time.Now().UnixMilli(),
		PeerUid: uid,
	}}})
	in.publishFleetSummary(ctx)
}

// publishFleetSummary computes and broadcasts the current fleet
// aggregate. Non-fatal on error — the next call will retry.
func (in *Ingestor) publishFleetSummary(ctx context.Context) {
	if in.Pub == nil {
		return
	}
	fleet := in.BuildFleetSummary(ctx)
	if fleet == nil {
		return
	}
	in.publish(&wire.Envelope{Body: &wire.Envelope_Fleet{Fleet: fleet}})
}

// BuildFleetSummary returns a fully-populated FleetSummary proto for
// the current state of the store: nameplate sum, inverter count, and
// fleet-level lifetime / today / month / year watt-hours. Returns
// nil when the store isn't ready. Side-effect: seeds period anchor
// rows on first observation in a new day/month/year.
func (in *Ingestor) BuildFleetSummary(ctx context.Context) *wire.FleetSummary {
	if in.S == nil {
		return nil
	}
	totalW, count, err := in.S.FleetSummary(ctx)
	if err != nil {
		return nil
	}
	now := time.Now()
	lifetimeWh, err := in.S.FleetLifetimeWh(ctx)
	if err != nil {
		lifetimeWh = 0
	}
	todayWh, _ := in.S.PeriodEnergyWh(ctx, "day", now, lifetimeWh)
	monthWh, _ := in.S.PeriodEnergyWh(ctx, "month", now, lifetimeWh)
	yearWh, _ := in.S.PeriodEnergyWh(ctx, "year", now, lifetimeWh)
	return &wire.FleetSummary{
		TsMs:            now.UnixMilli(),
		NameplateTotalW: totalW,
		InverterCount:   count,
		LifetimeWh:      uint64(lifetimeWh + 0.5),
		TodayWh:         uint64(todayWh + 0.5),
		MonthWh:         uint64(monthWh + 0.5),
		YearWh:          uint64(yearWh + 0.5),
	}
}

// maxChannelWForCmd returns the rated AC watts per channel for the
// inverter family identified by the L2 cmd byte. Used by the energy
// anomaly check in store.WriteEnergyLifetime as the rate ceiling.
// Returns 0 (anomaly check disabled) for unknown cmds.
func maxChannelWForCmd(cmd uint32, channels int) uint32 {
	if channels <= 0 {
		return 0
	}
	var nameplateW uint32
	switch byte(cmd) {
	case codec.CmdReplyDS3:
		nameplateW = codec.NameplateWattsForModel(codec.ModelDS3)
	case codec.CmdReplyQS1A:
		nameplateW = codec.NameplateWattsForModel(codec.ModelQS1A)
	default:
		return 0
	}
	if nameplateW == 0 {
		return 0
	}
	return nameplateW / uint32(channels)
}

// telemetryFromReply maps every codec.Reply field onto wire.Telemetry.
func telemetryFromReply(r codec.Reply, tsMs int64) *wire.Telemetry {
	t := &wire.Telemetry{
		TsMs:          tsMs,
		ShortAddr:     uint32(r.ShortAddr),
		PeerUid:       r.PeerUID,
		Cmd:           uint32(r.Cmd),
		Model:         r.ModelLabel(),
		GridV:         r.GridV,
		BusV:          r.BusV,
		FreqHz:        r.FreqHz,
		TemperatureC:  r.TemperatureC,
		ReportSec:     r.ReportSec,
		ActivePowerW:  r.ActivePowerW,
		ReactiveVar:   r.ReactivePower,
		LifetimeRaw:   r.LifetimeRaw,
		LifetimeScale: r.LifetimeScale,
		Rssi:          uint32(r.RSSI),
		Lqi:           uint32(r.LQI),
		GridVLeg:      r.GridVLeg,
	}
	if len(r.Panels) > 0 {
		t.Panels = make([]*wire.Panel, len(r.Panels))
		for i, pn := range r.Panels {
			t.Panels[i] = &wire.Panel{
				Index: int32(pn.Index),
				DcV:   pn.DCV,
				DcI:   pn.DCI,
				W:     pn.W,
			}
		}
	}
	if f := faultsFromReply(r); f != nil {
		t.Faults = f
	}
	return t
}

// faultsFromReply projects the codec's per-family Faults() decode
// onto the wire.InverterFaults oneof. Returns nil when the reply
// can't be family-classified (e.g. unknown cmd).
func faultsFromReply(r codec.Reply) *wire.InverterFaults {
	switch r.Cmd {
	case codec.CmdReplyDS3:
		ds, ok := r.ExtendedStatus.(codec.DS3Status)
		if !ok {
			return nil
		}
		f := ds.Faults()
		return &wire.InverterFaults{Family: &wire.InverterFaults_Ds3{Ds3: &wire.DS3Faults{
			GridRelayFault:    f.GridRelayFault,
			DcContactorFault:  f.DCContactorFault,
			DcBusFault:        f.DCBusFault,
			DcGroundFault:     f.DCGroundFault,
			IsoFaultA:         f.IsoFaultA,
			IsoFaultB:         f.IsoFaultB,
			AcOverVoltStage1:  f.ACOverVoltStage1,
			AcOverVoltStage2:  f.ACOverVoltStage2,
			AcUnderVoltStage1: f.ACUnderVoltStage1,
			AcUnderVoltStage2: f.ACUnderVoltStage2,
			OverFreqStage1:    f.OverFreqStage1,
			OverFreqStage2:    f.OverFreqStage2,
			OverFreqAux:       f.OverFreqAux,
			OverFreqExtra:     f.OverFreqExtra,
			UnderFreqStage1:   f.UnderFreqStage1,
			UnderFreqStage2:   f.UnderFreqStage2,
			UnderFreqAux:      f.UnderFreqAux,
			UnderFreqExtra:    f.UnderFreqExtra,
		}}}
	case codec.CmdReplyQS1A:
		qs, ok := r.ExtendedStatus.(codec.QS1AStatus)
		if !ok {
			return nil
		}
		f := qs.Faults()
		return &wire.InverterFaults{Family: &wire.InverterFaults_Qs1A{Qs1A: &wire.QS1AFaults{
			GridRelayFault:   f.GridRelayFault,
			DcContactorFault: f.DCContactorFault,
			DcGroundFault:    f.DCGroundFault,
			DcBusFault:       f.DCBusFault,
			CommFault:        f.CommFault,
			OverTemperature:  f.OverTemperature,
			IsoFaultA:        f.IsoFaultA,
			IsoFaultB:        f.IsoFaultB,
			IsoFaultC:        f.IsoFaultC,
			IsoFaultD:        f.IsoFaultD,
			AcOverVoltFast:   f.ACOverVoltFast,
			AcOverVoltSlow:   f.ACOverVoltSlow,
			AcUnderVoltFast:  f.ACUnderVoltFast,
			AcUnderVoltSlow:  f.ACUnderVoltSlow,
			OverFreqFast:     f.OverFreqFast,
			OverFreqSlow:     f.OverFreqSlow,
			OverFreqExtra:    f.OverFreqExtra,
			OverFreqRms:      f.OverFreqRMS,
			UnderFreqFast:    f.UnderFreqFast,
			UnderFreqSlow:    f.UnderFreqSlow,
			UnderFreqExtra:   f.UnderFreqExtra,
			UnderFreqRms:     f.UnderFreqRMS,
			ZbLinkA:          f.ZBLinkA,
			ZbLinkB:          f.ZBLinkB,
		}}}
	}
	return nil
}

func (in *Ingestor) publish(env *wire.Envelope) {
	if in.Pub == nil || env == nil {
		return
	}
	in.Pub.Publish(env)
}

// signalProbe nudges the probe goroutine. Non-blocking and idempotent
// via the channel's cap-1 buffer: a burst of signals coalesces into
// one Run pass.
func (in *Ingestor) signalProbe() {
	if in.Probe == nil {
		return
	}
	select {
	case in.Probe <- struct{}{}:
	default:
	}
}

// checkNewUIDShortAddr refuses a frame that would add a new inverter on a
// short address a stored inverter already holds. The L1 uid is not covered
// by any checksum, so a damaged uid arrives on the real unit's short
// address; storing it would create a phantom inverter. A genuinely new unit
// whose short address is still held by a stale row is refused too, and is
// accepted once the stale row is removed.
func (in *Ingestor) checkNewUIDShortAddr(ctx context.Context, uid string, shortAddr uint16) error {
	if shortAddr == 0 {
		return nil
	}
	owner, err := in.S.ShortAddrOwner(ctx, uid, shortAddr)
	if err != nil {
		return err
	}
	if owner != "" {
		slog.Warn("frame for unknown uid on a short address held by a stored inverter ignored",
			"uid", uid, "short_addr", shortAddr, "held_by", owner)
		return fmt.Errorf("uid %s on short_addr 0x%04X held by %s", uid, shortAddr, owner)
	}
	return nil
}

// isValidPeerUID accepts the 12-digit decimal serial an APsystems
// inverter carries. codec.ParseL1 renders the UID bytes as hex, but every
// real UID is BCD, so a hex letter means a damaged frame: storing it would
// create a phantom inverter. Rejecting anything else also stops a
// misbehaving peer from growing store rows / memory with arbitrary strings.
func isValidPeerUID(s string) bool {
	if len(s) != 12 {
		return false
	}
	for i := 0; i < 12; i++ {
		if s[i] < '0' || s[i] > '9' {
			return false
		}
	}
	return true
}

// truncHex caps the raw_hex column at 256 bytes (512 hex chars) so a
// malformed frame doesn't bloat the events table.
func truncHex(b []byte) string {
	const cap = 256
	if len(b) > cap {
		b = b[:cap]
	}
	return hex.EncodeToString(b)
}

// familyFromModel maps the human Model string from a telemetry frame
// to the lowercase family key stored in the inverters table. It is a
// thin shim over codec.FamilyForModelString so the canonical parsing
// lives in one place; "unknown(0xNN)" / "" map to "".
func familyFromModel(model string) string {
	return codec.FamilyForModelString(model).String()
}
