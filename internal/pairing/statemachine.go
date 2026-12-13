package pairing

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"

	"github.com/bolkedebruin/openaps/wire"
)

// commitSettle is the post-commit quiet window — the migration radio
// latency is on the order of seconds; do not race a read across it.
const commitSettle = 10 * time.Second

// startScan runs a discovery scan (fast = current channel on PAN 0xFFFF;
// slow = sweep chan_lo..chan_hi). Found serials are recorded to the status
// and persisted as pairing rows; the operator chooses what to bind next via
// Add. Scan does NOT auto-bind (the contract's Add/Replace flows bind).
func (m *Manager) startScan(by string, req *wire.ScanStart) *wire.PairingResponse {
	if m.Transport == nil {
		return errResp("scan: transport not configured")
	}
	chLo, chHi, dwell := req.GetChanLo(), req.GetChanHi(), req.GetDwellMs()
	if chLo == 0 {
		chLo = defaultChanLo
	}
	if chHi == 0 {
		chHi = defaultChanHi
	}
	// Clamp the dwell window to a sane floor/ceiling so a scan cannot park
	// the radio off-PAN for an absurd duration.
	dwell = clampScanWindow(dwell)
	slow := req.GetSlow()

	// Resolve the effective channel (0 → current) before launching the op so
	// a missing current channel fails fast. The range itself is not validated
	// here — ecu-zb's checkChannel is the authority and rejects an
	// out-of-range value at the wire.
	ch, err := m.channelOrCurrent(0)
	if err != nil {
		return errResp("scan: " + err.Error())
	}

	return m.startOp(by, OpScan, StageScan, 0, func(ctx context.Context) {
		m.milestone(ctx, "", "scan_started", "info", scanDetail(slow, chLo, chHi))
		var found []*wire.FoundInverter
		var heardOn map[string]uint32
		var err error
		if slow {
			found, heardOn, err = m.sweepScan(ctx, ch, chLo, chHi, dwell)
		} else {
			found, heardOn, err = m.fastScan(ctx, ch)
		}
		if m.abortedOr(ctx) {
			return
		}
		if err != nil {
			m.fail(fmt.Errorf("scan: %w", err))
			return
		}
		m.recordFound(ctx, found)
		m.recordFoundChannels(ctx, heardOn)
		m.status.finishDone(fmt.Sprintf("scan complete: %d inverter(s) found", len(found)))
	})
}

// fastScan parks the module on PAN 0xFFFF (current channel) and runs one
// report-id window. Even "fast" leaves the operating PAN — telemetry pauses
// while parked on 0xFFFF.
func (m *Manager) fastScan(ctx context.Context, ch uint32) ([]*wire.FoundInverter, map[string]uint32, error) {
	m.status.setStage(StageScan, "park on rendezvous PAN")
	m.status.update(func(s *PairingStatus) {
		s.Sweep = Sweep{Chan: ch, ChanLo: ch, ChanHi: ch}
		s.Substep = "report-id scan"
	})
	found, err := m.scanChannel(ctx, ch, fastScanWindowMs)
	// Restore the module to the operating PAN regardless of scan outcome.
	m.restoreModule(ch)
	heardOn := map[string]uint32{}
	for _, fi := range found {
		heardOn[fi.GetSerial()] = ch
	}
	return found, heardOn, err
}

// sweepScan walks channels chLo..chHi on PAN 0xFFFF, dwelling dwell per
// channel and accumulating distinct serials. heardOn maps each serial to the
// last channel on which it answered.
func (m *Manager) sweepScan(ctx context.Context, restoreCh, chLo, chHi, dwell uint32) ([]*wire.FoundInverter, map[string]uint32, error) {
	// Restore the radio to the operating PAN on EVERY exit path — a failed
	// channel step or a mid-sweep abort must not leave it parked on 0xFFFF.
	defer m.restoreModule(restoreCh)
	byID := map[string]*wire.FoundInverter{}
	heardOn := map[string]uint32{}
	order := []string{}
	for ch := chLo; ch <= chHi; ch++ {
		if ctx.Err() != nil {
			return nil, nil, ctx.Err()
		}
		m.status.update(func(s *PairingStatus) {
			s.Sweep = Sweep{Chan: ch, ChanLo: chLo, ChanHi: chHi}
			s.Substep = fmt.Sprintf("sweep channel %d", ch)
		})
		found, err := m.scanChannel(ctx, ch, dwell)
		if err != nil {
			return nil, nil, err
		}
		for _, fi := range found {
			if _, ok := byID[fi.GetSerial()]; !ok {
				order = append(order, fi.GetSerial())
			}
			byID[fi.GetSerial()] = fi
			heardOn[fi.GetSerial()] = ch
		}
	}
	out := make([]*wire.FoundInverter, 0, len(order))
	for _, id := range order {
		out = append(out, byID[id])
	}
	return out, heardOn, nil
}

