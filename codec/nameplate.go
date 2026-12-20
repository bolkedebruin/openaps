package codec

// NameplateWattsForModel returns the rated AC output (watts) for the
// given inverter model code, or 0 if the model is unknown.
//
// Values are the "maximum continuous output power" from the APsystems
// datasheet for each model — the ceiling at which the AC output stage
// is rated to operate continuously, NOT the short-term peak and NOT a
// region-derated grid-code config limit. EMEA/global (230V-50Hz)
// figures are used; a few region SKUs differ slightly (e.g. NA YC600
// is 548 vs EMEA 550). Fleet sums feed SunSpec Model 120 (Nameplate
// Ratings) and the value also caps the per-inverter power slider.
//
// The DS3 family is reported under a single wire code 0x20 unless a
// unit is provisioned to distinguish the H/L variant, so a base-DS3
// reading uses the 880 VA hardware rating. RatedModel tells the variants
// apart by serial number.
func NameplateWattsForModel(modelCode uint8) uint32 {
	switch modelCode {
	case ModelYC600Old, ModelYC600, ModelYC600B:
		return 550 // YC600 family: 550 VA continuous (600 VA peak)
	case ModelYC1000:
		return 900 // YC1000-3, legacy true three-phase quad
	case ModelQS1:
		return 1200
	case ModelQS1A:
		return 1500
	case ModelDS3:
		return 880
	case ModelDS3H:
		return 960
	case ModelDS3L:
		return 730
	case ModelQS2:
		return 2200 // single-phase 4-channel, EMEA 230V-50Hz
	case ModelQT2:
		return 2000 // EMEA 3/N/PE 400V (NA 480V SKU is 1800)
	case ModelExt29, ModelExt30, ModelExt31:
		return 0 // three-phase variants, AC rating not yet pinned
	}
	return 0
}

// ds3BySerial is the DS3 variant and rated AC output by the first three
// digits of the serial, as in the stock firmware's getDS3_LC_valueID
// (main.exe 0x42328), which scales the LF grid setting by it. The firmware
// names no model for 702 and 707, so those keep the DS3 label.
var ds3BySerial = map[string]struct {
	model uint8
	watts uint32
}{
	"702": {ModelDS3, 640},
	"703": {ModelDS3L, 730},
	"704": {ModelDS3, 880},
	"705": {ModelDS3H, 960},
	"707": {ModelDS3, 800},
}

// RatedModel returns the model code to label the inverter with serial uid
// by, and its rated AC output in watts. A DS3-L or DS3-H may report the
// DS3's code (0x20), so for the DS3 codes the serial prefix decides; other
// prefixes and models give modelCode and NameplateWattsForModel. The
// radio protocol keeps using the reported code.
func RatedModel(uid string, modelCode uint8) (model uint8, watts uint32) {
	switch modelCode {
	case ModelDS3, ModelDS3H, ModelDS3L:
		if len(uid) >= 3 {
			if v, ok := ds3BySerial[uid[:3]]; ok {
				return v.model, v.watts
			}
		}
	}
	return modelCode, NameplateWattsForModel(modelCode)
}
