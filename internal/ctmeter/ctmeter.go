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
	"syscall"
	"time"
	"unsafe"
)

const (
	DefaultPort     = "/dev/ttyO3"
	DefaultCoefCT   = 1.0
	FrameSize       = 90
	RequestSize     = 14
	DefaultTimeout  = 2 * time.Second
	DefaultInterval = 10 * time.Second

	// Masque CBAUD Linux (non exposé dans syscall sur linux/arm64).
	linuxCBAUD uint32 = 0o010017

	divFreq    = 65536000.0
	divVolt    = 84012.0
	divPower   = 1680.24
	divCurrent = 16777.2
	divEnergy  = 3200.0
	divPF      = 8388608.0
	ratioCTHW  = 5.0 / 13.0
)

// Channel identifie le canal de mesure CT sur l'ECU-C.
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

// PhaseData regroupe les mesures décodées pour une phase (A, B ou C).
type PhaseData struct {
	VoltageV    float64 `json:"voltage_v"`
	CurrentA    float64 `json:"current_a"`
	PowerW      float64 `json:"power_w"`
	PowerFactor float64 `json:"power_factor"`
	EnergyKWh   float64 `json:"energy_kwh"`
}

// ChannelReading représente une trame CT de 90 octets décodée et validée.
type ChannelReading struct {
	Channel     string               `json:"channel"`
	CRCOK       bool                 `json:"crc_ok"`
	FrequencyHz float64              `json:"frequency_hz"`
	TotalPowerW float64              `json:"total_power_w"`
	Phases      map[string]PhaseData `json:"phases"`
	Timestamp   time.Time            `json:"timestamp"`
}

// Snapshot regroupe les dernières lectures PV et Réseau avec la consommation calculée.
type Snapshot struct {
	Status            string          `json:"status"`
	UpdatedAt         time.Time       `json:"updated_at"`
	PV                *ChannelReading `json:"pv,omitempty"`
	Grid              *ChannelReading `json:"grid,omitempty"`
	HouseConsumptionW float64         `json:"house_consumption_w"`
	LastError         string          `json:"last_error,omitempty"`
}

// CRC16CCITTFALSE calcule le CRC16-CCITT-FALSE (poly=0x1021, init=0xFFFF).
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

