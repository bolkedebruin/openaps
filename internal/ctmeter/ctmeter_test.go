package ctmeter

import (
	"bytes"
	"encoding/binary"
	"errors"
	"math"
	"testing"
	"time"
)

func buildTestFrame(ch Channel, freqRaw uint32, vA uint32, pA []byte, pfA int32, eA uint32, iA uint32) []byte {
	frame := make([]byte, FrameSize)
	// Header
	frame[0] = 0xfb
	frame[1] = 0xfb
	frame[2] = 0x55
	frame[3] = 0xd4
	frame[5] = 0x01
	frame[6] = byte(ch)

	// Frequency (24-bit BE)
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
	// Frequency ~50.00 Hz -> 65536000 / 50 = 1310720
	// Tension ~225.00 V -> 225 * 84012 = 18902700
	// Power ~1000.00 W -> 1000 / (5/13) * 1680.24 = 4368624
	// PF = 0.99 -> 0.99 * 8388608 = 8304722
	// Energy = 12.5 kWh -> 12.5 * 3200 = 40000
	// Courant ~4.44 A -> 4.44 * 10 / (5/13) * 16777.2 = 1936760
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, 4368624)

	frame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 8304722, 40000, 1936760)

	got, err := ParseFrame(frame, 1.0)
	if err != nil {
		t.Fatalf("ParseFrame erreur inattendue: %v", err)
	}
	if !got.CRCOK || got.Channel != "pv" {
		t.Fatalf("invalid metadata: crc=%v channel=%s", got.CRCOK, got.Channel)
	}
	if math.Abs(got.FrequencyHz-50.0) > 0.01 {
		t.Errorf("expected frequency ~50.0, got %.2f", got.FrequencyHz)
	}
	phA := got.Phases["A"]
	if math.Abs(phA.VoltageV-225.0) > 0.05 {
		t.Errorf("expected voltage ~225.0, got %.2f", phA.VoltageV)
	}
	if math.Abs(phA.PowerW-1000.0) > 0.5 {
		t.Errorf("expected power ~1000.0, got %.2f", phA.PowerW)
	}
	if math.Abs(phA.PowerFactor-0.99) > 0.001 {
		t.Errorf("expected PF ~0.99, got %.4f", phA.PowerFactor)
	}
	if math.Abs(phA.EnergyKWh-12.5) > 0.001 {
		t.Errorf("expected energy 12.5, got %.4f", phA.EnergyKWh)
	}
	if math.Abs(phA.CurrentA-4.44) > 0.02 {
		t.Errorf("expected current ~4.44, got %.3f", phA.CurrentA)
	}
}

func TestParseFrameGridNegativeExport(t *testing.T) {
	// Negative power (export -500 W) encoded as one's complement (MSB >= 0x80)
	rawPos := uint32(2184312) // ~500 W
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, ^rawPos)

	frame := buildTestFrame(ChannelGrid, 1310720, 18902700, pA, -8304722, 8000, 968380)

	got, err := ParseFrame(frame, 1.0)
	if err != nil {
		t.Fatalf("ParseFrame erreur inattendue: %v", err)
	}
	if got.Channel != "grid" {
		t.Fatalf("expected channel grid, got %s", got.Channel)
	}
	if math.Abs(got.TotalPowerW-(-500.0)) > 0.5 {
		t.Errorf("expected power ~-500.0 W, got %.2f W", got.TotalPowerW)
	}
	if math.Abs(got.Phases["A"].PowerFactor-(-0.99)) > 0.001 {
		t.Errorf("expected PF ~-0.99, got %.4f", got.Phases["A"].PowerFactor)
	}
}

func TestParseFrameRejectsBadCRC(t *testing.T) {
	pA := make([]byte, 4)
	frame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 0, 0, 0)
	frame[20] ^= 0xFF // corrompt un octet

	if _, err := ParseFrame(frame, 1.0); err == nil {
		t.Fatal("expected CRC16 error, but ParseFrame succeeded")
	}
}

