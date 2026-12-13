package modem

import (
	"encoding/hex"
	"fmt"
	"regexp"

	"github.com/bolkedebruin/openaps/codec"
)

// serialRe validates a 12-digit DECIMAL serial. A 12-digit decimal serial is
// exactly the hex encoding of the 6 IEEE bytes (every nibble is a decimal
// digit), so hex.DecodeString round-trips it byte-for-byte — but we must
// reject a-f first, since hex.DecodeString would wrongly accept them.
var serialRe = regexp.MustCompile(`^[0-9]{12}$`)

// Pairing/repairing over-the-air ops. These frames travel host→module→OTA
// to reach the inverters (unlike the 0x05/0x0D/0x79 config ops which only
// reach the local module).
//
//   - 0x0E directed short-address query for a known IEEE
//   - 0x0F directed PAN/channel set for a known IEEE
//   - 0x11 directed prime: announce a new PAN/channel to an IEEE
//   - 0x22 broadcast commit: primed inverters jump to the new PAN
//   - 0xD1/0x1D/0xD2 discovery broadcast/announce/turn-off
//   - 0xD3 quiet broadcast (stop discovery)
//   - 0x08 bind by short address + turn report-id off
const (
	opGetInverterShortAddr byte = 0x0E // 0x0E directed: query a known IEEE for its short addr
	opSetInverterPan       byte = 0x0F // 0x0F directed: force an IEEE onto a PAN/channel
	opPrimeInverterPan     byte = 0x11 // 0x11 directed: prime an IEEE with the new PAN/channel
	opCommitPanNow         byte = 0x22 // 0x22 broadcast: primed inverters jump to the new PAN
	opReportIdOn           byte = 0xD1 // 0xD1 broadcast: turn report-id ON (discovery solicit)
	opReportIdOff          byte = 0xD2 // 0xD2: turn report-id OFF for a list of found IEEEs
	opReportIdQuiet        byte = 0xD3 // 0xD3 broadcast: stop-report quiet
	opBindZigbee           byte = 0x08 // 0x08 directed: bind + turn report-id off (by short addr)
)

// Tag bytes that follow the L1 config checksum for the directed OTA ops.
const (
	tagIeee6  byte = 0x06 // 0x0E/0x0F: tag + 6-byte IEEE (21-byte frame)
	tagIeee8  byte = 0x08 // 0x11: tag + 6-byte IEEE + 0x01 trailer (23-byte frame)
	ieeePadA0 byte = 0xA0 // last config param byte for 0x0E/0x0F/0x08
)

// reportIdOnReply / discovery reply markers.
const (
	announceTag    byte = 0x1D // 0x1D 0x1D ... = an inverter announcing itself
	announceLen    int  = 10   // 1D 1D + 6-byte IEEE + 2-byte CRC
	bindAckByte    byte = 0xA5 // bytes [2][3] == A5 A5 in the 0x08 success reply
	broadcastIeeeB byte = 0xFF // broadcast IEEE filler in 0xD1/0xD3
)

// bytesum8 returns the big-endian 16-bit byte-wise sum of f[4:12] (op plus
// the seven config-param bytes). It is split hi,lo big-endian.
func bytesum8(f []byte) (hi, lo byte) {
	var sum uint16
	for _, b := range f[4:12] {
		sum += uint16(b)
	}
	return byte(sum >> 8), byte(sum & 0xFF)
}

// serialToBCD6 packs a 12-digit decimal serial into the 6-byte radio IEEE
// address: two decimal digits per byte, high nibble first. Each nibble is
// a decimal digit — which is precisely hex decoding. We validate the
// all-decimal form first (hex.DecodeString would wrongly accept a-f), then
// hex-decode. The serial must be exactly 12 ASCII decimal digits.
func serialToBCD6(serial string) ([6]byte, error) {
	var out [6]byte
	if !serialRe.MatchString(serial) {
		return out, fmt.Errorf("serial %q: want 12 decimal digits", serial)
	}
	b, err := hex.DecodeString(serial)
	if err != nil {
		return out, fmt.Errorf("serial %q: %w", serial, err)
	}
	copy(out[:], b)
	return out, nil
}

