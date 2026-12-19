package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"math"
	"net/http"
	"os"
	"path/filepath"
	"sync"
	"time"

	"github.com/bolkedebruin/openaps/cmd/ecu-web/internal/snapshot"
)

// ExportLimitConfig holds persistent dynamic export-limit settings.
type ExportLimitConfig struct {
	Enabled     bool `json:"enabled"`
	MaxExportW  int  `json:"max_export_w"` // 0 = Zero Export, >0 = max allowed export in W
	HysteresisW int  `json:"hysteresis_w"` // Deadband in W (default 50 W)
	IntervalSec int  `json:"interval_sec"` // Control loop period in s (min 10s, default 15s)
}

// exportLimitPersistedState persists both the configuration and the last commanded
// array cap to avoid unnecessary inverter Flash writes across restarts.
type exportLimitPersistedState struct {
	ExportLimitConfig
	LastCommandedW int  `json:"last_commanded_w,omitempty"`
	HasCommanded   bool `json:"has_commanded,omitempty"`
}

// ExportLimitStatus is the live telemetry payload returned by GET /api/export-limit.
type ExportLimitStatus struct {
	Config          ExportLimitConfig `json:"config"`
	State           string            `json:"state"` // disabled | regulating | holding | ct_unavailable | ct_reversed | no_inverters | error
	GridW           float64           `json:"grid_w"`
	PVW             float64           `json:"pv_w"`
	HouseW          float64           `json:"house_w"`
	TargetArrayW    int               `json:"target_array_w"`
	TotalNameplateW int               `json:"total_nameplate_w"`
	LastAction      string            `json:"last_action,omitempty"`
	LastUpdated     string            `json:"last_updated,omitempty"`
	LastError       string            `json:"last_error,omitempty"`
}

// ctReadingDTO extracts the needed fields from the CT snapshot without type coupling.
type ctReadingDTO struct {
	Status            string  `json:"status"`
	HouseConsumptionW float64 `json:"house_consumption_w"`
	PV                struct {
		TotalPowerW float64 `json:"total_power_w"`
	} `json:"pv"`
	Grid struct {
		TotalPowerW float64 `json:"total_power_w"`
	} `json:"grid"`
}

type exportLimitController struct {
	srv      *Server
	filePath string

	mu             sync.Mutex
	cfg            ExportLimitConfig
	status         ExportLimitStatus
	lastCommandedW int
	hasCommanded   bool
	wakeCh         chan struct{}
}

func defaultExportLimitConfig() ExportLimitConfig {
	return ExportLimitConfig{
		Enabled:     false,
		MaxExportW:  0,
		HysteresisW: 50,
		IntervalSec: 15,
	}
}

func newExportLimitController(srv *Server) *exportLimitController {
	path := ""
	if srv.cfg.StateDir != "" {
		path = filepath.Join(srv.cfg.StateDir, "export-limit.json")
	}
	c := &exportLimitController{
		srv:      srv,
		filePath: path,
		cfg:      defaultExportLimitConfig(),
		wakeCh:   make(chan struct{}, 1),
	}
	c.load()
	c.status = ExportLimitStatus{
		Config: c.cfg,
		State:  "disabled",
	}
	if c.cfg.Enabled {
		c.status.State = "holding"
		if c.hasCommanded && c.lastCommandedW > 0 {
			c.status.TargetArrayW = c.lastCommandedW
		}
	}
	return c
}

func (c *exportLimitController) load() {
	if c.filePath == "" {
		return
	}
	b, err := os.ReadFile(c.filePath)
	if err != nil {
		return
	}
	var st exportLimitPersistedState
	if err := json.Unmarshal(b, &st); err != nil {
		slog.Warn("export-limit: failed to parse config", "err", err)
		return
	}
	c.cfg = sanitizeExportLimitConfig(st.ExportLimitConfig)
	if st.HasCommanded && st.LastCommandedW > 0 {
		c.lastCommandedW = st.LastCommandedW
		c.hasCommanded = true
	}
}

func (c *exportLimitController) saveLocked() error {
	if c.filePath == "" {
		return nil
	}
	st := exportLimitPersistedState{
		ExportLimitConfig: c.cfg,
		LastCommandedW:    c.lastCommandedW,
		HasCommanded:      c.hasCommanded,
	}
	b, err := json.MarshalIndent(st, "", "  ")
	if err != nil {
		return err
	}
	tmp := c.filePath + ".tmp"
	if err := os.WriteFile(tmp, b, 0600); err != nil {
		return err
	}
	return os.Rename(tmp, c.filePath)
}

func sanitizeExportLimitConfig(cfg ExportLimitConfig) ExportLimitConfig {
	if cfg.MaxExportW < 0 {
		cfg.MaxExportW = 0
	}
	if cfg.HysteresisW < 10 {
		cfg.HysteresisW = 50
	}
	if cfg.IntervalSec < 10 {
		cfg.IntervalSec = 15
	}
	return cfg
}