// migrateVerifyAttempts is the number of times the add asks for the short
// address after a commit before it reports the migration as failed. A unit
// does not always answer the instant it lands on the new PAN. The
// post-commit settle covers the radio hop, but rejoining runs on the
// inverter's own timing. A single question answers whether the unit happened
// to be ready, not whether it arrived.
const migrateVerifyAttempts = 6

// awaitShortAddr asks for a migrated unit's short address. It retries until
// the unit answers or the attempts run out. A bus failure stops it at once.
// No number of retries repairs a radio path that is not there.
func (m *Manager) awaitShortAddr(ctx context.Context, serial string) (uint16, error) {
	var err error
	for attempt := 1; attempt <= migrateVerifyAttempts; attempt++ {
		m.status.setStage(StageBind, fmt.Sprintf("re-query short address (%d/%d)", attempt, migrateVerifyAttempts))
		var sa uint16
		sa, err = m.Transport.getShortAddr(ctx, serial)
		switch {
		case ctx.Err() != nil:
			// Cancellation wins over whatever the radio was about to say.
			// An aborted op therefore reports as aborted, not as an inverter
			// that failed to answer.
			return 0, ctx.Err()
		case err == nil && sa != 0:
			return sa, nil
		case err == nil:
			// A short address of zero is the unit saying "not joined yet".
			// That is the same transient that the retries exist for. That
			// answer is not more final than silence.
			err = fmt.Errorf("inverter %s reports short_addr 0 (not joined)", serial)
		case errors.Is(err, errBusUnavailable):
			return 0, err
		}
		if attempt == migrateVerifyAttempts {
			break
		}
		select {
		case <-ctx.Done():
			return 0, ctx.Err()
		case <-time.After(m.verifyRetryDur()):
		}
	}
	return 0, fmt.Errorf("inverter %s did not answer in %d attempts: %w", serial, migrateVerifyAttempts, err)
}

// scanChannel parks the module on the rendezvous PAN at ch and runs one
// report-id window. It records nothing: a listen hears every unit in range,
// a neighbour's fleet included, so each caller records only what it owns.
func (m *Manager) scanChannel(ctx context.Context, ch, dwell uint32) ([]*wire.FoundInverter, error) {
	if err := m.parkRendezvous(ctx, ch); err != nil {
		return nil, err
	}
	found, err := m.Transport.reportScan(ctx, dwell)
	if err != nil {
		return nil, fmt.Errorf("report scan ch=%d: %w", ch, err)
	}
	return found, nil
}

// parkRendezvous parks the module on the rendezvous PAN 0xFFFF at ch.
func (m *Manager) parkRendezvous(ctx context.Context, ch uint32) error {
	if err := m.Transport.setModulePan(ctx, 0xFFFF, ch); err != nil {
		return fmt.Errorf("park module on 0xFFFF ch=%d: %w", ch, err)
	}
	return nil
}

// answered reports whether serial is among the units that announced.
func answered(found []*wire.FoundInverter, serial string) bool {
	for _, fi := range found {
		if fi.GetSerial() == serial {
			return true
		}
	}
	return false
}