// bcd6ToSerial reverses serialToBCD6: each nibble is a decimal digit, so the
// 6 bytes hex-encode back to the 12-digit decimal serial.
func bcd6ToSerial(ieee [6]byte) string {
	return hex.EncodeToString(ieee[:])
}

// updateCRC advances a CRC-16/CCITT-FALSE running value by one byte
// (poly 0x1021, MSB-first, no reflection).
func updateCRC(crc uint16, b byte) uint16 {
	crc ^= uint16(b) << 8
	for i := 0; i < 8; i++ {
		if crc&0x8000 != 0 {
			crc = crc<<1 ^ 0x1021
		} else {
			crc <<= 1
		}
	}
	return crc
}

// crc16 computes CRC-16/CCITT-FALSE over b (init 0xFFFF).
func crc16(b []byte) uint16 {
	crc := uint16(0xFFFF)
	for _, x := range b {
		crc = updateCRC(crc, x)
	}
	return crc
}

// buildGetInverterShortAddr builds the 0x0E directed query (21 bytes):
//
//	AA AA AA AA 0E 00 00 00 00 00 00 A0 ckHi ckLo 06 <IEEE 6>
//
// The seven config params are 00 00 00 00 00 00 A0; the checksum covers
// f[4:12] (op + params); tag 0x06 and the 6-byte IEEE follow the checksum.
func buildGetInverterShortAddr(ieee [6]byte) []byte {
	f := make([]byte, 0, 21)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opGetInverterShortAddr,
		0, 0, 0, 0, 0, 0, ieeePadA0)
	hi, lo := bytesum8(f)
	f = append(f, hi, lo, tagIeee6)
	f = append(f, ieee[:]...)
	return f
}

// buildSetInverterPan builds the 0x0F directed set-PAN/channel (21 bytes):
//
//	AA AA AA AA 0F 00 00 PANhi PANlo CH 00 A0 ckHi ckLo 06 <IEEE 6>
//
// PANhi/PANlo (the ECU's mac_tail_u16) go at params[2..3] and the channel
// at params[4]; params[5]=00, params[6]=A0. pan may be 0xFFFF for the
// rendezvous PAN.
func buildSetInverterPan(pan uint16, channel byte, ieee [6]byte) []byte {
	f := make([]byte, 0, 21)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opSetInverterPan,
		0, 0,
		byte(pan>>8), byte(pan&0xFF), channel,
		0, ieeePadA0)
	hi, lo := bytesum8(f)
	f = append(f, hi, lo, tagIeee6)
	f = append(f, ieee[:]...)
	return f
}

// buildPrimeInverterPan builds the 0x11 prime frame (23 bytes):
//
//	AA AA AA AA 11 00 00 PANhi PANlo CH 00 00 ckHi ckLo 08 <IEEE 6> 00 01
//
// Differs from 0x0E/0x0F: params[5]=00 and params[6]=00 (not A0); the tag
// after the checksum is 0x08, and the frame ends with 0x00 0x01 after the
// IEEE (the trailing 0x00 is the high byte of the ushort IEEE[5] store;
// the 0x01 is the prime trailer).
func buildPrimeInverterPan(pan uint16, channel byte, ieee [6]byte) []byte {
	f := make([]byte, 0, 23)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opPrimeInverterPan,
		0, 0,
		byte(pan>>8), byte(pan&0xFF), channel,
		0, 0)
	hi, lo := bytesum8(f)
	f = append(f, hi, lo, tagIeee8)
	f = append(f, ieee[:]...)
	f = append(f, 0x00, 0x01)
	return f
}

// buildCommitPanNow builds the 0x22 broadcast commit (15 bytes):
//
//	AA AA AA AA 22 00 00 PANhi PANlo CH 00 00 ckHi ckLo 00
//
// The commit frame is sent three times; the caller is responsible for
// the repetition (sendCommitPanNow does so).
func buildCommitPanNow(pan uint16, channel byte) []byte {
	f := make([]byte, 0, 15)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opCommitPanNow,
		0, 0,
		byte(pan>>8), byte(pan&0xFF), channel,
		0, 0)
	hi, lo := bytesum8(f)
	f = append(f, hi, lo, 0x00)
	return f
}

