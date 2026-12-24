package ctmeter

import (
	"context"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"math"
	"os"
	"sync"
	"time"

	"github.com/bolkedebruin/openaps/internal/zigbee/uart"
)

const (
	DefaultPort     = "/dev/ttyO3"
	DefaultCoefCT   = 1.0
	FrameSize       = 90
	RequestSize     = 14
	DefaultTimeout  = 2 * time.Second
	DefaultInterval = 10 * time.Second
	RetryDelay      = 5 * time.Second

	divFreq    = 65536000.0
	divVolt    = 84012.0
	divPower   = 1680.24
	divCurrent = 16777.2
	divEnergy  = 3200.0
	divPF      = 8388608.0
	ratioCTHW  = 5.0 / 13.0
)

// Channel identifies the CT measurement channel on the ECU-C.
type Channel uint8

const (
	ChannelPV   Channel = 0x01
	ChannelGrid Channel = 0x02
)

func (c Channel) String() string {
	switch c {
	case ChannelPV:
		return "pv"
	case ChannelGrid:
		return "grid"
	default:
		return fmt.Sprintf("ch_%d", uint8(c))
	}
}

var (
	reqPV   = [RequestSize]byte{0xfb, 0xfb, 0x09, 0xe4, 0x00, 0x01, 0x01, 0x00, 0x00, 0x00, 0x00, 0xef, 0xfe, 0xfe}
	reqGrid = [RequestSize]byte{0xfb, 0xfb, 0x09, 0xe4, 0x00, 0x01, 0x02, 0x00, 0x00, 0x00, 0x00, 0xf0, 0xfe, 0xfe}
)

// PhaseData holds the decoded measurements for a single phase (A, B, or C).
type PhaseData struct {
	VoltageV    float64 `json:"voltage_v"`
	CurrentA    float64 `json:"current_a"`
	PowerW      float64 `json:"power_w"`
	PowerFactor float64 `json:"power_factor"`
	EnergyKWh   float64 `json:"energy_kwh"`
}

// ChannelReading represents a decoded and validated 90-byte CT frame.
type ChannelReading struct {
	Channel     string               `json:"channel"`
	CRCOK       bool                 `json:"crc_ok"`
	FrequencyHz float64              `json:"frequency_hz"`
	TotalPowerW float64              `json:"total_power_w"`
	Phases      map[string]PhaseData `json:"phases"`
	Timestamp   time.Time            `json:"timestamp"`
}

// Snapshot holds the latest PV and Grid readings along with calculated consumption.
type Snapshot struct {
	Status            string          `json:"status"`
	UpdatedAt         time.Time       `json:"updated_at"`
	PV                *ChannelReading `json:"pv,omitempty"`
	Grid              *ChannelReading `json:"grid,omitempty"`
	HouseConsumptionW float64         `json:"house_consumption_w"`
	LastError         string          `json:"last_error,omitempty"`
}

// CRC16CCITTFALSE computes CRC16-CCITT-FALSE (poly=0x1021, init=0xFFFF).
func CRC16CCITTFALSE(data []byte) uint16 {
	var crc uint16 = 0xFFFF
	for _, b := range data {
		crc ^= uint16(b) << 8
		for i := 0; i < 8; i++ {
			if crc&0x8000 != 0 {
				crc = (crc << 1) ^ 0x1021
			} else {
				crc <<= 1
			}
		}
	}
	return crc
}

func roundTo(val float64, decimals int) float64 {
	pow := math.Pow(10, float64(decimals))
	return math.Round(val*pow) / pow
}

func decodeSignedPower(b []byte) float64 {
	if b[0]&0x80 != 0 {
		inv := [4]byte{^b[0], ^b[1], ^b[2], ^b[3]}
		return -float64(binary.BigEndian.Uint32(inv[:]))
	}
	return float64(binary.BigEndian.Uint32(b))
}

func decodePF(b []byte) float64 {
	raw := int32(b[0])<<16 | int32(b[1])<<8 | int32(b[2])
	if raw >= 8388608 {
		raw -= 16777216
	}
	return roundTo(float64(raw)/divPF, 4)
}

