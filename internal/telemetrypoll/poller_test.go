package telemetrypoll

import (
	"bytes"
	"context"
	"log/slog"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/bolkedebruin/openaps/codec"
	"github.com/bolkedebruin/openaps/internal/buslock"
	"github.com/bolkedebruin/openaps/internal/store"
	"github.com/bolkedebruin/openaps/wire"
)

// fakeRouter captures every SendToBackend call.
type fakeRouter struct {
	mu    sync.Mutex
	calls []*wire.Envelope
}

func (f *fakeRouter) SendToBackend(_ string, env *wire.Envelope) bool {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.calls = append(f.calls, env)
	return true
}

func (f *fakeRouter) snap() []*wire.Envelope {
	f.mu.Lock()
	defer f.mu.Unlock()
	out := make([]*wire.Envelope, len(f.calls))
	copy(out, f.calls)
	return out
}

func openStore(t *testing.T) *store.Store {
	t.Helper()
	dir := t.TempDir()
	s, err := store.Open(context.Background(), filepath.Join(dir, "state.db"))
	if err != nil {
		t.Fatalf("store.Open: %v", err)
	}
	t.Cleanup(func() { _ = s.Close() })
	return s
}

// TestPoller_OneBBSendPerInverterPerRound verifies that poll() emits
// exactly one BB query per inverter, sets both PeerUid and ShortAddr,
// and uses the canonical OutboundBBQueryL2 frame body.
func TestPoller_OneBBSendPerInverterPerRound(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)

	// Seed two inverters with known short_addr.
	if err := s.UpsertInverterFromTelemetry(ctx, "aaa111", 0x1234, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}
	if err := s.UpsertInverterFromTelemetry(ctx, "bbb222", 0x5678, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}

	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 1 * time.Millisecond,
	}

	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}

	got := fr.snap()
	if len(got) != 2 {
		t.Fatalf("expected 2 sends, got %d", len(got))
	}

	want := codec.OutboundBBQueryL2()

	// Collect sends indexed by uid so the test is order-independent.
	byUID := make(map[string]*wire.Send, 2)
	for _, env := range got {
		s := env.GetSend()
		if s == nil {
			t.Fatalf("envelope is not a Send: %T", env.GetBody())
		}
		byUID[s.GetPeerUid()] = s
	}

	for uid, expectSA := range map[string]uint32{
		"aaa111": 0x1234,
		"bbb222": 0x5678,
	} {
		snd, ok := byUID[uid]
		if !ok {
			t.Errorf("missing send for uid=%s", uid)
			continue
		}
		if snd.GetShortAddr() != expectSA {
			t.Errorf("uid=%s: ShortAddr=%#x want %#x", uid, snd.GetShortAddr(), expectSA)
		}
		if snd.GetPeerUid() != uid {
			t.Errorf("PeerUid=%q want %q", snd.GetPeerUid(), uid)
		}
		if !bytes.Equal(snd.GetFrame(), want) {
			t.Errorf("uid=%s: frame mismatch\ngot  % X\nwant % X", uid, snd.GetFrame(), want)
		}
	}
}

// timedRouter records when each SendToBackend call happened.
type timedRouter struct {
	mu    sync.Mutex
	times []time.Time
}

func (f *timedRouter) SendToBackend(_ string, _ *wire.Envelope) bool {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.times = append(f.times, time.Now())
	return true
}

func (f *timedRouter) snap() []time.Time {
	f.mu.Lock()
	defer f.mu.Unlock()
	return append([]time.Time(nil), f.times...)
}

// TestPoller_SpacesSendsAcrossRounds verifies that every two consecutive
// Sends are at least SendInterval apart, also when the second one is the
// first Send of the next round.
func TestPoller_SpacesSendsAcrossRounds(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	for _, inv := range []struct {
		uid string
		sa  uint16
	}{{"aaa111", 0x1234}, {"bbb222", 0x5678}} {
		if err := s.UpsertInverterFromTelemetry(ctx, inv.uid, inv.sa, "", "", 1); err != nil {
			t.Fatalf("seed: %v", err)
		}
	}

	const spacing = 50 * time.Millisecond
	fr := &timedRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: spacing,
	}

	// Two rounds back to back, as Run does when a round outlasts Interval.
	for round := 0; round < 2; round++ {
		if err := p.poll(ctx); err != nil {
			t.Fatalf("poll round %d: %v", round, err)
		}
	}

	got := fr.snap()
	if len(got) != 4 {
		t.Fatalf("expected 4 sends, got %d", len(got))
	}
	for i := 1; i < len(got); i++ {
		if gap := got[i].Sub(got[i-1]); gap < spacing {
			t.Errorf("send %d came %v after send %d, want at least %v", i, gap, i-1, spacing)
		}
	}
}

// TestPoller_EmptyInventory sends nothing and does not error.
func TestPoller_EmptyInventory(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	fr := &fakeRouter{}
	p := &Poller{
		Store:   NewStoreAdapter(s),
		Server:  fr,
		Backend: "test-backend",
	}
	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}
	if len(fr.snap()) != 0 {
		t.Fatalf("expected 0 sends for empty inventory, got %d", len(fr.snap()))
	}
}