// buildReportIdOn builds the 0xD1 report-id-ON broadcast (21 bytes):
//
//	AA AA AA AA D1 00 00 00 00 00 00 FF FF FF FF FF FF <count> <seq> crcHi crcLo
//
// The six 0xFF bytes are the broadcast destination IEEE. count is the
// remaining-to-find window byte capped at 0x3C; seq is a running
// sequence number. The trailer is CRC-16/CCITT-FALSE over f[4:19] (op
// through seq), NOT the bytesum used by the directed ops.
func buildReportIdOn(count, seq byte) []byte {
	f := make([]byte, 0, 21)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opReportIdOn,
		0, 0, 0, 0, 0, 0,
		broadcastIeeeB, broadcastIeeeB, broadcastIeeeB,
		broadcastIeeeB, broadcastIeeeB, broadcastIeeeB,
		count, seq)
	crc := crc16(f[4:19])
	f = append(f, byte(crc>>8), byte(crc&0xFF))
	return f
}

// buildReportIdOff builds the 0xD2 report-id-OFF frame for a list of
// already-found IEEEs (length = 6*len(found)+10):
//
//	AA AA AA AA D2 01 <IEEE 6>... FF <seq> crcHi crcLo
//
// Each found inverter's 6-byte IEEE is appended after the 01 sub-byte; a
// 0xFF terminator, the running seq, and a CRC-16/CCITT-FALSE over
// f[4 : 4+6n+4] (op,01,IEEEs,FF,seq) follow. Matches autoSearchInverterID's
// per-round turn-off assembly.
func buildReportIdOff(found [][6]byte, seq byte) []byte {
	n := len(found)
	f := make([]byte, 0, 6*n+10)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA, opReportIdOff, 0x01)
	for _, ieee := range found {
		f = append(f, ieee[:]...)
	}
	f = append(f, broadcastIeeeB) // terminator
	f = append(f, seq)
	crc := crc16(f[4 : 4+6*n+4]) // op,01,IEEEs,FF,seq
	f = append(f, byte(crc>>8), byte(crc&0xFF))
	return f
}

// buildReportIdQuiet builds the 0xD3 quiet broadcast (13 bytes):
//
//	AA AA AA AA D3 FF FF FF FF FF FF FF FD
//
// This fixed frame is written at the start and end of a discovery sweep
// to stop the broadcast. It is a constant — no checksum/CRC computation.
func buildReportIdQuiet() []byte {
	return []byte{
		0xAA, 0xAA, 0xAA, 0xAA,
		opReportIdQuiet,
		0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF,
		0xFD,
	}
}

// buildBindZigbee builds the 0x08 bind/quiet frame (15 bytes) addressed by
// short address:
//
//	AA AA AA AA 08 SAhi SAlo 00 00 00 00 A0 ckHi ckLo 00
//
// The seven config params are SAhi SAlo 00 00 00 00 A0; checksum covers
// f[4:12]. A success reply has bytes [2]==[3]==0xA5.
func buildBindZigbee(shortAddr uint16) []byte {
	f := make([]byte, 0, 15)
	f = append(f, 0xAA, 0xAA, 0xAA, 0xAA,
		opBindZigbee,
		byte(shortAddr>>8), byte(shortAddr&0xFF),
		0, 0, 0, 0, ieeePadA0)
	hi, lo := bytesum8(f)
	f = append(f, hi, lo, 0x00)
	return f
}

// isEncryptedFrame reports whether a raw module reply arrived AES-wrapped.
// An AES data frame carries the FC FC inbound L1 marker with a gate byte
// (raw[12]) below 0xF0; a plaintext frame's gate byte coincides with the
// L2 SOF (0xFB) which is >= 0xF0-adjacent and is treated as cleartext. A
// reply that does not even start with the FC FC marker (e.g. a bare 1D 1D
// announcement the module already unwrapped) is plaintext.
func isEncryptedFrame(raw []byte) bool {
	if len(raw) < 13 {
		return false
	}
	if raw[0] != codec.L1ReplySOF || raw[1] != codec.L1ReplySOF {
		return false
	}
	return raw[12] < codec.CleartextGateMin
}