func (c *exportLimitController) IsEnabled() bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.cfg.Enabled
}

func (c *exportLimitController) Status() ExportLimitStatus {
	c.mu.Lock()
	defer c.mu.Unlock()
	st := c.status
	st.Config = c.cfg
	return st
}

func (c *exportLimitController) Update(ctx context.Context, next ExportLimitConfig) (ExportLimitStatus, error) {
	next = sanitizeExportLimitConfig(next)

	c.mu.Lock()
	wasEnabled := c.cfg.Enabled
	c.cfg = next
	if !next.Enabled {
		c.status.State = "disabled"
		c.status.LastError = ""
		c.hasCommanded = false
		c.lastCommandedW = 0
	}
	if err := c.saveLocked(); err != nil {
		c.mu.Unlock()
		return ExportLimitStatus{}, err
	}
	c.mu.Unlock()

	// Release inverters back to 100% when regulation is turned off.
	if wasEnabled && !next.Enabled {
		c.releaseToFullPower(ctx)
	}

	// Wake the control loop immediately when enabled.
	select {
	case c.wakeCh <- struct{}{}:
	default:
	}

	return c.Status(), nil
}

func (c *exportLimitController) run(ctx context.Context) {
	for {
		c.mu.Lock()
		interval := time.Duration(c.cfg.IntervalSec) * time.Second
		enabled := c.cfg.Enabled
		c.mu.Unlock()

		if interval < 10*time.Second {
			interval = 15 * time.Second
		}

		timer := time.NewTimer(interval)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-c.wakeCh:
			timer.Stop()
		case <-timer.C:
		}

		c.mu.Lock()
		enabled = c.cfg.Enabled
		c.mu.Unlock()
		if !enabled {
			continue
		}
		c.step(ctx)
	}
}

func (c *exportLimitController) readCT() (*ctReadingDTO, error) {
	if c.srv.cfg.CTSnapshot == nil {
		return nil, fmt.Errorf("ct meter not configured")
	}
	raw := c.srv.cfg.CTSnapshot()
	if raw == nil {
		return nil, fmt.Errorf("empty ct snapshot")
	}
	b, err := json.Marshal(raw)
	if err != nil {
		return nil, err
	}
	var ct ctReadingDTO
	if err := json.Unmarshal(b, &ct); err != nil {
		return nil, err
	}
	if ct.Status != "ok" {
		return nil, fmt.Errorf("ct status=%s", ct.Status)
	}
	return &ct, nil
}

func (c *exportLimitController) onlineInverters() ([]snapshot.InverterDTO, int, float64) {
	fleet := c.srv.cfg.Snap.Fleet(time.Now())
	var online []snapshot.InverterDTO
	totalNameplate := 0
	for _, inv := range fleet.Inverters {
		if inv.Online && inv.NameplateW > 0 && len(inv.Panels) > 0 {
			online = append(online, inv)
			totalNameplate += int(inv.NameplateW)
		}
	}
	return online, totalNameplate, fleet.ActivePowerW
}

