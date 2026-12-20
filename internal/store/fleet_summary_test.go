package store

import (
	"context"
	"testing"

	"github.com/bolkedebruin/openaps/codec"
)

// A DS3-L reports the DS3's model code; the fleet nameplate rates it by
// its serial (codec.RatedModel).
func TestFleetSummary_RatesDS3VariantsBySerial(t *testing.T) {
	t.Parallel()
	st := openTestStore(t)
	ctx := context.Background()
	ds3 := uint32(codec.ModelDS3)
	for _, uid := range []string{"703000123456", "704000123457"} {
		if _, err := st.UpsertInverterInfo(ctx, InverterInfoUpdate{UID: uid, TsMs: 1, ModelCode: &ds3}); err != nil {
			t.Fatalf("UpsertInverterInfo(%s): %v", uid, err)
		}
	}
	totalW, count, err := st.FleetSummary(ctx)
	if err != nil {
		t.Fatalf("FleetSummary: %v", err)
	}
	if totalW != 730+880 || count != 2 {
		t.Errorf("FleetSummary = (%d W, %d), want (1610 W, 2)", totalW, count)
	}
}
