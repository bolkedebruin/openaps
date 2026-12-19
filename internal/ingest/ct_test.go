package ingest

import (
	"context"
	"testing"

	"github.com/bolkedebruin/openaps/wire"
)

func TestHandleCTSample_CachesLatest(t *testing.T) {
	in := &Ingestor{}
	if got := in.CTSample(); got != nil {
		t.Fatalf("initial CTSample() = %v, want nil", got)
	}

	env := &wire.Envelope{
		Body: &wire.Envelope_CtSample{
			CtSample: &wire.CTSample{
				TsMs: 1700000000000,
				Channels: []*wire.CTChannelReading{
					{Channel: 1, Name: "PV", TotalW: 1234.5},
					{Channel: 2, Name: "GRID", TotalW: -250.0},
				},
			},
		},
	}

	if err := in.Handle(context.Background(), "ecu-ct", env); err != nil {
		t.Fatalf("Handle() error = %v", err)
	}

	got := in.CTSample()
	if got == nil {
		t.Fatal("CTSample() = nil after Handle, want sample")
	}
	if len(got.Channels) != 2 || got.Channels[0].TotalW != 1234.5 || got.Channels[1].TotalW != -250.0 {
		t.Fatalf("unexpected channels: %+v", got.Channels)
	}
}

func TestHandleCTSample_RejectsNilBody(t *testing.T) {
	in := &Ingestor{}
	env := &wire.Envelope{Body: &wire.Envelope_CtSample{CtSample: nil}}
	if err := in.Handle(context.Background(), "ecu-ct", env); err == nil {
		t.Fatal("Handle(nil CtSample) error = nil, want error")
	}
}
