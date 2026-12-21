package source

import (
	"context"
	"testing"

	"github.com/bolkedebruin/openaps/wire"
)

func TestBuilder_TemperatureReported(t *testing.T) {
	temp := 31.6
	client := startSeededClient(t, &wire.Telemetry{
		PeerUid:      "703000123456",
		Model:        "DS3",
		ActivePowerW: 481,
		TemperatureC: &temp,
	})

	b := NewBuilder()
	b.InvDriverClient = client
	snap, err := b.Build(context.Background())
	if err != nil {
		t.Fatalf("Build() error = %v", err)
	}
	if len(snap.Inverters) != 1 {
		t.Fatalf("got %d inverters, want 1", len(snap.Inverters))
	}
	if !snap.Inverters[0].HasTemperature || snap.Inverters[0].TemperatureC != 32 {
		t.Fatalf("inv[0] temp = (%d, %v), want (32, true)", snap.Inverters[0].TemperatureC, snap.Inverters[0].HasTemperature)
	}
	if snap.MaxTemperatureC != 32 || !snap.HasMaxTemperature {
		t.Fatalf("MaxTemperatureC = (%d, %v), want (32, true)", snap.MaxTemperatureC, snap.HasMaxTemperature)
	}
}

func TestBuilder_TemperatureUnset(t *testing.T) {
	client := startSeededClient(t, &wire.Telemetry{
		PeerUid:      "703000123457",
		Model:        "DS3",
		ActivePowerW: 200,
	})

	b := NewBuilder()
	b.InvDriverClient = client
	snap, err := b.Build(context.Background())
	if err != nil {
		t.Fatalf("Build() error = %v", err)
	}
	if len(snap.Inverters) != 1 {
		t.Fatalf("got %d inverters, want 1", len(snap.Inverters))
	}
	if snap.Inverters[0].HasTemperature || snap.Inverters[0].TemperatureC != 0 {
		t.Fatalf("inv[0] temp = (%d, %v), want (0, false)", snap.Inverters[0].TemperatureC, snap.Inverters[0].HasTemperature)
	}
	if snap.MaxTemperatureC != 0 || snap.HasMaxTemperature {
		t.Fatalf("MaxTemperatureC = (%d, %v), want (0, false)", snap.MaxTemperatureC, snap.HasMaxTemperature)
	}
}

// An inverter without a temperature reading (QS1A has none) must not
// count as 0 °C in the fleet maximum.
func TestBuilder_MaxTemperatureSkipsInvertersWithoutReading(t *testing.T) {
	temp := -5.0
	client := startSeededClient(t,
		&wire.Telemetry{
			PeerUid:      "703000123458",
			Model:        "DS3",
			ActivePowerW: 20,
			TemperatureC: &temp,
		},
		&wire.Telemetry{
			PeerUid:      "801000123459",
			Model:        "QS1A",
			ActivePowerW: 20,
		},
	)

	b := NewBuilder()
	b.InvDriverClient = client
	snap, err := b.Build(context.Background())
	if err != nil {
		t.Fatalf("Build() error = %v", err)
	}
	if len(snap.Inverters) != 2 {
		t.Fatalf("got %d inverters, want 2", len(snap.Inverters))
	}
	if snap.MaxTemperatureC != -5 || !snap.HasMaxTemperature {
		t.Fatalf("MaxTemperatureC = (%d, %v), want (-5, true)", snap.MaxTemperatureC, snap.HasMaxTemperature)
	}
}