// ParseFrame validates (header, footer, CRC16) and decodes a 90-byte CT frame.
func ParseFrame(frame []byte, coefCT float64) (*ChannelReading, error) {
	if len(frame) != FrameSize {
		return nil, fmt.Errorf("ctmeter: invalid frame length %d (expected %d)", len(frame), FrameSize)
	}
	if frame[0] != 0xfb || frame[1] != 0xfb || frame[2] != 0x55 || frame[3] != 0xd4 {
		return nil, errors.New("ctmeter: invalid frame header")
	}
	if frame[88] != 0xfe || frame[89] != 0xfe {
		return nil, errors.New("ctmeter: invalid frame footer")
	}

	expectedCRC := binary.BigEndian.Uint16(frame[86:88])
	computedCRC := CRC16CCITTFALSE(frame[2:86])
	if computedCRC != expectedCRC {
		return nil, fmt.Errorf("ctmeter: invalid CRC16 (computed=0x%04x, got=0x%04x)", computedCRC, expectedCRC)
	}

	if coefCT <= 0 {
		coefCT = DefaultCoefCT
	}

	ch := Channel(frame[6])
	rawFreq := uint32(frame[8])<<16 | uint32(frame[9])<<8 | uint32(frame[10])
	freqHz := 0.0
	if rawFreq > 0 {
		freqHz = roundTo(divFreq/float64(rawFreq), 2)
	}

	phaseNames := [3]string{"A", "B", "C"}
	phases := make(map[string]PhaseData, 3)
	totalPower := 0.0

	for idx, name := range phaseNames {
		vRaw := binary.BigEndian.Uint32(frame[11+idx*4 : 15+idx*4])
		pRaw := decodeSignedPower(frame[23+idx*4 : 27+idx*4])
		pf := decodePF(frame[35+idx*3 : 38+idx*3])
		eRaw := binary.BigEndian.Uint32(frame[44+idx*4 : 48+idx*4])
		iRaw := binary.BigEndian.Uint32(frame[56+idx*4 : 60+idx*4])

		powerW := roundTo((pRaw/divPower)*ratioCTHW*coefCT, 2)
		totalPower += powerW

		phases[name] = PhaseData{
			VoltageV:    roundTo(float64(vRaw)/divVolt, 2),
			CurrentA:    roundTo((float64(iRaw)/divCurrent)*ratioCTHW/10.0*coefCT, 3),
			PowerW:      powerW,
			PowerFactor: pf,
			EnergyKWh:   roundTo(float64(eRaw)/divEnergy, 4),
		}
	}

	return &ChannelReading{
		Channel:     ch.String(),
		CRCOK:       true,
		FrequencyHz: freqHz,
		TotalPowerW: roundTo(totalPower, 2),
		Phases:      phases,
		Timestamp:   time.Now().UTC(),
	}, nil
}

// Client manages serial communication with the CT board on /dev/ttyO3.
type Client struct {
	portPath string
	coefCT   float64
	timeout  time.Duration
	mu       sync.Mutex
	file     *os.File
	rw       io.ReadWriter
	flush    func()
}

// NewClient creates a serial CT client.
func NewClient(portPath string, coefCT float64) *Client {
	if portPath == "" {
		portPath = DefaultPort
	}
	if coefCT <= 0 {
		coefCT = DefaultCoefCT
	}
	return &Client{
		portPath: portPath,
		coefCT:   coefCT,
		timeout:  DefaultTimeout,
	}
}

// Open opens and configures the serial port at 57600 8N1 raw mode using internal/zigbee/uart.
func (c *Client) Open() error {
	c.mu.Lock()
	defer c.mu.Unlock()

	if c.rw != nil {
		return nil
	}

	f, err := uart.OpenSerial(c.portPath)
	if err != nil {
		return fmt.Errorf("ctmeter: %w", err)
	}

	c.file = f
	c.rw = f
	c.flush = func() {
		rc, err := f.SyscallConn()
		if err != nil {
			return
		}
		_ = rc.Control(func(fd uintptr) {
			flushInput(int(fd))
		})
	}
	return nil
}

// Close closes the serial port.
func (c *Client) Close() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.file == nil {
		c.rw = nil
		c.flush = nil
		return nil
	}
	err := c.file.Close()
	c.file = nil
	c.rw = nil
	c.flush = nil
	return err
}