func TestParseFrameRejectsBadLength(t *testing.T) {
	if _, err := ParseFrame([]byte{0xfb, 0xfb}, 1.0); err == nil {
		t.Fatal("expected length error, but ParseFrame succeeded")
	}
}

type fakeRW struct {
	readBuf  *bytes.Buffer
	writeBuf *bytes.Buffer
	readErr  error
}

func (f *fakeRW) Read(p []byte) (int, error) {
	if f.readErr != nil {
		return 0, f.readErr
	}
	return f.readBuf.Read(p)
}

func (f *fakeRW) Write(p []byte) (int, error) {
	return f.writeBuf.Write(p)
}

func TestReadChannelRejectsWrongChannel(t *testing.T) {
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, 4368624)
	pvFrame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 8304722, 40000, 1936760)

	c := NewClient("", 1.0)
	c.rw = &fakeRW{readBuf: bytes.NewBuffer(pvFrame), writeBuf: &bytes.Buffer{}}
	c.timeout = 200 * time.Millisecond

	if _, err := c.ReadChannel(ChannelGrid); err == nil {
		t.Fatal("expected error when reply channel (pv) does not match requested channel (grid)")
	}
}

func TestReadChannelPartialThenGoodWithFlush(t *testing.T) {
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, 4368624)
	goodPV := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 8304722, 40000, 1936760)

	// Simulate leftover partial bytes from a previous timed-out reply.
	rw := &fakeRW{readBuf: bytes.NewBuffer(goodPV[:17]), writeBuf: &bytes.Buffer{}}
	c := NewClient("", 1.0)
	c.rw = rw
	c.timeout = 200 * time.Millisecond

	// First read fails with EOF/unexpected EOF on partial frame.
	if _, err := c.ReadChannel(ChannelPV); err == nil {
		t.Fatal("expected error on partial reply")
	}

	// Next read must flush stale bytes before writing the new request.
	flushed := false
	rw.readBuf = bytes.NewBuffer(append([]byte{0xAA, 0xBB, 0xCC}, goodPV...))
	c.flush = func() {
		flushed = true
		rw.readBuf.Next(3)
	}

	got, err := c.ReadChannel(ChannelPV)
	if err != nil {
		t.Fatalf("expected good read after flush, got error: %v", err)
	}
	if !flushed {
		t.Fatal("expected flush to be called before request")
	}
	if got.Channel != "pv" {
		t.Fatalf("expected channel pv, got %s", got.Channel)
	}
}

func TestPollerDropsChannelAfterFailedRead(t *testing.T) {
	pA := make([]byte, 4)
	binary.BigEndian.PutUint32(pA, 4368624)
	pvFrame := buildTestFrame(ChannelPV, 1310720, 18902700, pA, 8304722, 40000, 1936760)
	gridFrame := buildTestFrame(ChannelGrid, 1310720, 18902700, pA, 8304722, 40000, 1936760)

	buf := bytes.NewBuffer(append(append([]byte{}, pvFrame...), gridFrame...))
	rw := &fakeRW{readBuf: buf, writeBuf: &bytes.Buffer{}}

	client := NewClient("", 1.0)
	client.rw = rw
	client.timeout = 200 * time.Millisecond

	poller := NewPoller(client, time.Second)
	poller.pollOnce()

	snap := poller.Snapshot()
	if snap.Status != "ok" || snap.PV == nil || snap.Grid == nil {
		t.Fatalf("expected first poll ok with both channels, got status=%s pv=%v grid=%v", snap.Status, snap.PV, snap.Grid)
	}

	// Simulate read failure on the next round.
	client.rw = &fakeRW{readBuf: &bytes.Buffer{}, writeBuf: &bytes.Buffer{}, readErr: errors.New("serial disconnected")}
	poller.pollOnce()

	snap = poller.Snapshot()
	if snap.Status != "error" {
		t.Fatalf("expected status error after failed poll, got %s", snap.Status)
	}
	if snap.PV != nil || snap.Grid != nil {
		t.Fatalf("expected stale channels to be cleared after failed poll, got pv=%v grid=%v", snap.PV, snap.Grid)
	}
}
