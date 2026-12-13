package httpserver

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"log/slog"
	"math"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"

	_ "modernc.org/sqlite"
)

type invTelemetryPoint struct {
	T      int64    `json:"t"`
	ACW    float64  `json:"ac_w"`
	GridV  float64  `json:"grid_v"`
	BusV   float64  `json:"bus_v"`
	FreqHz float64  `json:"freq_hz"`
	TempC  *float64 `json:"temp_c,omitempty"`
	RSSI   uint32   `json:"rssi"`
	LQI    uint32   `json:"lqi"`
	P1W    float64  `json:"p1_w"`
	P1V    float64  `json:"p1_v"`
	P1A    float64  `json:"p1_a"`
	P2W    float64  `json:"p2_w"`
	P2V    float64  `json:"p2_v"`
	P2A    float64  `json:"p2_a"`
}

type invHistoryFile struct {
	Series map[string][]invTelemetryPoint `json:"series"`
}

type invAnchorsFile struct {
	Anchors map[string]map[string]map[string]float64 `json:"anchors"`
}

type inverterHistoryStore struct {
	srv         *Server
	histPath    string
	anchorsPath string

	mu      sync.RWMutex
	series  map[string][]invTelemetryPoint
	anchors map[string]map[string]map[string]float64
}

func newInverterHistoryStore(srv *Server) *inverterHistoryStore {
	histPath := ""
	anchorsPath := ""
	if srv.cfg.StateDir != "" {
		histPath = filepath.Join(srv.cfg.StateDir, "inverter-history.json")
		anchorsPath = filepath.Join(srv.cfg.StateDir, "inverter-anchors.json")
	}
	st := &inverterHistoryStore{
		srv:         srv,
		histPath:    histPath,
		anchorsPath: anchorsPath,
		series:      make(map[string][]invTelemetryPoint),
		anchors:     make(map[string]map[string]map[string]float64),
	}
	st.load()
	return st
}

func (st *inverterHistoryStore) load() {
	if st.histPath != "" {
		if b, err := os.ReadFile(st.histPath); err == nil {
			var f invHistoryFile
			if json.Unmarshal(b, &f) == nil && f.Series != nil {
				st.series = f.Series
			}
		}
	}
	if st.anchorsPath != "" {
		if b, err := os.ReadFile(st.anchorsPath); err == nil {
			var f invAnchorsFile
			if json.Unmarshal(b, &f) == nil && f.Anchors != nil {
				st.anchors = f.Anchors
			}
		}
	}
}

func writeAtomicJSON(path string, v any) error {
	if path == "" {
		return nil
	}
	b, err := json.Marshal(v)
	if err != nil {
		return err
	}
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, b, 0600); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

func (st *inverterHistoryStore) save() {
	st.mu.RLock()
	hCopy := invHistoryFile{Series: st.series}
	aCopy := invAnchorsFile{Anchors: st.anchors}
	st.mu.RUnlock()

	if err := writeAtomicJSON(st.histPath, hCopy); err != nil {
		slog.Warn("inverter-history: échec sauvegarde historique", "err", err)
	}
	if err := writeAtomicJSON(st.anchorsPath, aCopy); err != nil {
		slog.Warn("inverter-history: échec sauvegarde ancres", "err", err)
	}
}

func extractPanelMetrics(raw any) (v, a, w float64) {
	m, ok := raw.(map[string]any)
	if !ok {
		return 0, 0, 0
	}
	pick := func(keys ...string) float64 {
		for _, k := range keys {
			if val, ok := m[k].(float64); ok {
				return val
			}
		}
		return 0
	}
	v = pick("dc_v", "voltage_v", "v", "volt", "voltage")
	a = pick("dc_i", "current_a", "i", "amp", "current")
	w = pick("w", "power_w", "dc_w", "power")
	return math.Round(v*10) / 10, math.Round(a*100) / 100, math.Round(w*10) / 10
}

func (st *inverterHistoryStore) sampleTelemetry(now time.Time) {
	if st.srv.cfg.Snap == nil {
		return
	}
	fleet := st.srv.cfg.Snap.Fleet(now)
	// Conservation sur 7 jours (168h) pour les courbes détaillées en période libre
	cutoff := now.Add(-168 * time.Hour).UnixMilli()
	ts := now.UnixMilli()

	st.mu.Lock()
	defer st.mu.Unlock()

	for _, inv := range fleet.Inverters {
		if !inv.Online {
			continue
		}
		pt := invTelemetryPoint{
			T:      ts,
			ACW:    math.Round(inv.ActivePowerW*10) / 10,
			GridV:  math.Round(inv.GridV*10) / 10,
			BusV:   math.Round(inv.BusV*10) / 10,
			FreqHz: math.Round(inv.FreqHz*100) / 100,
			TempC:  inv.TemperatureC,
			RSSI:   inv.RSSI,
			LQI:    inv.LQI,
		}
		if len(inv.Panels) > 0 {
			if b, err := json.Marshal(inv.Panels); err == nil {
				var rawPanels []any
				if json.Unmarshal(b, &rawPanels) == nil {
					if len(rawPanels) >= 1 {
						pt.P1V, pt.P1A, pt.P1W = extractPanelMetrics(rawPanels[0])
					}
					if len(rawPanels) >= 2 {
						pt.P2V, pt.P2A, pt.P2W = extractPanelMetrics(rawPanels[1])
					}
				}
			}
		}
		pts := append(st.series[inv.UID], pt)
		firstValid := 0
		for firstValid < len(pts) && pts[firstValid].T < cutoff {
			firstValid++
		}
		if firstValid > 0 {
			pts = append([]invTelemetryPoint(nil), pts[firstValid:]...)
		}
		st.series[inv.UID] = pts
	}
}

