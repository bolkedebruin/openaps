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

// ExportLimitConfig holds the persisted configuration for dynamic export limiting.
type ExportLimitConfig struct {
	Enabled     bool `json:"enabled"`
	MaxExportW  int  `json:"max_export_w"` // 0 = Zero Export, >0 = maximum allowed grid export in W
	HysteresisW int  `json:"hysteresis_w"` // Deadband in W (default 50 W)
	IntervalSec int  `json:"interval_sec"` // Control loop interval in seconds (min 10s, default 15s)
}

// ExportLimitStatus represents the live status returned by GET /api/export-limit.
type ExportLimitStatus struct {
	Config          ExportLimitConfig `json:"config"`
	State           string            `json:"state"` // disabled | regulating | holding | ct_unavailable | no_inverters | error
	GridW           float64           `json:"grid_w"`
	PVW             float64           `json:"pv_w"`
	HouseW          float64           `json:"house_w"`
	TargetArrayW    int               `json:"target_array_w"`
	TotalNameplateW int               `json:"total_nameplate_w"`
	LastAction      string            `json:"last_action,omitempty"`
	LastUpdated     string            `json:"last_updated,omitempty"`
	LastError       string            `json:"last_error,omitempty"`
}

// ctReadingDTO extracts the required fields from a CT snapshot without tight coupling.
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
	var cfg ExportLimitConfig
	if err := json.Unmarshal(b, &cfg); err != nil {
		slog.Warn("export-limit: failed to read config", "err", err)
		return
	}
	c.cfg = sanitizeExportLimitConfig(cfg)
}

func (c *exportLimitController) saveLocked() error {
	if c.filePath == "" {
		return nil
	}
	b, err := json.MarshalIndent(c.cfg, "", "  ")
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
	if err := c.saveLocked(); err != nil {
		c.mu.Unlock()
		return ExportLimitStatus{}, err
	}
	if !next.Enabled {
		c.status.State = "disabled"
		c.status.LastError = ""
		c.hasCommanded = false
	}
	c.mu.Unlock()

	// When regulation is disabled, release all inverters back to 100%.
	if wasEnabled && !next.Enabled {
		c.releaseToFullPower(ctx)
	}

	// Wake up the control loop immediately when enabled.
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

func (c *exportLimitController) onlineInverters() ([]snapshot.InverterDTO, int) {
	fleet := c.srv.cfg.Snap.Fleet(time.Now())
	var online []snapshot.InverterDTO
	totalNameplate := 0
	for _, inv := range fleet.Inverters {
		if inv.Online && inv.NameplateW > 0 && len(inv.Panels) > 0 {
			online = append(online, inv)
			totalNameplate += int(inv.NameplateW)
		}
	}
	return online, totalNameplate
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

	online, totalNameplate := c.onlineInverters()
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

	c.mu.Lock()
	cfg := c.cfg
	lastCmd := c.lastCommandedW
	hasCmd := c.hasCommanded
	c.mu.Unlock()

	if !hasCmd {
		lastCmd = totalNameplate
	}

	// grid_w > 0 = grid import, grid_w < 0 = grid export.
	// export_w > 0 means power is exported to the grid.
	exportW := -ct.Grid.TotalPowerW
	excessExportW := exportW - float64(cfg.MaxExportW)

	// Current PV power (PV CT preferred, otherwise fleet sum).
	currentPVW := ct.PV.TotalPowerW
	if currentPVW < 0 {
		currentPVW = 0
	}

	newTargetW := lastCmd
	action := "maintien"

	if excessExportW > float64(cfg.HysteresisW) {
		// Exporting above limit: reduce target cap based on actual PV production.
		newTargetW = int(math.Round(currentPVW - excessExportW))
		action = fmt.Sprintf("curtail (-%d W)", int(math.Round(excessExportW)))
	} else if excessExportW < -float64(cfg.HysteresisW) && lastCmd < totalNameplate {
		// Headroom available (importing or exporting below limit): ramp cap back up gradually.
		marginW := -excessExportW
		newTargetW = int(math.Round(float64(lastCmd) + marginW))
		action = fmt.Sprintf("augmentation (+%d W)", int(math.Round(marginW)))
	}

	// Clamp between a minimum floor (e.g. 50 W) and total nameplate capacity.
	minFloorW := 50
	if newTargetW < minFloorW {
		newTargetW = minFloorW
	}
	if newTargetW > totalNameplate {
		newTargetW = totalNameplate
	}

	// Only send over ZigBee if the delta exceeds hysteresis (or on first command).
	diff := int(math.Abs(float64(newTargetW - lastCmd)))
	needSend := (!hasCmd && newTargetW < totalNameplate) || (hasCmd && diff >= cfg.HysteresisW) || (hasCmd && newTargetW == totalNameplate && lastCmd != totalNameplate)

	var sendErr error
	state := "holding"
	if needSend {
		state = "regulating"
		sendErr = c.applyArrayCap(ctx, online, totalNameplate, newTargetW)
	}

	c.mu.Lock()
	c.status.GridW = math.Round(ct.Grid.TotalPowerW*10) / 10
	c.status.PVW = math.Round(ct.PV.TotalPowerW*10) / 10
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
			c.status.LastAction = fmt.Sprintf("%s → %d W", action, newTargetW)
		} else {
			c.status.TargetArrayW = lastCmd
		}
	}
	c.mu.Unlock()
}

func (c *exportLimitController) releaseToFullPower(ctx context.Context) {
	online, totalNameplate := c.onlineInverters()
	if len(online) == 0 || totalNameplate == 0 {
		return
	}
	if err := c.applyArrayCap(ctx, online, totalNameplate, totalNameplate); err != nil {
		slog.Warn("export-limit: failed to release 100% cap", "err", err)
		return
	}
	c.mu.Lock()
	c.status.TargetArrayW = totalNameplate
	c.status.TotalNameplateW = totalNameplate
	c.status.LastAction = fmt.Sprintf("released 100%% (%d W)", totalNameplate)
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