// ReadChannel queries a channel (PV or Grid), verifies the reply channel, and returns the decoded reading.
func (c *Client) ReadChannel(ch Channel) (*ChannelReading, error) {
	c.mu.Lock()
	defer c.mu.Unlock()

	if c.rw == nil {
		return nil, errors.New("ctmeter: serial port not open")
	}

	var req []byte
	switch ch {
	case ChannelPV:
		req = reqPV[:]
	case ChannelGrid:
		req = reqGrid[:]
	default:
		return nil, fmt.Errorf("ctmeter: unsupported channel %d", ch)
	}

	// Discard any stale/partial bytes from an earlier timed-out reply.
	if c.flush != nil {
		c.flush()
	}

	if _, err := c.rw.Write(req); err != nil {
		return nil, fmt.Errorf("ctmeter: write request %s: %w", ch, err)
	}

	frame, err := readExactFrame(c.rw, c.timeout)
	if err != nil {
		return nil, fmt.Errorf("ctmeter: read %s: %w", ch, err)
	}

	reading, err := ParseFrame(frame, c.coefCT)
	if err != nil {
		return nil, fmt.Errorf("ctmeter: parse %s: %w", ch, err)
	}
	if reading.Channel != ch.String() {
		return nil, fmt.Errorf("ctmeter: unexpected channel (asked %s, got %s)", ch, reading.Channel)
	}
	return reading, nil
}

type readDeadliner interface {
	SetReadDeadline(t time.Time) error
}

func readExactFrame(r io.Reader, timeout time.Duration) ([]byte, error) {
	if d, ok := r.(readDeadliner); ok && timeout > 0 {
		if err := d.SetReadDeadline(time.Now().Add(timeout)); err != nil {
			return nil, fmt.Errorf("set read deadline: %w", err)
		}
		defer func() {
			_ = d.SetReadDeadline(time.Time{})
		}()
	}

	buf := make([]byte, FrameSize)
	if _, err := io.ReadFull(r, buf); err != nil {
		return nil, err
	}
	return buf, nil
}

// Poller periodically queries the PV and Grid channels in the background.
type Poller struct {
	client   *Client
	interval time.Duration
	mu       sync.RWMutex
	snapshot Snapshot
}

// NewPoller creates a periodic poller ready to run in a goroutine.
func NewPoller(client *Client, interval time.Duration) *Poller {
	if interval <= 0 {
		interval = DefaultInterval
	}
	return &Poller{
		client:   client,
		interval: interval,
		snapshot: Snapshot{Status: "starting"},
	}
}

// Run starts the polling loop until the context is canceled.
// It retries opening the serial port with a delay on startup or after an error.
func (p *Poller) Run(ctx context.Context) error {
	defer p.client.Close()

	for {
		if err := p.client.Open(); err != nil {
			p.setError(err)
			select {
			case <-ctx.Done():
				return ctx.Err()
			case <-time.After(RetryDelay):
				continue
			}
		}

		p.pollOnce()

		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(p.interval):
		}
	}
}

func (p *Poller) pollOnce() {
	pv, errPV := p.client.ReadChannel(ChannelPV)
	time.Sleep(150 * time.Millisecond)
	grid, errGrid := p.client.ReadChannel(ChannelGrid)

	if errPV != nil || errGrid != nil {
		// Reopen the port on the next cycle so transient UART/USB errors recover.
		_ = p.client.Close()
	}

	p.mu.Lock()
	defer p.mu.Unlock()

	p.snapshot.UpdatedAt = time.Now().UTC()
	if errPV == nil {
		p.snapshot.PV = pv
	} else {
		p.snapshot.PV = nil
	}
	if errGrid == nil {
		p.snapshot.Grid = grid
	} else {
		p.snapshot.Grid = nil
	}

	if errPV != nil || errGrid != nil {
		p.snapshot.Status = "error"
		p.snapshot.LastError = fmt.Sprintf("pv=%v grid=%v", errPV, errGrid)
	} else {
		p.snapshot.Status = "ok"
		p.snapshot.LastError = ""
	}

	pvW := 0.0
	gridW := 0.0
	if p.snapshot.PV != nil {
		pvW = p.snapshot.PV.TotalPowerW
	}
	if p.snapshot.Grid != nil {
		gridW = p.snapshot.Grid.TotalPowerW
	}
	p.snapshot.HouseConsumptionW = roundTo(pvW+gridW, 2)
}

func (p *Poller) setError(err error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.snapshot.Status = "error"
	p.snapshot.LastError = err.Error()
	p.snapshot.PV = nil
	p.snapshot.Grid = nil
	p.snapshot.HouseConsumptionW = 0
	p.snapshot.UpdatedAt = time.Now().UTC()
}

// Snapshot returns a thread-safe copy of the latest reading.
func (p *Poller) Snapshot() Snapshot {
	p.mu.RLock()
	defer p.mu.RUnlock()
	return p.snapshot
}