// parseShortAddrReply extracts the assigned short address from a 0x0E reply
// and verifies the reply is FOR the inverter we queried. The reply is
// validated by comparing its embedded IEEE against the requested serial,
// so a stray/mis-addressed reply can't bind a wrong short address.
//
// Reply layouts:
//   - inbound L1 frame  `FC FC <SAhi> <SAlo> <flag> <flag> <IEEE 6> ...`:
//     short addr at [2..3], IEEE at the L1 UID offset [6..11].
//   - bare reply        `<SAhi> <SAlo> <?> <flag> <IEEE 6> ...`:
//     short addr at [0..1], IEEE at [4..9].
//
// The assignment is accepted only when the short addr is below 0xFFF8
// (0xFFF8..0xFFFF are reserved). Returns ok=false if the frame is too short,
// the address is reserved, or the embedded IEEE does not match wantIEEE.
func parseShortAddrReply(reply []byte, wantIEEE [6]byte) (uint16, bool) {
	if len(reply) < 4 {
		return 0, false
	}
	var sa uint16
	var ieeeOff int
	if reply[0] == codec.L1ReplySOF && reply[1] == codec.L1ReplySOF {
		sa = uint16(reply[2])<<8 | uint16(reply[3])
		ieeeOff = 6
	} else {
		sa = uint16(reply[0])<<8 | uint16(reply[1])
		ieeeOff = 4
	}
	if sa >= 0xFFF8 {
		return 0, false
	}
	// FB FB and FC FC are the L2 and L1 start-of-frame markers. They are
	// what lands in the short-address slot when a scan resyncs onto a frame
	// boundary. They are not a real assignment. The QS1A pair misparse is
	// the same artefact. Neither value is a plausible address.
	if sa == 0xFBFB || sa == 0xFCFC {
		return 0, false
	}
	if len(reply) < ieeeOff+6 {
		return 0, false
	}
	for i := 0; i < 6; i++ {
		if reply[ieeeOff+i] != wantIEEE[i] {
			return 0, false
		}
	}
	return sa, true
}

// minL1ShortAddrReply is the shortest inbound L1 frame that can carry a
// short address for a given unit. It holds the FC FC marker, the short
// address, two header bytes and the 6-byte UID.
const minL1ShortAddrReply = 12

// findShortAddrReply reads wantIEEE's short address out of buf. One read can
// carry several frames. The pairing sink is the whole modem byte stream, so
// a reply routinely arrives behind unrelated traffic. A head-only parse then
// reports the inverter as silent, and the caller goes on to migrate a unit
// that had in fact just answered.
//
// The scan accepts any inbound L1 frame that carries wantIEEE, not only a
// 0x0E reply. The L1 header puts the short address at [2..3] and the UID at
// [6..11] for every inbound frame. Ordinary telemetry from the wanted unit
// therefore states the same short address that the query asked for. That is
// a correct answer that arrives by another route.
//
// At offset 0 the scan accepts either documented reply layout, as before.
// Beyond offset 0 it accepts only the L1 layout, anchored on its FC FC
// marker. The bare layout has nothing to anchor on. A match of the bare
// layout at an arbitrary offset would read a short address out of whatever
// bytes happened to precede the UID.
//
// Matches must agree. A reply carries no authentication. No checksum reaches
// this far, and the UID is public. With first-match-wins, a forged frame
// could decide the result if it sat earlier in the buffer. A wrong short
// address does not heal itself: the runner persists it, and a non-zero
// short address overrides UID resolution for every later directed send. A
// refusal of a contradiction costs a retry. Acceptance of one would silently
// aim this ECU's writes at whatever unit holds the forged address.
func findShortAddrReply(buf []byte, wantIEEE [6]byte) (uint16, bool) {
	var found uint16
	var seen bool
	if sa, ok := parseShortAddrReply(buf, wantIEEE); ok {
		found, seen = sa, true
	}
	for i := 1; i+minL1ShortAddrReply <= len(buf); i++ {
		if buf[i] != codec.L1ReplySOF || buf[i+1] != codec.L1ReplySOF {
			continue
		}
		sa, ok := parseShortAddrReply(buf[i:], wantIEEE)
		if !ok {
			continue
		}
		if seen && sa != found {
			return 0, false
		}
		found, seen = sa, true
	}
	return found, seen
}

