package sunspec

import (
	"math"
	"strconv"

	"github.com/bolkedebruin/openaps/codec"
	"github.com/bolkedebruin/openaps/internal/sunspec/source"
)

// EncodePerInverterWithProtection produces a self-contained SunSpec bank for a
// single microinverter. Layout is the SunSpec equivalent of "one Fronius
// behind the Datalogger" — Common Model identifies the microinverter, the
// Inverter Model (101, single-phase) exposes its electrical state, and
// Multi-MPPT (160) lists its panels. The IEEE 1547-2018 DER trip + Enter
// Service models are populated from the supplied protection params for this
// inverter.
//
// The bank is intended to be served at a per-inverter Modbus unit ID, so a
// SunSpec scanner walking unit IDs 2..N+1 sees N microinverters as separate
// devices.
func EncodePerInverterWithProtection(inv source.Inverter, ecuid string, unitID uint16, opt Options, prot source.ProtectionParams) Bank {
	if opt.Manufacturer == "" {
		opt.Manufacturer = DefaultManufacturer
	}

	bank := Bank{Regs: make([]uint16, 0, 256), Base: BaseRegister}

	bank.put16(0x5375, 0x6E53) // SunS

	// --- Common Model ---
	bank.put16(CommonModelID, CommonModelBodyLen)
	bank.putString(opt.Manufacturer, 16)
	bank.putString(inverterModelLabel(inv), 16)
	bank.putString("", 8)                            // Opt
	bank.putString(strconv.Itoa(inv.SoftwareVer), 8) // Vr
	bank.putString(inv.UID, 16)                      // SN = inverter UID
	bank.put16(unitID)                               // DA — Modbus unit address
	bank.put16(0)                                    // pad

	// --- Inverter Model 101 (single-phase) ---
	bank.put16(InverterModelSinglePhase, InverterModelBodyLen)

	// A / per-phase A — derive from W/V; 0.1 A units (ASF=-1)
	var a uint16
	if inv.ACVoltageV > 0 && inv.ACPowerW >= 0 {
		amps10 := float64(inv.ACPowerW) / float64(inv.ACVoltageV) * 10
		if amps10 < 65535 {
			a = uint16(amps10 + 0.5)
		}
	}
	bank.put16(a)
	bank.put16(a, notImplU16, notImplU16) // AphA, AphB, AphC
	bank.put16(scaleFactor(-1))           // ASF

	// PPVphAB/BC/CA — line-line voltages, not measured
	bank.put16(notImplU16, notImplU16, notImplU16)

	// PhVphA — line-neutral, B/C unimplemented for single-phase
	v := uint16(0)
	if inv.ACVoltageV > 0 && inv.ACVoltageV < 65535 {
		v = uint16(inv.ACVoltageV)
	}
	bank.put16(v, notImplU16, notImplU16)
	bank.put16(scaleFactor(0)) // VSF

	// W / WSF
	w := int32(inv.ACPowerW)
	bank.put16(uint16(int16(clampInt32(w, -32760, 32760))))
	bank.put16(scaleFactor(0))

	// Hz / HzSF — ×100
	hz := uint16(0)
	if inv.FrequencyHz > 0 {
		hz = uint16(inv.FrequencyHz*100 + 0.5)
	}
	bank.put16(hz)
	bank.put16(scaleFactor(-2))

	// VA / VAr / PF — emitted as "not implemented" by design.
	//
	// APsystems' own SunSpec server (port 502 on the ECU) reports values
	// here for DS3-family inverters by computing VA = A_measured × V,
	// PF = W/VA, VAr = √(VA² − W²). For QS1 it derives A from W/V, so
	// VA collapses to W and Q is structurally zero — VAr=0, PF=1.0
	// regardless of actual conditions.
	//
	// We don't capture the inverters' independently measured A in our
	// snapshot today (parameters_app.conf surfaces W and V but not the
	// per-channel measured A on DS3), so geometric Q can't be honestly
	// computed without proxying APsystems' :502. We choose to emit
	// not-impl rather than fake VAr=0/PF=1 stand-ins for inverters that
	// don't measure Q.
	bank.put16(notImplS16)
	bank.put16(scaleFactor(0))
	bank.put16(notImplS16)
	bank.put16(scaleFactor(0))
	bank.put16(notImplS16)
	bank.put16(scaleFactor(0))

	// WH (acc32) — per-inverter lifetime not tracked; emit 0 (acc32 sentinel)
	bank.putAcc32(0)
	bank.put16(scaleFactor(0))

	// DC fields not exposed per-inverter
	bank.put16(notImplU16) // DCA
	bank.put16(scaleFactor(0))
	bank.put16(notImplU16) // DCV
	bank.put16(scaleFactor(0))
	bank.put16(notImplS16) // DCW
	bank.put16(scaleFactor(0))

	// Tmp
	bank.put16(uint16(int16(clampInt32(int32(inv.TemperatureC), -100, 200))))
	bank.put16(notImplS16) // TmpSnk
	bank.put16(notImplS16) // TmpTrns
	bank.put16(notImplS16) // TmpOt
	bank.put16(scaleFactor(0))

	// St
	bank.put16(inverterOperatingState(inv.Online, inv.ACPowerW))
	bank.put16(0) // StVnd

	// Evt1 + EvtVnd*: typed inv-driver faults preferred, legacy
	// EventBits OR'd into the standard Evt1 for completeness during
	// hybrid. See eventOutputForInverter and docs/EVENTS.md.
	evt1, vnd1, vnd2, vnd3, vnd4 := eventOutputForInverter(inv)
	bank.putAcc32(uint64(evt1))
	bank.putAcc32(uint64(notImplU32)) // Evt2 — reserved
	bank.putAcc32(uint64(vnd1))
	bank.putAcc32(uint64(vnd2))
	bank.putAcc32(uint64(vnd3))
	bank.putAcc32(uint64(vnd4))

	// --- Inverter Float Model 111 — same field set as 101, float32 encoding ---
	emitInverterFloatPerInverter(&bank, inv)

	// --- Model 114 — DC Data float (per-panel) ---
	emitDCDataFloatPerInverter(&bank, inv)

	// --- Model 120 — Nameplate Ratings for THIS inverter ---
	// Per-inverter WRtg comes from inv.NameplateW() — codec.RatedModel
	// (the same table inv-driver uses for the fleet WRtg), else a
	// TypeCode-based fallback.
	emitNameplatePerInverter(&bank, inv)

	// --- Model 123 — Inverter Controls (read/write) for THIS inverter ---
	pct, ena, conn := PerInverterControlsState(inv)
	emitControls(&bank, pct, ena, conn)

	// --- Models 707/708/709/710 + 703 + 711 — DER trip + Enter Service + Freq Droop ---
	// Sourced from this inverter's active protection_parameters60code row.
	// vNom: prefer this inverter's reported AC voltage, fall back to 230 V.
	vNom := float64(inv.ACVoltageV)
	emitDERTripModels(&bank, prot, vNom)
	emitEnterService(&bank, prot, vNom)
	{
		rslt, req := lookupWriteRslt(opt, uint8(unitID), FreqDroopModelID)
		emitFreqDroop(&bank, prot, rslt, req)
	}
	emitFreqWattCurve(&bank, prot)

	// --- Multi-MPPT (160) — only this inverter's panels ---
	if !opt.DisableMPPT {
		emitPerInverterMPPT(&bank, inv)
	}

	bank.put16(EndModelID, 0)
	return bank
}

