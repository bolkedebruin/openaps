package ctmeter

import (
	"encoding/hex"
	"errors"
	"os"
	"runtime"
	"testing"
	"time"
)

func TestReadExactFrameTimeoutNoLeak(t *testing.T) {
	r, w, err := os.Pipe()
	if err != nil {
		t.Fatalf("os.Pipe: %v", err)
	}
	defer r.Close()
	defer w.Close()

	baseGoroutines := runtime.NumGoroutine()

	for i := 0; i < 5; i++ {
		_, err := readExactFrame(r, 30*time.Millisecond)
		if err == nil {
			t.Fatalf("cycle %d: expected timeout error, got nil", i)
		}
		if !errors.Is(err, os.ErrDeadlineExceeded) {
			t.Fatalf("cycle %d: expected os.ErrDeadlineExceeded, got %v", i, err)
		}
	}

	if got := runtime.NumGoroutine(); got > baseGoroutines {
		t.Fatalf("goroutine leak after timed-out reads: base=%d got=%d", baseGoroutines, got)
	}
}

func TestParseCapturedDaylightFrames(t *testing.T) {
	// Captured on ECU-C (/dev/ttyO3) in daylight on 2026-12-24 ~14:24 CET.
	const (
		pvHex   = "fbfb55d4000101001402770118dd9a00007d9a000032890011a77100000000000000005039f07fffff7fffff000044a80000000000000000000cd61400002120000021e50000000000000000000000000000000000002582fefe"
		gridHex = "fbfb55d4000102001402c90118d48400007d60000032e501e27de700000000000000007a5de8800000800000000464e5000000000000000000e609cf00001e5400001f120000000500000000000000000000000000008e43fefe"
	)

	pvRaw, err := hex.DecodeString(pvHex)
	if err != nil {
		t.Fatalf("decode pv hex: %v", err)
	}
	gridRaw, err := hex.DecodeString(gridHex)
	if err != nil {
		t.Fatalf("decode grid hex: %v", err)
	}

	pv, err := ParseFrame(pvRaw, DefaultCoefCT)
	if err != nil {
		t.Fatalf("ParseFrame(pv): %v", err)
	}
	if pv.Channel != "pv" || !pv.CRCOK {
		t.Fatalf("unexpected pv metadata: %+v", pv)
	}
	if pv.TotalPowerW <= 0 {
		t.Fatalf("expected positive daylight pv power, got %.2f W", pv.TotalPowerW)
	}
	if pv.FrequencyHz < 49.0 || pv.FrequencyHz > 51.0 {
		t.Fatalf("unexpected pv frequency: %.2f Hz", pv.FrequencyHz)
	}

	grid, err := ParseFrame(gridRaw, DefaultCoefCT)
	if err != nil {
		t.Fatalf("ParseFrame(grid): %v", err)
	}
	if grid.Channel != "grid" || !grid.CRCOK {
		t.Fatalf("unexpected grid metadata: %+v", grid)
	}
	if grid.TotalPowerW <= 0 {
		t.Fatalf("expected positive grid power, got %.2f W", grid.TotalPowerW)
	}
	if grid.FrequencyHz < 49.0 || grid.FrequencyHz > 51.0 {
		t.Fatalf("unexpected grid frequency: %.2f Hz", grid.FrequencyHz)
	}

	t.Logf("PV decoded:   total=%.2f W, freq=%.2f Hz, A=(%.2f V, %.3f A, %.2f W, PF=%.4f)",
		pv.TotalPowerW, pv.FrequencyHz,
		pv.Phases["A"].VoltageV, pv.Phases["A"].CurrentA, pv.Phases["A"].PowerW, pv.Phases["A"].PowerFactor)
	t.Logf("GRID decoded: total=%.2f W, freq=%.2f Hz, A=(%.2f V, %.3f A, %.2f W, PF=%.4f)",
		grid.TotalPowerW, grid.FrequencyHz,
		grid.Phases["A"].VoltageV, grid.Phases["A"].CurrentA, grid.Phases["A"].PowerW, grid.Phases["A"].PowerFactor)
}
