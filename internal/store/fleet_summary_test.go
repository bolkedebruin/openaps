package store

import (
	"context"
	"testing"

	"github.com/bolkedebruin/openaps/codec"
)

// A DS3-L reports the DS3's model code; the fleet nameplate rates it by
// its serial (codec.RatedModel). In a mixed fleet the other inverters keep
// their own rating, and an inverter without a model code counts but adds
// nothing.
func TestFleetSummary_RatesDS3VariantsBySerial(t *testing.T) {
	t.Parallel()
	st := openTestStore(t)
	ctx := context.Background()
	code := func(c uint8) *uint32 { v := uint32(c); return &v }
	for _, inv := range []struct {
		uid  string
		code *uint32
	}{
		{"703000123456", code(codec.ModelDS3)},  // DS3-L: 730
		{"704000123457", code(codec.ModelDS3)},  // DS3: 880
		{"706000123458", code(codec.ModelDS3)},  // unknown prefix, DS3 code: 880
		{"801000123459", code(codec.ModelQS1A)}, // QS1A: 1500
		{"703000123460", nil},                   // model not yet learned: 0
	} {
		if _, err := st.UpsertInverterInfo(ctx, InverterInfoUpdate{UID: inv.uid, TsMs: 1, ModelCode: inv.code}); err != nil {
			t.Fatalf("UpsertInverterInfo(%s): %v", inv.uid, err)
		}
	}
	totalW, count, err := st.FleetSummary(ctx)
	if err != nil {
		t.Fatalf("FleetSummary: %v", err)
	}
	if want := uint32(730 + 880 + 880 + 1500); totalW != want || count != 5 {
		t.Errorf("FleetSummary = (%d W, %d), want (%d W, 5)", totalW, count, want)
	}
}