// panelPowerRegister encodes Model 160 DCW as uint16.
// SunSpec reserves 0xFFFF for unavailable measurements.
func panelPowerRegister(watts int) uint16 {
	if watts < 0 || watts >= 65535 {
		return notImplU16
	}
	return uint16(watts)
}

// panelDCRegisters converts measured panel values into SunSpec registers.
// DCA_SF=-2 (0.01 A), DCV_SF=-1 (0.1 V).
// Missing or invalid measurements are not substituted with AC values.
func panelDCRegisters(inv source.Inverter, i int) (uint16, uint16) {
	amps := notImplU16
	volts := notImplU16

	if i < len(inv.PanelDCAmps) {
		a := inv.PanelDCAmps[i]
		if a >= 0 && a < 655.345 {
			amps = uint16(math.Round(a * 100))
		}
	}
	if i < len(inv.PanelDCVolts) {
		v := inv.PanelDCVolts[i]
		if v > 0 && v < 6553.45 {
			volts = uint16(math.Round(v * 10))
		}
	}
	return amps, volts
}

func emitPerInverterMPPT(bank *Bank, inv source.Inverter) {
	emitMPPTForInverters(bank, []source.Inverter{inv})
}

// inverterModelLabel returns the Common Model `Md` for a per-inverter bank.
//
// The mapping comes from APsystems' wire-protocol type code (parameters_app.conf
// column 2). The same code list is used by HA's homeassistant-apsystems_ecu_reader:
//
//	"01" — YC600 / DS3        (2-channel)
//	"03" — QS1                (4-channel)
//	"04" — DS3-H / DS3D-L     (2-channel)
//	"05" — QT2                (4-channel three-phase)
//	"02" — YC1000             (4-channel three-phase)
//
// The vendor name lives in `Mn`, so don't repeat it here — Venus and HA
// combine Mn + Md when displaying.
func inverterModelLabel(inv source.Inverter) string {
	var code uint8
	if inv.Model > 0 && inv.Model <= 0xff {
		// A DS3-L or DS3-H may report the DS3's code: its serial gives
		// the model then.
		code, _ = codec.RatedModel(inv.UID, uint8(inv.Model))
		if codec.IsKnownModel(code) {
			return codec.ModelLabelForCode(code)
		}
	}
	// An unknown model code may still come with a useful TypeCode.
	if label, ok := typeCodeLabel(inv.TypeCode); ok {
		return label
	}
	if code != 0 {
		return codec.ModelLabelForCode(code)
	}
	if inv.TypeCode != "" {
		return "type-" + inv.TypeCode
	}
	return "microinverter"
}

// typeCodeLabel returns the model label for a known TypeCode.
func typeCodeLabel(tc string) (string, bool) {
	switch tc {
	case "01":
		return "DS3", true
	case "02":
		return "YC1000", true
	case "03":
		return "QS1", true
	case "04":
		return "DS3-H", true
	case "05":
		return "QT2", true
	}
	return "", false
}