func (c *exportLimitController) step(ctx context.Context) {
	nowStr := time.Now().Format(time.RFC3339)

	ct, err := c.readCT()
	if err != nil {
		c.mu.Lock()
		c.status.State = "ct_unavailable"
		c.status.LastError = err.Error()
		c.status.LastUpdated = nowStr
		c.mu.Unlock()
		return
	}

	online, totalNameplate, fleetActiveW := c.onlineInverters()
	if len(online) == 0 || totalNameplate == 0 {
		c.mu.Lock()
		c.status.State = "no_inverters"
		c.status.GridW = ct.Grid.TotalPowerW
		c.status.PVW = ct.PV.TotalPowerW
		c.status.HouseW = ct.HouseConsumptionW
		c.status.TotalNameplateW = 0
		c.status.LastUpdated = nowStr
		c.mu.Unlock()
		return
	}

	// Current PV generation: prefer PV CT meter, fall back to fleet telemetry if PV CT reads 0 while inverters produce.
	currentPVW := ct.PV.TotalPowerW
	if currentPVW < 20 && fleetActiveW > 50 {
		currentPVW = fleetActiveW
	}
	if currentPVW < 0 {
		currentPVW = 0
	}

	// Guard against reversed grid CT clamp: suspend auto-capping if house load goes negative while PV produces.
	if ct.HouseConsumptionW < -100 && currentPVW > 200 {
		c.mu.Lock()
		c.status.State = "ct_reversed"
		c.status.GridW = math.Round(ct.Grid.TotalPowerW*10) / 10
		c.status.PVW = math.Round(currentPVW*10) / 10
		c.status.HouseW = math.Round(ct.HouseConsumptionW*10) / 10
		c.status.TotalNameplateW = totalNameplate
		c.status.LastError = "inconsistent CT reading (check grid CT clamp orientation)"
		c.status.LastUpdated = nowStr
		c.mu.Unlock()
		return
	}

	c.mu.Lock()
	cfg := c.cfg
	lastCmd := c.lastCommandedW
	hasCmd := c.hasCommanded
	c.mu.Unlock()

	if !hasCmd || lastCmd <= 0 || lastCmd > totalNameplate {
		lastCmd = totalNameplate
	}

	// grid_w > 0 = importing from grid, grid_w < 0 = exporting to grid.
	exportW := -ct.Grid.TotalPowerW
	excessExportW := exportW - float64(cfg.MaxExportW)

	newTargetW := lastCmd
	action := "hold"

	if excessExportW > float64(cfg.HysteresisW) {
		// Fast attack (100% of excess) to curb export immediately.
		newTargetW = int(math.Round(currentPVW - excessExportW))
		action = fmt.Sprintf("reduce (-%d W)", int(math.Round(excessExportW)))
	} else if excessExportW < -float64(cfg.HysteresisW) && lastCmd < totalNameplate {
		// Damped release (70% of headroom) to prevent hunting/oscillation.
		marginW := -excessExportW * 0.70
		newTargetW = int(math.Round(float64(lastCmd) + marginW))
		action = fmt.Sprintf("increase (+%d W)", int(math.Round(marginW)))
	}

	// Clamp between a 50 W floor and total array nameplate rating.
	minFloorW := 50
	if newTargetW < minFloorW {
		newTargetW = minFloorW
	}
	if newTargetW > totalNameplate {
		newTargetW = totalNameplate
	}

	// Transmit over ZigBee only when delta exceeds hysteresis (or initial cap) and differs from last command.
	diff := int(math.Abs(float64(newTargetW - lastCmd)))
	needSend := newTargetW != lastCmd && ((!hasCmd && newTargetW < totalNameplate) || (hasCmd && diff >= cfg.HysteresisW) || (hasCmd && newTargetW == totalNameplate))

	var sendErr error
	state := "holding"
	if needSend {
		state = "regulating"
		sendErr = c.applyArrayCap(ctx, online, totalNameplate, newTargetW)
	}

	c.mu.Lock()
	c.status.GridW = math.Round(ct.Grid.TotalPowerW*10) / 10
	c.status.PVW = math.Round(currentPVW*10) / 10
	c.status.HouseW = math.Round(ct.HouseConsumptionW*10) / 10
	c.status.TotalNameplateW = totalNameplate
	c.status.LastUpdated = nowStr
	if sendErr != nil {
		c.status.State = "error"
		c.status.LastError = sendErr.Error()
	} else {
		c.status.State = state
		c.status.LastError = ""
		if needSend {
			c.lastCommandedW = newTargetW
			c.hasCommanded = true
			c.status.TargetArrayW = newTargetW
			c.status.LastAction = fmt.Sprintf("%s -> %d W", action, newTargetW)
			_ = c.saveLocked()
		} else {
			c.status.TargetArrayW = lastCmd
		}
	}
	c.mu.Unlock()
}

func (c *exportLimitController) releaseToFullPower(ctx context.Context) {
	online, totalNameplate, _ := c.onlineInverters()
	if len(online) == 0 || totalNameplate == 0 {
		return
	}
	if err := c.applyArrayCap(ctx, online, totalNameplate, totalNameplate); err != nil {
		slog.Warn("export-limit: failed to release to 100%", "err", err)
		return
	}
	c.mu.Lock()
	c.status.TargetArrayW = totalNameplate
	c.status.TotalNameplateW = totalNameplate
	c.status.LastAction = fmt.Sprintf("release 100%% (%d W)", totalNameplate)
	c.status.LastUpdated = time.Now().Format(time.RFC3339)
	c.mu.Unlock()
}

func (c *exportLimitController) applyArrayCap(ctx context.Context, online []snapshot.InverterDTO, totalNameplate, targetW int) error {
	if c.srv.cfg.SendFrame == nil {
		return fmt.Errorf("power control unavailable")
	}
	pct := float64(targetW) / float64(totalNameplate)
	if pct > 1 {
		pct = 1
	}
	if pct < 0 {
		pct = 0
	}
	var lastErr error
	for _, inv := range online {
		invTarget := int(math.Round(pct * float64(inv.NameplateW)))
		frame, _, err := capFrame(inv, invTarget)
		if err != nil {
			lastErr = err
			continue
		}
		if err := c.srv.cfg.SendFrame(ctx, inv.UID, frame); err != nil {
			lastErr = err
			continue
		}
	}
	return lastErr
}

func (s *Server) handleGetExportLimit(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, s.exportCtrl.Status())
}

func (s *Server) handlePutExportLimit(w http.ResponseWriter, r *http.Request) {
	var body ExportLimitConfig
	if !decodeJSON(w, r, &body) {
		return
	}
	st, err := s.exportCtrl.Update(r.Context(), body)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	writeJSON(w, http.StatusOK, st)
}