// parseAnnounce parses one 0x1D 0x1D announcement reply, returning the
// announcing inverter's 6-byte IEEE. The reply layout (autoSearchInverterID)
// is `1D 1D <IEEE 6> crcHi crcLo`; the CRC-16/CCITT-FALSE residue over the
// 8 bytes IEEE+crc must be zero. Returns ok=false if the marker, length, or
// CRC check fails.
func parseAnnounce(reply []byte) (ieee [6]byte, ok bool) {
	if len(reply) < announceLen {
		return ieee, false
	}
	if reply[0] != announceTag || reply[1] != announceTag {
		return ieee, false
	}
	// crc16 over IEEE(6)+crc(2) must be the CCITT residue (0).
	if crc16(reply[2:announceLen]) != 0 {
		return ieee, false
	}
	copy(ieee[:], reply[2:8])
	return ieee, true
}

// parseAnnounces returns every announcement in buf, in arrival order.
// Inverters answer the same 0xD1 solicitation independently, so several
// announcements routinely land inside one read. A parse of only the head of
// the buffer silently drops every unit but the first. On a large array, that
// looks as if the missing inverters were never there.
//
// A scan of the whole buffer is safe because a record validates itself. It
// has the 1D 1D marker, and the CRC-16 over IEEE+CRC has a residue of zero.
// If a marker appears by chance inside surrounding traffic, the CRC rejects
// it. A non-record byte advances the scan by one. A valid record advances it
// past the whole record.
func parseAnnounces(buf []byte) [][6]byte {
	var out [][6]byte
	for i := 0; i+announceLen <= len(buf); {
		if ieee, ok := parseAnnounce(buf[i:]); ok {
			out = append(out, ieee)
			i += announceLen
			continue
		}
		i++
	}
	return out
}

// FoundUnit is one inverter that announced itself during a report-id scan.
// It carries no encryption state. The parser matches an announcement as
// plaintext bytes, so the AES marker at the head of the read describes a
// different frame. The per-inverter badge comes from telemetry ingest.
type FoundUnit struct {
	Serial string
}

// maxScanUnits caps how many distinct units one discovery scan harvests. It
// mirrors the 0x3C count that the scan itself sends in report-id-on. The cap
// is therefore the protocol's own window size, not an invented number.
//
// The cap matters because only a CRC-16 authenticates an announcement, and
// anyone in RF range can compute one. Without the cap, a transmitter that
// emits back-to-back records fills the harvest at line rate. The
// report-id-off frame built from the result uses 6 bytes per unit. It then
// grows into a multi-kilobyte write to a radio that expects a few hundred
// bytes.
const maxScanUnits = 60

// scanHarvest accumulates the distinct units seen across the reads of one
// discovery window, in arrival order. It keeps their IEEEs in step for the
// report-id-off frame that quiets them afterwards.
type scanHarvest struct {
	seen  map[string]bool
	units []FoundUnit
	ieees [][6]byte
}

// add folds one read into the harvest and reports whether the harvest is now
// full. A read can carry several announcements: the units answer the
// solicitation independently, and any that reply within the frame idle gap
// arrive concatenated. The same unit can also answer more than once, within
// a read or across reads. add deduplicates both cases by serial.
func (h *scanHarvest) add(frame []byte) (full bool) {
	for _, ieee := range parseAnnounces(frame) {
		if len(h.units) >= maxScanUnits {
			return true
		}
		serial := bcd6ToSerial(ieee)
		if h.seen[serial] {
			continue
		}
		if h.seen == nil {
			h.seen = make(map[string]bool)
		}
		h.seen[serial] = true
		h.units = append(h.units, FoundUnit{Serial: serial})
		h.ieees = append(h.ieees, ieee)
	}
	return len(h.units) >= maxScanUnits
}