// ParseFrame valide (en-tête, fin, CRC16) et décode une trame CT de 90 octets.
func ParseFrame(frame []byte, coefCT float64) (*ChannelReading, error) {
	if len(frame) != FrameSize {
		return nil, fmt.Errorf("ctmeter: longueur invalide %d (attendu %d)", len(frame), FrameSize)
	}
	if frame[0] != 0xfb || frame[1] != 0xfb || frame[2] != 0x55 || frame[3] != 0xd4 {
		return nil, errors.New("ctmeter: en-tête de trame invalide")
	}
	if frame[88] != 0xfe || frame[89] != 0xfe {
		return nil, errors.New("ctmeter: fin de trame invalide")
	}

	expectedCRC := binary.BigEndian.Uint16(frame[86:88])
	computedCRC := CRC16CCITTFALSE(frame[2:86])
	if computedCRC != expectedCRC {
		return nil, fmt.Errorf("ctmeter: CRC16 invalide (calculé=0x%04x, reçu=0x%04x)", computedCRC, expectedCRC)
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

// Client gère la communication série avec la carte CT sur /dev/ttyO3.
type Client struct {
	portPath string
	coefCT   float64
	timeout  time.Duration
	mu       sync.Mutex
	file     *os.File
}

// NewClient crée un client série CT.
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

// Open ouvre et configure le port série en 57600 8N1 mode raw.
func (c *Client) Open() error {
	c.mu.Lock()
	defer c.mu.Unlock()

	if c.file != nil {
		return nil
	}

	f, err := os.OpenFile(c.portPath, os.O_RDWR|syscall.O_NOCTTY|syscall.O_NONBLOCK, 0666)
	if err != nil {
		return fmt.Errorf("ctmeter: ouverture %s: %w", c.portPath, err)
	}

	if err := configureSerial57600Raw(f.Fd()); err != nil {
		_ = f.Close()
		return fmt.Errorf("ctmeter: config termios %s: %w", c.portPath, err)
	}

	// Repasse en mode bloquant (le timeout est géré par VTIME/VMIN).
	if err := syscall.SetNonblock(int(f.Fd()), false); err != nil {
		_ = f.Close()
		return fmt.Errorf("ctmeter: set blocking %s: %w", c.portPath, err)
	}

	c.file = f
	return nil
}

// Close ferme le port série.
func (c *Client) Close() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.file == nil {
		return nil
	}
	err := c.file.Close()
	c.file = nil
	return err
}

func configureSerial57600Raw(fd uintptr) error {
	var t syscall.Termios
	if _, _, errno := syscall.Syscall6(
		syscall.SYS_IOCTL,
		fd,
		uintptr(syscall.TCGETS),
		uintptr(unsafe.Pointer(&t)),
		0, 0, 0,
	); errno != 0 {
		return errno
	}

	// Mode raw : désactive le traitement canonique, l'écho et les contrôles de flux.
	t.Iflag &^= syscall.IGNBRK | syscall.BRKINT | syscall.PARMRK | syscall.ISTRIP |
		syscall.INLCR | syscall.IGNCR | syscall.ICRNL | syscall.IXON
	t.Oflag &^= syscall.OPOST
	t.Lflag &^= syscall.ECHO | syscall.ECHONL | syscall.ICANON | syscall.ISIG | syscall.IEXTEN
	t.Cflag &^= syscall.CSIZE | syscall.PARENB | syscall.CSTOPB | linuxCBAUD
	t.Cflag |= syscall.CS8 | syscall.CREAD | syscall.CLOCAL | syscall.B57600
	t.Ispeed = syscall.B57600
	t.Ospeed = syscall.B57600

	// Lecture bloquante avec timeout inter-caractère de 1 seconde (10 dixièmes de s).
	t.Cc[syscall.VMIN] = 0
	t.Cc[syscall.VTIME] = 10

	if _, _, errno := syscall.Syscall6(
		syscall.SYS_IOCTL,
		fd,
		uintptr(syscall.TCSETS),
		uintptr(unsafe.Pointer(&t)),
		0, 0, 0,
	); errno != 0 {
		return errno
	}
	return nil
}

// ReadChannel interroge un canal (PV ou Grid) et retourne la mesure décodée.
func (c *Client) ReadChannel(ch Channel) (*ChannelReading, error) {
	c.mu.Lock()
	defer c.mu.Unlock()

	if c.file == nil {
		return nil, errors.New("ctmeter: port série non ouvert")
	}

	var req []byte
	switch ch {
	case ChannelPV:
		req = reqPV[:]
	case ChannelGrid:
		req = reqGrid[:]
	default:
		return nil, fmt.Errorf("ctmeter: canal non supporté %d", ch)
	}

	if _, err := c.file.Write(req); err != nil {
		return nil, fmt.Errorf("ctmeter: écriture requête %s: %w", ch, err)
	}

	frame, err := readExactFrame(c.file, c.timeout)
	if err != nil {
		return nil, fmt.Errorf("ctmeter: lecture %s: %w", ch, err)
	}

	return ParseFrame(frame, c.coefCT)
}

func readExactFrame(r io.Reader, timeout time.Duration) ([]byte, error) {
	buf := make([]byte, FrameSize)
	deadline := time.Now().Add(timeout)
	readTotal := 0

	for readTotal < FrameSize {
		if time.Now().After(deadline) {
			return nil, fmt.Errorf("timeout après %d/%d octets", readTotal, FrameSize)
		}
		n, err := r.Read(buf[readTotal:])
		if n > 0 {
			readTotal += n
		}
		if err != nil && !errors.Is(err, io.EOF) {
			return nil, err
		}
	}
	return buf, nil
}

// Poller interroge périodiquement les canaux PV et Grid en arrière-plan.
type Poller struct {
	client   *Client
	interval time.Duration
	mu       sync.RWMutex
	snapshot Snapshot
}

// NewPoller crée un poller périodique prêt à être lancé dans une goroutine.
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

// Run démarre la boucle de polling jusqu'à annulation du contexte.
func (p *Poller) Run(ctx context.Context) error {
	if err := p.client.Open(); err != nil {
		p.setError(err)
		return err
	}
	defer p.client.Close()

	p.pollOnce()

	ticker := time.NewTicker(p.interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-ticker.C:
			p.pollOnce()
		}
	}
}

func (p *Poller) pollOnce() {
	pv, errPV := p.client.ReadChannel(ChannelPV)
	time.Sleep(150 * time.Millisecond)
	grid, errGrid := p.client.ReadChannel(ChannelGrid)

	p.mu.Lock()
	defer p.mu.Unlock()

	p.snapshot.UpdatedAt = time.Now().UTC()
	if errPV == nil {
		p.snapshot.PV = pv
	}
	if errGrid == nil {
		p.snapshot.Grid = grid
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
	p.snapshot.UpdatedAt = time.Now().UTC()
}

// Snapshot retourne une copie thread-safe de la dernière mesure.
func (p *Poller) Snapshot() Snapshot {
	p.mu.RLock()
	defer p.mu.RUnlock()
	return p.snapshot
}