func (st *inverterHistoryStore) sampleAnchors(now time.Time) {
	dbPath := os.Getenv("OPENAPS_STATE_DB")
	if dbPath == "" {
		dbPath = defaultInvDriverDBPath
	}
	dsn := fmt.Sprintf("file:%s?mode=ro&_pragma=busy_timeout(2000)", dbPath)
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		return
	}
	defer db.Close()

	rows, err := db.Query(`SELECT inverter_uid, COALESCE(SUM(cumulative_wh), 0) FROM energy_lifetime GROUP BY inverter_uid`)
	if err != nil {
		return
	}
	defer rows.Close()

	dayKey := now.Format("2006-01-02")
	monthKey := now.Format("2006-01")
	yearKey := now.Format("2006")

	st.mu.Lock()
	defer st.mu.Unlock()

	for rows.Next() {
		var uid string
		var wh float64
		if err := rows.Scan(&uid, &wh); err != nil {
			continue
		}
		if math.IsNaN(wh) || math.IsInf(wh, 0) || wh < 0 {
			continue
		}
		wh = math.Round(wh*10) / 10
		if st.anchors[uid] == nil {
			st.anchors[uid] = map[string]map[string]float64{
				"day":   {},
				"month": {},
				"year":  {},
			}
		}
		for period, key := range map[string]string{"day": dayKey, "month": monthKey, "year": yearKey} {
			if st.anchors[uid][period] == nil {
				st.anchors[uid][period] = map[string]float64{}
			}
			if _, exists := st.anchors[uid][period][key]; !exists {
				st.anchors[uid][period][key] = wh
			}
		}
	}
}

func (st *inverterHistoryStore) run(ctx context.Context) {
	now := time.Now()
	st.sampleAnchors(now)
	st.sampleTelemetry(now)
	st.save()

	t := time.NewTicker(time.Minute)
	defer t.Stop()
	sinceSave := 0

	for {
		select {
		case <-ctx.Done():
			st.save()
			return
		case now := <-t.C:
			st.sampleTelemetry(now)
			st.sampleAnchors(now)
			if sinceSave++; sinceSave >= 5 {
				sinceSave = 0
				st.save()
			}
		}
	}
}

func (st *inverterHistoryStore) getAnchors(uid, period string) []anchorRow {
	st.mu.RLock()
	defer st.mu.RUnlock()
	byPeriod := st.anchors[uid]
	if byPeriod == nil {
		return nil
	}
	m := byPeriod[period]
	if len(m) == 0 {
		return nil
	}
	out := make([]anchorRow, 0, len(m))
	for k, wh := range m {
		out = append(out, anchorRow{key: k, wh: wh})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].key < out[j].key })
	return out
}

func (st *inverterHistoryStore) getSeriesRange(uid string, fromMs, toMs int64) []invTelemetryPoint {
	st.mu.RLock()
	defer st.mu.RUnlock()
	pts := st.series[uid]
	out := make([]invTelemetryPoint, 0, len(pts))
	for _, p := range pts {
		if (fromMs <= 0 || p.T >= fromMs) && (toMs <= 0 || p.T <= toMs) {
			out = append(out, p)
		}
	}
	return out
}

func (s *Server) handleInverterHistory(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	rawUIDs := q.Get("uids")
	if rawUIDs == "" {
		rawUIDs = q.Get("uid")
	}
	var uids []string
	for _, part := range strings.Split(rawUIDs, ",") {
		u := strings.TrimSpace(part)
		if u != "" {
			uids = append(uids, u)
		}
	}
	if len(uids) == 0 {
		s.invHist.mu.RLock()
		for u := range s.invHist.series {
			uids = append(uids, u)
		}
		s.invHist.mu.RUnlock()
		sort.Strings(uids)
	}

	fromStr := q.Get("from")
	toStr := q.Get("to")
	var fromMs, toMs int64
	if fromStr != "" {
		if t, err := time.ParseInLocation("2006-01-02", fromStr, time.Local); err == nil {
			fromMs = t.UnixMilli()
		}
	}
	if toStr != "" {
		if t, err := time.ParseInLocation("2006-01-02", toStr, time.Local); err == nil {
			toMs = t.Add(24*time.Hour - time.Millisecond).UnixMilli()
		}
	}
	if fromMs == 0 && toMs == 0 {
		fromMs = time.Now().Add(-24 * time.Hour).UnixMilli()
	}

	seriesMap := make(map[string][]invTelemetryPoint, len(uids))
	for _, u := range uids {
		seriesMap[u] = s.invHist.getSeriesRange(u, fromMs, toMs)
	}

	var singlePts []invTelemetryPoint
	singleUID := ""
	if len(uids) == 1 {
		singleUID = uids[0]
		singlePts = seriesMap[singleUID]
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"uid":    singleUID,
		"points": singlePts,
		"series": seriesMap,
	})
}