// restoreModule returns the radio to ecu-zb's operating PAN by sending the
// pan=0 sentinel — ecu-zb (the radio owner) resolves the actual PAN+channel
// it bonded to, so inv-driver never re-derives it. Best-effort: a restore
// failure is logged via status but not fatal (the next telemetry cycle /
// ecu-zb restart re-parks it). The ch argument is unused for pan=0 (ecu-zb
// uses its own operating channel) but kept for call-site symmetry.
func (m *Manager) restoreModule(_ uint32) {
	// Use a fresh short-lived context so an aborted op still restores the
	// radio rather than leaving it parked on 0xFFFF.
	ctx, cancel := context.WithTimeout(context.Background(), defaultCmdTimeout)
	defer cancel()
	if err := m.Transport.setModulePan(ctx, 0, 0); err != nil {
		m.status.update(func(s *PairingStatus) { s.Message = "warning: module not restored to operating PAN: " + err.Error() })
	}
}

// recordFoundChannels persists the RF channel on which each unit answered.
// Only this code knows the channel: the scan commanded the park, and the
// announcement itself carries no channel. Without the record, a later add
// must sweep for a unit bound to some other ECU on some other channel.
//
// Best effort: a persist failure costs the add a hint. It does not fail the
// scan.
func (m *Manager) recordFoundChannels(ctx context.Context, heardOn map[string]uint32) {
	if m.Store == nil {
		return
	}
	for serial, ch := range heardOn {
		if !serialRe.MatchString(serial) {
			continue
		}
		_ = m.Store.SetInverterFoundChannel(ctx, serial, ch)
	}
}

// recordFound persists each discovered inverter (pairing_state=found,
// last_announce_ms) and surfaces it in the status. It emits one
// inverter_found milestone per new serial. A scan carries no encryption
// state. Telemetry ingest owns that column, because it attributes each L1
// frame to its own peer UID.
func (m *Manager) recordFound(ctx context.Context, found []*wire.FoundInverter) {
	now := time.Now().UnixMilli()
	for _, fi := range found {
		serial := fi.GetSerial()
		if !serialRe.MatchString(serial) {
			continue
		}
		m.status.upsertInverter(PerInverter{
			Serial:    serial,
			ShortAddr: fi.GetShortAddr(),
			State:     "found",
		})
		if m.Store != nil {
			_ = m.Store.SetInverterPairingState(ctx, serial, "found", now)
		}
		m.milestone(ctx, serial, "inverter_found", "info", fmt.Sprintf("short_addr=0x%04X", fi.GetShortAddr()))
	}
}

// startAdd inserts a known serial and runs bind (+ migrate if off-PAN).
func (m *Manager) startAdd(by string, req *wire.AddById) *wire.PairingResponse {
	serial := req.GetSerial()
	if !serialRe.MatchString(serial) {
		return errResp(fmt.Sprintf("add: serial %q is not 12 decimal digits", serial))
	}
	if m.Transport == nil {
		return errResp("add: transport not configured")
	}
	if _, err := m.channelOrCurrent(0); err != nil {
		return errResp("add: " + err.Error())
	}
	return m.startOp(by, OpAdd, StageBind, 1, func(ctx context.Context) {
		m.status.update(func(s *PairingStatus) { s.CurrentSerial = serial })
		m.status.upsertInverter(PerInverter{Serial: serial, State: "binding"})
		if err := m.bindAndMigrate(ctx, serial); err != nil {
			if m.abortedOr(ctx) {
				return
			}
			m.fail(fmt.Errorf("add %s: %w", serial, err))
			return
		}
		m.status.update(func(s *PairingStatus) { s.Done = 1 })
		m.status.finishDone("inverter added: " + serial)
	})
}