// TestPoller_NullShortAddrSkipped verifies that inverters with no
// short_addr are not dispatched.
func TestPoller_NullShortAddrSkipped(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)

	// Insert one inverter with NULL short_addr via raw SQL.
	if _, err := s.DB().ExecContext(ctx, `
INSERT INTO inverters (uid, short_addr, family, model, paired_at_ms, last_seen_ms)
VALUES ('noaddr', NULL, NULL, NULL, 1, 1)`); err != nil {
		t.Fatalf("seed noaddr: %v", err)
	}
	// Insert one with a valid short_addr.
	if err := s.UpsertInverterFromTelemetry(ctx, "hasaddr", 0xABCD, "", "", 1); err != nil {
		t.Fatalf("seed hasaddr: %v", err)
	}

	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 1 * time.Millisecond,
	}

	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}
	got := fr.snap()
	if len(got) != 1 {
		t.Fatalf("expected 1 send, got %d", len(got))
	}
	if uid := got[0].GetSend().GetPeerUid(); uid != "hasaddr" {
		t.Fatalf("unexpected uid=%q", uid)
	}
}

// TestPoller_ZeroShortAddrSkipped verifies that inverters with short_addr=0
// (broadcast/coordinator sentinel) are excluded from the poll round.
func TestPoller_ZeroShortAddrSkipped(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)

	// Insert one inverter with short_addr = 0 via raw SQL.
	if _, err := s.DB().ExecContext(ctx, `
INSERT INTO inverters (uid, short_addr, family, model, paired_at_ms, last_seen_ms)
VALUES ('zeroaddr', 0, NULL, NULL, 1, 1)`); err != nil {
		t.Fatalf("seed zeroaddr: %v", err)
	}
	// Insert one with a valid non-zero short_addr.
	if err := s.UpsertInverterFromTelemetry(ctx, "realaddr", 0x1234, "", "", 1); err != nil {
		t.Fatalf("seed realaddr: %v", err)
	}

	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 1 * time.Millisecond,
	}

	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}
	got := fr.snap()
	if len(got) != 1 {
		t.Fatalf("expected 1 send (only realaddr), got %d", len(got))
	}
	if uid := got[0].GetSend().GetPeerUid(); uid != "realaddr" {
		t.Fatalf("unexpected uid=%q (zeroaddr should be skipped)", uid)
	}
}

// TestPoller_BackendAbsent_SkipsRound verifies that when SendToBackend
// returns false the poller logs and returns without error.
type refusingRouter struct{}

func (r *refusingRouter) SendToBackend(_ string, _ *wire.Envelope) bool { return false }

func TestPoller_BackendAbsent_SkipsRound(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	if err := s.UpsertInverterFromTelemetry(ctx, "u1", 0x0001, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}
	p := &Poller{
		Store:   NewStoreAdapter(s),
		Server:  &refusingRouter{},
		Backend: "test-backend",
	}
	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll should return nil on backend refusal, got: %v", err)
	}
}

// TestPoller_BusLockHeld_SkipsRound verifies that when the shared bus
// guard is already held (e.g. a pairing op is in flight), the poll round
// emits zero sends and returns nil — telemetry must not interleave with
// pairing primitives on the modem fd.
func TestPoller_BusLockHeld_SkipsRound(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	if err := s.UpsertInverterFromTelemetry(ctx, "u1", 0x1234, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}

	bl := buslock.New()
	ok, _ := bl.TryAcquire("test-pairing")
	if !ok {
		t.Fatal("failed to pre-acquire bus lock for test")
	}
	defer bl.Release()

	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 1 * time.Millisecond,
		BusLock:      bl,
	}
	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}
	if got := fr.snap(); len(got) != 0 {
		t.Fatalf("expected 0 sends while bus lock held, got %d", len(got))
	}
	// The lock must still be held by the original owner — the poller
	// must not have released someone else's lock.
	held, owner := bl.Held()
	if !held || owner != "test-pairing" {
		t.Fatalf("lock state after skipped poll: held=%v owner=%q, want held=true owner=test-pairing", held, owner)
	}
}

// TestPoller_BusLockReleasedBetweenRounds verifies that on a successful
// round the poller acquires the lock, emits its sends, and releases it
// so a queued pairing op or the next round sees a free bus.
func TestPoller_BusLockReleasedBetweenRounds(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	if err := s.UpsertInverterFromTelemetry(ctx, "u1", 0x1234, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}

	bl := buslock.New()
	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 1 * time.Millisecond,
		BusLock:      bl,
	}
	if err := p.poll(ctx); err != nil {
		t.Fatalf("poll: %v", err)
	}
	if got := fr.snap(); len(got) != 1 {
		t.Fatalf("expected 1 send, got %d", len(got))
	}
	if held, owner := bl.Held(); held {
		t.Fatalf("bus lock still held after poll round: owner=%q", owner)
	}
	// And a subsequent TryAcquire by a pairing op must succeed.
	if ok, _ := bl.TryAcquire("pairing"); !ok {
		t.Fatal("pairing TryAcquire failed after poll released the lock")
	}
}

