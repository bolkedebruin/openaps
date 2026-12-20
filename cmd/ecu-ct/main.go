package main

import (
	"context"
	"flag"
	"log"
	"net"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/bolkedebruin/openaps/internal/ctmeter"
	"github.com/bolkedebruin/openaps/internal/logx"
	"github.com/bolkedebruin/openaps/wire"
)

var version = "dev"

func channelToWire(chID uint32, r *ctmeter.ChannelReading) *wire.CTChannelReading {
	if r == nil {
		return nil
	}
	out := &wire.CTChannelReading{
		Channel: chID,
		Name:    r.Channel,
		TotalW:  r.TotalPowerW,
		TsMs:    r.Timestamp.UnixMilli(),
	}
	for _, phaseName := range []string{"A", "B", "C"} {
		pd, ok := r.Phases[phaseName]
		if !ok {
			continue
		}
		out.Phases = append(out.Phases, &wire.CTPhaseData{
			VoltageV:    pd.VoltageV,
			CurrentA:    pd.CurrentA,
			PowerW:      pd.PowerW,
			PowerFactor: pd.PowerFactor,
			FrequencyHz: r.FrequencyHz,
		})
	}
	return out
}

func snapshotToWire(snap ctmeter.Snapshot) *wire.CTSample {
	sample := &wire.CTSample{
		TsMs:  snap.UpdatedAt.UnixMilli(),
		Error: snap.LastError,
	}
	if ch := channelToWire(1, snap.PV); ch != nil {
		sample.Channels = append(sample.Channels, ch)
	}
	if ch := channelToWire(2, snap.Grid); ch != nil {
		sample.Channels = append(sample.Channels, ch)
	}
	return sample
}

func publishSession(ctx context.Context, conn net.Conn, poller *ctmeter.Poller, interval time.Duration) error {
	hostname, _ := os.Hostname()
	hello := &wire.Envelope{
		Body: &wire.Envelope_Hello{
			Hello: &wire.Hello{
				Backend:     "ecu-ct",
				Version:     version,
				Hostname:    hostname,
				StartedAtMs: time.Now().UnixMilli(),
				BusCaps:     []string{"ct"},
				Role:        wire.Role_PUBLISHER,
			},
		},
	}
	if err := wire.WriteFrame(conn, hello); err != nil {
		return err
	}

	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return nil
		case <-ticker.C:
			env := &wire.Envelope{
				Body: &wire.Envelope_CtSample{
					CtSample: snapshotToWire(poller.Snapshot()),
				},
			}
			if err := wire.WriteFrame(conn, env); err != nil {
				return err
			}
		}
	}
}

func main() {
	tty := flag.String("tty", "/dev/ttyO3", "serial device for CT meter")
	coef := flag.Float64("coef", 1.0, "CT scaling coefficient")
	interval := flag.Duration("interval", 2*time.Second, "poll and publish interval")
	sock := flag.String("invdriver-sock", "/var/run/inv-driver.sock", "path to inv-driver unix socket")
	lc := logx.Bind(flag.CommandLine, "ecu-ct", "/var/log/ecu-ct.log")
	flag.Parse()
	lc.Init()

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	client := ctmeter.NewClient(*tty, *coef)
	poller := ctmeter.NewPoller(client, *interval)

	go func() {
		if err := poller.Run(ctx); err != nil && ctx.Err() == nil {
			log.Printf("ct poller stopped: %v", err)
		}
	}()

	err := wire.DialLoop(ctx, wire.DialLoopConfig{
		SocketPath: *sock,
		Session: func(ctx context.Context, conn net.Conn) error {
			return publishSession(ctx, conn, poller, *interval)
		},
	})
	if err != nil && ctx.Err() == nil {
		log.Fatalf("ecu-ct dial loop failed: %v", err)
	}
}
