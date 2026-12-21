package sunspec

import (
	"math"
	"testing"
)

// TmpCab sits 31 registers into the Model 101 body and 38 into the Model
// 111 body.
const (
	tmpCabInt   = 2 + 31
	tmpCabFloat = 2 + 38
)

func tmpCab(t *testing.T, bank Bank) (intReg uint16, float float32) {
	t.Helper()
	m101, ok := findModel(bank, 101)
	if !ok {
		t.Fatal("Model 101 missing")
	}
	m111, ok := findModel(bank, InverterModelSinglePhaseFloat)
	if !ok {
		t.Fatal("Model 111 missing")
	}
	hi, lo := bank.At(m111+tmpCabFloat), bank.At(m111+tmpCabFloat+1)
	return bank.At(m101 + tmpCabInt), math.Float32frombits(uint32(hi)<<16 | uint32(lo))
}

func TestTmpCab_Reported(t *testing.T) {
	s := sampleSnapshot()
	s.MaxTemperatureC = -5
	intReg, float := tmpCab(t, Encode(s, Options{}))
	if int16(intReg) != -5 || float != -5 {
		t.Errorf("aggregate TmpCab = (%d, %v), want (-5, -5)", int16(intReg), float)
	}

	intReg, float = tmpCab(t, encodePerInverter(sampleInverter(), "ECU", 2, Options{}))
	if int16(intReg) != 31 || float != 31 {
		t.Errorf("per-inverter TmpCab = (%d, %v), want (31, 31)", int16(intReg), float)
	}
}

// Without a reading (a QS1A, or every inverter at night) TmpCab is "not
// implemented", not 0 °C.
func TestTmpCab_NotImplementedWithoutReading(t *testing.T) {
	s := sampleSnapshot()
	s.MaxTemperatureC, s.HasMaxTemperature = 0, false
	intReg, float := tmpCab(t, Encode(s, Options{}))
	if intReg != notImplS16 || !math.IsNaN(float64(float)) {
		t.Errorf("aggregate TmpCab = (%#04x, %v), want (0x8000, NaN)", intReg, float)
	}

	inv := sampleInverter()
	inv.TemperatureC, inv.HasTemperature = 0, false
	intReg, float = tmpCab(t, encodePerInverter(inv, "ECU", 2, Options{}))
	if intReg != notImplS16 || !math.IsNaN(float64(float)) {
		t.Errorf("per-inverter TmpCab = (%#04x, %v), want (0x8000, NaN)", intReg, float)
	}
}