// TestPoller_BusLockPriorityPreemptsMidRound verifies that when an operator
// op begins waiting for the bus mid-round, the yield channel handed back by
// AcquirePolite closes and the poller bails early — it does NOT run out the
// whole fleet, and the operator op wins the lock promptly.
func TestPoller_BusLockPriorityPreemptsMidRound(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	s := openStore(t)
	// Seed enough inverters that a full round at the SendInterval below
	// would take far longer than the preemption we trigger.
	const fleet = 8
	for i := 0; i < fleet; i++ {
		uid := string(rune('a'+i)) + "uid"
		if err := s.UpsertInverterFromTelemetry(ctx, uid, uint16(0x1000+i), "", "", 1); err != nil {
			t.Fatalf("seed: %v", err)
		}
	}

	bl := buslock.New()
	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		SendInterval: 50 * time.Millisecond,
		BusLock:      bl,
	}

	done := make(chan struct{})
	go func() {
		_ = p.poll(ctx)
		close(done)
	}()

	// Let the poller acquire politely and emit a couple of sends, then
	// preempt with a priority op. AcquirePriority closes the poller's yield
	// channel, so the poller must bail before draining the whole fleet.
	time.Sleep(60 * time.Millisecond)
	ok, _ := bl.AcquirePriority("test-pairing", 2*time.Second)
	if !ok {
		t.Fatal("priority acquire timed out; poller did not yield the bus")
	}
	defer bl.Release()

	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("poll did not return after priority preemption")
	}

	if n := len(fr.snap()); n == 0 || n >= fleet {
		t.Fatalf("expected an early bail (0 < sends < %d), got %d", fleet, n)
	}
	// The priority op now holds the lock; the poller released it on bail.
	if held, owner := bl.Held(); !held || owner != "test-pairing" {
		t.Fatalf("after preemption: held=%v owner=%q, want held=true owner=test-pairing", held, owner)
	}
}

// TestPoller_Run_TicksAndCancels exercises the Run goroutine: seeds one
// inverter, starts the poller with a fast ticker, waits for at least one
// send, then cancels and verifies clean shutdown.
func TestPoller_Run_TicksAndCancels(t *testing.T) {
	t.Parallel()
	ctx, cancel := context.WithCancel(context.Background())
	s := openStore(t)

	if err := s.UpsertInverterFromTelemetry(context.Background(), "tick1", 0x0011, "", "", 1); err != nil {
		t.Fatalf("seed: %v", err)
	}

	fr := &fakeRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		Interval:     10 * time.Millisecond,
		SendInterval: 1 * time.Millisecond,
	}

	done := make(chan struct{})
	go func() {
		p.Run(ctx)
		close(done)
	}()

	deadline := time.Now().Add(2 * time.Second)
	for time.Now().Before(deadline) {
		if len(fr.snap()) >= 1 {
			break
		}
		time.Sleep(5 * time.Millisecond)
	}
	cancel()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Run did not return after ctx cancel")
	}
	if len(fr.snap()) == 0 {
		t.Fatal("expected at least one send before cancel")
	}
}

// TestRun_LongRoundIsNotAWarning runs rounds that outlast Interval, as on
// a large fleet, and checks that Run logs no warning for them. It swaps
// the default logger, so it does not run in parallel.
func TestRun_LongRoundIsNotAWarning(t *testing.T) {
	ctx := context.Background()
	s := openStore(t)
	for _, inv := range []struct {
		uid string
		sa  uint16
	}{{"aaa111", 0x1234}, {"bbb222", 0x5678}, {"ccc333", 0x9abc}} {
		if err := s.UpsertInverterFromTelemetry(ctx, inv.uid, inv.sa, "", "", 1); err != nil {
			t.Fatalf("seed: %v", err)
		}
	}

	var buf syncBuffer
	prev := slog.Default()
	slog.SetDefault(slog.New(slog.NewTextHandler(&buf, &slog.HandlerOptions{Level: slog.LevelInfo})))
	t.Cleanup(func() { slog.SetDefault(prev) })

	fr := &timedRouter{}
	p := &Poller{
		Store:        NewStoreAdapter(s),
		Server:       fr,
		Backend:      "test-backend",
		Interval:     10 * time.Millisecond,
		SendInterval: 20 * time.Millisecond, // a round of 3 takes ~40ms > Interval
	}
	runCtx, cancel := context.WithTimeout(ctx, 200*time.Millisecond)
	defer cancel()
	p.Run(runCtx)

	if n := len(fr.snap()); n < 6 {
		t.Fatalf("got %d sends, want at least two full rounds", n)
	}
	if out := buf.String(); strings.Contains(out, "level=WARN") {
		t.Fatalf("Run logged a warning for a long round:\n%s", out)
	}
}

// syncBuffer is a bytes.Buffer safe for the logger and the test to share.
type syncBuffer struct {
	mu sync.Mutex
	b  bytes.Buffer
}

func (s *syncBuffer) Write(p []byte) (int, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.b.Write(p)
}

func (s *syncBuffer) String() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.b.String()
}
