package proxy

import (
	"bytes"
	"sync"
	"testing"
	"time"

	tap "github.com/bolkedebruin/openaps/internal/zigbee/tap"
)

// timedModem records when each Write to the modem began.
type timedModem struct {
	mu     sync.Mutex
	starts []time.Time
	frames [][]byte
}

func (m *timedModem) Read([]byte) (int, error) { select {} }

func (m *timedModem) Write(p []byte) (int, error) {
	now := time.Now()
	m.mu.Lock()
	m.starts = append(m.starts, now)
	m.frames = append(m.frames, append([]byte(nil), p...))
	m.mu.Unlock()
	return len(p), nil
}

func (m *timedModem) snap() ([]time.Time, [][]byte) {
	m.mu.Lock()
	defer m.mu.Unlock()
	return append([]time.Time(nil), m.starts...), append([][]byte(nil), m.frames...)
}

// newInjectSplice returns a Splice that is not running: InjectToModem
// writes straight to the returned modem.
func newInjectSplice(gap time.Duration) (*Splice, *timedModem) {
	m := &timedModem{}
	br := tap.NewBroadcaster(tap.SectionInfo{Hardware: "test", OS: "test", UserAppl: "test"})
	return &Splice{Modem: m, Tap: br, injectGap: gap}, m
}

func assertSpaced(t *testing.T, starts []time.Time, gap time.Duration) {
	t.Helper()
	for i := 1; i < len(starts); i++ {
		if d := starts[i].Sub(starts[i-1]); d < gap {
			t.Errorf("write %d began %v after write %d, want at least %v", i, d, i-1, gap)
		}
	}
}

func TestInjectToModem_SpacesConsecutiveFrames(t *testing.T) {
	t.Parallel()
	const gap = 40 * time.Millisecond
	s, m := newInjectSplice(gap)
	for i := byte(0); i < 4; i++ {
		if err := s.InjectToModem([]byte{0xAA, i}); err != nil {
			t.Fatalf("inject %d: %v", i, err)
		}
	}
	starts, frames := m.snap()
	if len(starts) != 4 {
		t.Fatalf("got %d writes, want 4", len(starts))
	}
	for i, f := range frames {
		if !bytes.Equal(f, []byte{0xAA, byte(i)}) {
			t.Errorf("write %d = % X, want AA %02X", i, f, i)
		}
	}
	assertSpaced(t, starts, gap)
}

func TestInjectToModem_DefaultGap(t *testing.T) {
	t.Parallel()
	s, m := newInjectSplice(0)
	for i := 0; i < 2; i++ {
		if err := s.InjectToModem([]byte{0x01}); err != nil {
			t.Fatalf("inject %d: %v", i, err)
		}
	}
	starts, _ := m.snap()
	assertSpaced(t, starts, defaultInjectGap)
}

// Senders on different goroutines share one gap: concurrent calls are
// serialised and spaced, not only calls from one caller.
func TestInjectToModem_SpacesConcurrentSenders(t *testing.T) {
	t.Parallel()
	const gap = 20 * time.Millisecond
	s, m := newInjectSplice(gap)
	var wg sync.WaitGroup
	for g := 0; g < 3; g++ {
		wg.Add(1)
		go func(g byte) {
			defer wg.Done()
			for i := 0; i < 3; i++ {
				if err := s.InjectToModem([]byte{g}); err != nil {
					t.Errorf("inject: %v", err)
				}
			}
		}(byte(g))
	}
	wg.Wait()
	starts, _ := m.snap()
	if len(starts) != 9 {
		t.Fatalf("got %d writes, want 9", len(starts))
	}
	assertSpaced(t, starts, gap)
}

// A frame that comes after the gap has already passed is written at once.
func TestInjectToModem_NoWaitAfterIdle(t *testing.T) {
	t.Parallel()
	const gap = 500 * time.Millisecond
	s, _ := newInjectSplice(gap)
	s.lastInject = time.Now().Add(-2 * gap)
	start := time.Now()
	if err := s.InjectToModem([]byte{0x01}); err != nil {
		t.Fatalf("inject: %v", err)
	}
	if d := time.Since(start); d > gap/2 {
		t.Fatalf("inject after idle took %v, want no wait", d)
	}
}

// The wait for the gap must not hold the modem write mutex: the host copy
// and the pairing runner keep their access to the modem meanwhile.
func TestInjectToModem_WaitDoesNotHoldModemWriteMu(t *testing.T) {
	t.Parallel()
	const gap = 300 * time.Millisecond
	s, m := newInjectSplice(gap)
	if err := s.InjectToModem([]byte{0x01}); err != nil {
		t.Fatalf("first inject: %v", err)
	}
	done := make(chan error, 1)
	go func() { done <- s.InjectToModem([]byte{0x02}) }()

	time.Sleep(50 * time.Millisecond) // the second inject is now waiting
	mu := s.ModemWriteMu()
	if !mu.TryLock() {
		t.Fatal("modem write mutex held while an inject waits for the gap")
	}
	mu.Unlock()

	if err := <-done; err != nil {
		t.Fatalf("second inject: %v", err)
	}
	starts, _ := m.snap()
	assertSpaced(t, starts, gap)
}