// startReplace swaps a dead unit for a new serial, inheriting config + slot.
func (m *Manager) startReplace(by string, req *wire.ReplaceInverter) *wire.PairingResponse {
	oldUID := req.GetOldUid()
	newSerial := req.GetNewSerial()
	if !uidRe.MatchString(oldUID) {
		return errResp(fmt.Sprintf("replace: old_uid %q invalid", oldUID))
	}
	if newSerial == "" {
		return errResp("replace: new_serial is required (scan-to-find not yet implemented)")
	}
	if !serialRe.MatchString(newSerial) {
		return errResp(fmt.Sprintf("replace: new_serial %q is not 12 decimal digits", newSerial))
	}
	if m.Transport == nil {
		return errResp("replace: transport not configured")
	}
	if _, err := m.channelOrCurrent(0); err != nil {
		return errResp("replace: " + err.Error())
	}
	return m.startOp(by, OpReplace, StageBind, 1, func(ctx context.Context) {
		m.status.update(func(s *PairingStatus) { s.CurrentSerial = newSerial })
		m.status.upsertInverter(PerInverter{Serial: newSerial, State: "binding"})

		// Bind + migrate the replacement onto our PAN.
		if err := m.bindAndMigrate(ctx, newSerial); err != nil {
			if m.abortedOr(ctx) {
				return
			}
			m.fail(fmt.Errorf("replace %s: %w", newSerial, err))
			return
		}

		// CONFIGURE: inherit the dead unit's grid profile, then retire it.
		m.status.setStage(StageConfigure, "inherit grid profile")
		m.status.setInverterState(newSerial, "configuring")
		summary := "config inherited"
		if m.Profiles != nil {
			s, err := m.Profiles.InheritProfile(ctx, oldUID, newSerial)
			if err != nil {
				m.fail(fmt.Errorf("replace %s: inherit profile: %w", newSerial, err))
				return
			}
			if s != "" {
				summary = s
			}
		}
		// Inherit the operator label (the ECU's stand-in for "slot") from the
		// dead unit to the replacement. Best-effort: a missing label is not a
		// failure.
		if m.Names != nil {
			if moved, err := m.Names.InheritName(ctx, oldUID, newSerial); err != nil {
				m.fail(fmt.Errorf("replace %s: inherit label: %w", newSerial, err))
				return
			} else if moved {
				summary += "; label inherited"
			}
		}
		// Retire the dead unit from the inventory.
		if m.Store != nil {
			if err := m.deleteInverter(ctx, oldUID); err != nil {
				m.fail(fmt.Errorf("replace: retire old unit %s: %w", oldUID, err))
				return
			}
		}
		m.status.setInverterState(newSerial, "configured")
		m.status.update(func(s *PairingStatus) { s.Done = 1 })
		// Power cap is not inherited (new hardware may warrant a different
		// cap); prompt the operator to re-apply it if needed.
		m.status.finishDone(fmt.Sprintf("replaced %s with %s (%s); re-apply power cap if needed", oldUID, newSerial, summary))
	})
}

// bindAndMigrate is the per-serial BIND (+ single MIGRATE when off-PAN)
// flow shared by Add and Replace. It queries the short address; if the unit
// is not reachable on our PAN it performs a single rendezvous migration
// (0xFFFF → prime → commit → operating PAN) and re-queries. On success the
// short address is persisted and the unit is bound quiet.
func (m *Manager) bindAndMigrate(ctx context.Context, serial string) error {
	// The migrate target PAN is ecu-zb's operating PAN, queried from the radio
	// owner rather than re-derived here.
	pan, err := m.Transport.getModulePan(ctx)
	if err != nil {
		return fmt.Errorf("operating PAN: %w", err)
	}
	ch, err := m.channelOrCurrent(0)
	if err != nil {
		return err
	}

	m.status.setStage(StageBind, "query short address")
	sa, err := m.Transport.getShortAddr(ctx, serial)
	if err != nil {
		if errors.Is(err, errBusUnavailable) {
			// The path to the radio failed, not the inverter. A rendezvous
			// would put a PAN-change broadcast on the air to answer a
			// question that we never managed to ask.
			return fmt.Errorf("query short address: %w", err)
		}
		// The unit is not reachable on our PAN. Try the channels it is
		// most likely on, then sweep for it, and migrate from where it
		// answers.
		srcCh, migErr := m.migrateFromLikelyChannels(ctx, serial, pan, ch)
		if errors.Is(migErr, errUnitNotOnChannel) {
			located, locErr := m.locateChannel(ctx, serial, ch)
			if locErr != nil {
				return locErr
			}
			srcCh = located
			migErr = m.migrateOne(ctx, serial, pan, ch, srcCh, true)
		}
		if migErr != nil {
			return fmt.Errorf("migrate from channel %d: %w", srcCh, migErr)
		}
		// Re-query after migration.
		sa, err = m.awaitShortAddr(ctx, serial)
		if err != nil {
			return fmt.Errorf("after migrate from channel %d: %w", srcCh, err)
		}
	}
	if sa == 0 {
		return fmt.Errorf("inverter %s returned short_addr 0 (not joined)", serial)
	}

	m.status.upsertInverter(PerInverter{Serial: serial, ShortAddr: uint32(sa), State: "bound"})
	if m.Store != nil {
		if err := m.Store.SetInverterShortAddr(ctx, serial, sa); err != nil {
			return fmt.Errorf("persist short addr: %w", err)
		}
		_ = m.Store.SetInverterPairingState(ctx, serial, "bound", 0)
	}

	// Bind quiet: turn report-id off so the unit goes silent in steady state.
	m.status.setStage(StageBind, "bind quiet")
	if err := m.Transport.bindQuiet(ctx, sa); err != nil {
		return fmt.Errorf("bind quiet: %w", err)
	}
	m.milestone(ctx, serial, "bind_ok", "info", fmt.Sprintf("short_addr=0x%04X", sa))
	return nil
}

