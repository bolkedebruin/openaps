package ingest

import (
	"context"
	"testing"

	"github.com/bolkedebruin/openaps/codec"
	"github.com/bolkedebruin/openaps/internal/store"
	"github.com/bolkedebruin/openaps/wire"
)

func TestQS2ModelCodeAvailableAfterRestart(t *testing.T) {
	in := newIngestor(t)
	ctx := context.Background()
	uid := "821000000001"
	code := uint32(0x36)
	stale := "DS3"

	if _, err := in.S.UpsertInverterInfo(ctx, store.InverterInfoUpdate{
		UID:       uid,
		ShortAddr: 2783,
		TsMs:      1000,
		Model:     &stale,
		ModelCode: &code,
	}); err != nil {
		t.Fatal(err)
	}

	restarted := &Ingestor{S: in.S}
	if err := restarted.LoadModelCodes(ctx); err != nil {
		t.Fatal(err)
	}

	if got := restarted.modelFor(uid); got != 0x36 {
		t.Fatalf("model = %#x, want 0x36", got)
	}

	if got := restarted.modelFor("999999999999"); got != 0 {
		t.Fatalf("unknown model = %#x, want 0", got)
	}

	// First telemetry frame after restart, before any info reply.
	env := codec.L1Envelope{
		ShortAddr: 2783,
		PeerUID:   [6]byte{0x82, 0x10, 0, 0, 0, 1},
		L2Frame:   codec.BuildL2Frame(codec.CmdReplyDS3, make([]byte, 0x5b)),
	}

	rep, err := codec.DecodeReplyForModel(env, restarted.modelFor(env.PeerUIDString()))
	if err != nil {
		t.Fatal(err)
	}

	if len(rep.Panels) != 4 {
		t.Fatalf("panels = %d, want 4", len(rep.Panels))
	}

	if rep.ModelLabel() != "QS2" {
		t.Fatalf("model = %q, want QS2", rep.ModelLabel())
	}

	if err := restarted.handleTelemetry(ctx, telemetryFromReply(rep, 2000)); err != nil {
		t.Fatal(err)
	}

	var model string
	var storedCode int
	err = in.S.DB().QueryRowContext(ctx,
		"SELECT model, model_code FROM inverters WHERE uid = ?", uid,
	).Scan(&model, &storedCode)
	if err != nil {
		t.Fatal(err)
	}

	if model != "QS2" || storedCode != 0x36 {
		t.Fatalf("stored model = %q, code = %#x, want QS2/0x36", model, storedCode)
	}
}

func TestModelCacheUpdatedByInverterInfo(t *testing.T) {
	in := newIngestor(t)
	ctx := context.Background()
	uid := "821000000002"
	code := uint32(0x36)

	info := &wire.InverterInfo{
		PeerUid:   uid,
		ShortAddr: 2784,
		TsMs:      1000,
		ModelCode: &code,
	}

	if err := in.handleInverterInfo(ctx, info); err != nil {
		t.Fatal(err)
	}
	if got := in.modelFor(uid); got != 0x36 {
		t.Fatalf("cached model = %#x, want 0x36", got)
	}

	// A partial update must preserve the known model.
	info.ModelCode = nil
	if err := in.handleInverterInfo(ctx, info); err != nil {
		t.Fatal(err)
	}
	if got := in.modelFor(uid); got != 0x36 {
		t.Fatalf("partial update lost cached model: %#x", got)
	}

	// Rejected updates must not change the cache.
	other := uint32(0x20)
	info.ModelCode = &other
	info.ShortAddr = 0x10000

	if err := in.handleInverterInfo(ctx, info); err == nil {
		t.Fatal("invalid short address accepted")
	}
	if got := in.modelFor(uid); got != 0x36 {
		t.Fatalf("rejected update changed cached model: %#x", got)
	}
}

func TestProtectionModelFamily(t *testing.T) {
	for _, tc := range []struct {
		model string
		ds3   bool
	}{
		{"DS3", true},
		{"DS3H", true},
		{"DS3L", true},
		{"QS2", true},
		{"QS1", false},
		{"QS1A", false},
		{"YC600", false},
	} {
		t.Run(tc.model, func(t *testing.T) {
			in := &Ingestor{}
			uid := "821000000001"
			in.noteProtFamily(uid, tc.model)
			got, ok := in.protFamily[uid]
			if !ok || got != tc.ds3 {
				t.Errorf("model %s: DS3 family = %v, want %v",
					tc.model, got, tc.ds3)
			}
		})
	}
}
