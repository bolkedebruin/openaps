package ctmeter

import (
	"encoding/binary"
	"math"
	"testing"
)

func buildTestFrame(ch Channel, freqRaw uint32, vA uint32, pA []byte, pfA int32, eA uint32, iA uint32) []byte {
	frame := make([]byte, FrameSize)
	// En-tête
	frame[0] = 0xfb
	frame[1] = 0xfb
	frame[2] = 0x55
	frame[3] = 0xd4
	frame[5] = 0x01
	frame[6] = byte(ch)

	// Fréquence (24 bits BE)
	frame[8] = byte(freqRaw >> 16)
	frame[9] = byte(freqRaw >> 8)
	frame[10] = byte(freqRaw)

	// Phase A
	binary.BigEndian.PutUint32(frame[11:15], vA)
	copy(frame[23:27], pA)
	if pfA < 0 {
		pfA += 16777216
	}
	frame[35] = byte(pfA >> 16)
	frame[36] = byte(pfA >> 8)
	frame[37] = byte(pfA)
	binary.BigEndian.PutUint32(frame[44:48], eA)
	binary.BigEndian.PutUint32(frame[56:60], iA)

	// CRC16-CCITT-FALSE sur frame[2:86]
	crc := CRC16CCITTFALSE(frame[2:86])
	binary.BigEndian.PutUint16(frame[86:88], crc)

	// Fin de trame
	frame[88] = 0xfe
	frame[89] = 0xfe
	return frame
}

func TestParseFramePVPositive(t *testing.T) {
	// Fréquence ~50.00 Hz -> 65536000 / 50 = 1310720
	// Tension ~225.00 V -> 225 * 84012 = 18902700
	// Puissance ~1000.00 W -> 1000 / (5/13) * 1680.24 = 4368624
	// PF = 0.99 -> 0.99 * 8388608 = 8304722
	// Énergie = 12.5 kWh -> 12.5 * 3200 = 40000
	// Courant ~4.44 A -> 4.44 * 10 / (5/13) * 16777.2 = 1936760
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, 4368624)

	frame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 8304722, 40000, 1936760)

	got, err := ParseFrame(frame, 1.0)
	if err != nil {
		t.Fatalf("ParseFrame erreur inattendue: %v", err)
	}
	if !got.CRCOK || got.Channel != "pv" {
		t.Fatalf("métadonnées invalides: crc=%v channel=%s", got.CRCOK, got.Channel)
	}
	if math.Abs(got.FrequencyHz-50.0) > 0.01 {
		t.Errorf("fréquence attendue ~50.0, reçu %.2f", got.FrequencyHz)
	}
	phA := got.Phases["A"]
	if math.Abs(phA.VoltageV-225.0) > 0.05 {
		t.Errorf("tension attendue ~225.0, reçu %.2f", phA.VoltageV)
	}
	if math.Abs(phA.PowerW-1000.0) > 0.5 {
		t.Errorf("puissance attendue ~1000.0, reçu %.2f", phA.PowerW)
	}
	if math.Abs(phA.PowerFactor-0.99) > 0.001 {
		t.Errorf("PF attendu ~0.99, reçu %.4f", phA.PowerFactor)
	}
	if math.Abs(phA.EnergyKWh-12.5) > 0.001 {
		t.Errorf("énergie attendue 12.5, reçu %.4f", phA.EnergyKWh)
	}
	if math.Abs(phA.CurrentA-4.44) > 0.02 {
		t.Errorf("courant attendu ~4.44, reçu %.3f", phA.CurrentA)
	}
}

func TestParseFrameGridNegativeExport(t *testing.T) {
	// Puissance négative (export -500 W) encodée en complément à 1 (MSB >= 0x80)
	rawPos := uint32(2184312) // ~500 W
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, ^rawPos)

	frame := buildTestFrame(ChannelGrid, 1310720, 18902700, pA, -8304722, 8000, 968380)

	got, err := ParseFrame(frame, 1.0)
	if err != nil {
		t.Fatalf("ParseFrame erreur inattendue: %v", err)
	}
	if got.Channel != "grid" {
		t.Fatalf("canal attendu grid, reçu %s", got.Channel)
	}
	if math.Abs(got.TotalPowerW-(-500.0)) > 0.5 {
		t.Errorf("puissance attendue ~-500.0 W, reçu %.2f W", got.TotalPowerW)
	}
	if math.Abs(got.Phases["A"].PowerFactor-(-0.99)) > 0.001 {
		t.Errorf("PF attendu ~-0.99, reçu %.4f", got.Phases["A"].PowerFactor)
	}
}

func TestParseFrameRejectsBadCRC(t *testing.T) {
	pA := make([]byte, 4)
	frame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 0, 0, 0)
	frame[20] ^= 0xFF // corrompt un octet

	if _, err := ParseFrame(frame, 1.0); err == nil {
		t.Fatal("attendait une erreur CRC16, mais ParseFrame a réussi")
	}
}

func TestParseFrameRejectsBadLength(t *testing.T) {
	if _, err := ParseFrame([]byte{0xfb, 0xfb}, 1.0); err == nil {
		t.Fatal("attendait une erreur de longueur, mais ParseFrame a réussi")
	}
}