// errUnitNotOnChannel reports that the inverter did not announce itself on
// the channel where the rendezvous parked. The runner sent nothing at it.
var errUnitNotOnChannel = errors.New("inverter did not answer on that channel")

// migrateFromLikelyChannels tries, in order, the channel on which the last
// scan heard this unit and then the ECU's own channel. It returns the channel
// it migrated from, or errUnitNotOnChannel when the unit answered on neither.
//
// The direct query failed on our PAN, not necessarily on our channel: a unit
// still bound to another ECU on the same channel is the common case, and it
// migrates from our channel without a sweep.
//
// The record is a hint, not a licence to send. It can be months old, and the
// unit may have moved to another ECU since. migrateOne confirms that the
// unit is really there before anything goes out, so a stale record costs one
// scan window.
func (m *Manager) migrateFromLikelyChannels(ctx context.Context, serial string, pan, opChannel uint32) (uint32, error) {
	candidates := []uint32{}
	if rec := m.recordedChannel(ctx, serial); rec != 0 && rec != opChannel {
		m.milestone(ctx, serial, "channel_recalled", "info", fmt.Sprintf("last heard on channel %d", rec))
		candidates = append(candidates, rec)
	}
	candidates = append(candidates, opChannel)
	for _, src := range candidates {
		err := m.migrateOne(ctx, serial, pan, opChannel, src, false)
		if !errors.Is(err, errUnitNotOnChannel) {
			return src, err
		}
	}
	return 0, errUnitNotOnChannel
}

// recordedChannel returns the channel on which the last scan heard serial,
// or 0 when there is no record.
func (m *Manager) recordedChannel(ctx context.Context, serial string) uint32 {
	if m.Store == nil {
		return 0
	}
	row, err := m.Store.GetInverterPairing(ctx, serial)
	if err != nil {
		// No row is the normal case for a unit that no scan ever heard. Any
		// other error means the hint is unavailable, not absent, and it
		// can cost a full sweep. Say so. Do not sweep silently.
		if !errors.Is(err, sql.ErrNoRows) {
			m.status.update(func(s *PairingStatus) {
				s.Message = "warning: could not read the recorded channel for " + serial + ": " + err.Error()
			})
		}
		return 0
	}
	return row.FoundChannel
}

// locateChannel sweeps the rendezvous PAN across the usable channels for one
// serial. It stops at the channel on which the serial answers, and it
// records that channel, so a later add skips the sweep. It restores the
// module to the operating PAN on every exit path.
//
// A sweep parks the radio off the operating PAN, and telemetry stops for the
// whole fleet while it runs. It therefore happens only after a direct query
// failed and after the add tried any recorded channel.
func (m *Manager) locateChannel(ctx context.Context, serial string, restoreCh uint32) (uint32, error) {
	m.status.setStage(StageMigrate, fmt.Sprintf("locating %s across channels %d-%d", serial, defaultChanLo, defaultChanHi))
	m.milestone(ctx, serial, "channel_sweep_started", "info",
		fmt.Sprintf("channels %d-%d, telemetry paused", defaultChanLo, defaultChanHi))
	defer m.restoreModule(restoreCh)

	for ch := defaultChanLo; ch <= defaultChanHi; ch++ {
		if err := ctx.Err(); err != nil {
			return 0, err
		}
		m.status.update(func(s *PairingStatus) {
			s.Sweep = Sweep{Chan: ch, ChanLo: defaultChanLo, ChanHi: defaultChanHi}
			s.Substep = fmt.Sprintf("listening for %s on channel %d", serial, ch)
		})
		found, err := m.scanChannel(ctx, ch, defaultDwellMs)
		if err != nil {
			return 0, fmt.Errorf("locate %s: %w", serial, err)
		}
		if answered(found, serial) {
			m.recordFoundChannels(ctx, map[string]uint32{serial: ch})
			m.milestone(ctx, serial, "channel_located", "info", fmt.Sprintf("answered on channel %d", ch))
			return ch, nil
		}
	}
	return 0, fmt.Errorf("inverter %s did not answer on any channel %d-%d: it is powered down, out of range, or not an inverter on this site",
		serial, defaultChanLo, defaultChanHi)
}

// migrateOne runs a single-inverter rendezvous migration onto pan/ch. The
// rendezvous runs on srcChannel, the channel on which the inverter listens
// now. The prime and the commit carry the target pan/ch. One prime+commit
// therefore moves the unit across channels and across PANs. migrateOne
// always restores the module to the operating PAN, also on the abort and
// error paths. It never leaves the rest of the fleet behind.
//
// migrateOne sends nothing at the inverter until the inverter announces
// itself on srcChannel. The prime is a directed frame with no
// acknowledgement. The commit is a bare broadcast with no destination at
// all. Neither can report a wrong channel. Without the confirmation, a stale
// record would put a PAN-change broadcast on a channel that this site does
// not own. The mistake would only appear later, as a failed re-query.
// confirmed skips that listen when the caller has just heard the unit on
// srcChannel (a locate sweep); the module is still parked there afresh.
func (m *Manager) migrateOne(ctx context.Context, serial string, pan, ch, srcChannel uint32, confirmed bool) (err error) {
	m.status.setStage(StageMigrate, fmt.Sprintf("rendezvous on PAN 0xFFFF channel %d", srcChannel))
	m.status.setInverterState(serial, "migrating")
	defer m.restoreModule(ch)

	if confirmed {
		if err := m.parkRendezvous(ctx, srcChannel); err != nil {
			return err
		}
	} else {
		m.status.update(func(s *PairingStatus) {
			s.Substep = fmt.Sprintf("confirming %s is on channel %d", serial, srcChannel)
		})
		found, err := m.scanChannel(ctx, srcChannel, defaultDwellMs)
		if err != nil {
			return err
		}
		if !answered(found, serial) {
			return fmt.Errorf("%w: %s silent on channel %d", errUnitNotOnChannel, serial, srcChannel)
		}
	}
	m.status.setStage(StageMigrate, "prime inverter")
	if err := m.Transport.primeInv(ctx, serial, pan, ch); err != nil {
		return fmt.Errorf("prime: %w", err)
	}
	m.status.setStage(StageMigrate, "commit PAN")
	if err := m.Transport.commitPan(ctx, pan, ch); err != nil {
		return fmt.Errorf("commit: %w", err)
	}
	// Post-commit settle before the module hops back and we re-query.
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(m.settleDur()):
	}
	m.milestone(ctx, serial, "migrate_ok", "info", fmt.Sprintf("pan=0x%04X ch=%d (from channel %d)", pan, ch, srcChannel))
	return nil
}

// scanDetail builds the scan_started milestone detail string.
func scanDetail(slow bool, chLo, chHi uint32) string {
	if slow {
		return fmt.Sprintf("slow sweep ch %d-%d on PAN 0xFFFF", chLo, chHi)
	}
	return "fast scan on PAN 0xFFFF"
}
