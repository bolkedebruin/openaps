package httpserver

import (
	"database/sql"
	"fmt"
	"math"
	"net/http"
	"os"
	"sort"
	"strings"
	"time"

	_ "modernc.org/sqlite"
)

const defaultInvDriverDBPath = "/var/lib/inv-driver/state.db"

type energyBarDTO struct {
	Key   string  `json:"key"`
	Label string  `json:"label"`
	Wh    float64 `json:"wh"`
}

type channelEnergyDTO struct {
	Channel int     `json:"channel"`
	Wh      float64 `json:"wh"`
}

type inverterEnergyDTO struct {
	UID      string             `json:"uid"`
	Model    string             `json:"model"`
	TotalWh  float64            `json:"total_wh"`
	Channels []channelEnergyDTO `json:"channels"`
}

type energyHistoryRespDTO struct {
	Mode            string                    `json:"mode"`
	UID             string                    `json:"uid,omitempty"`
	UIDs            []string                  `json:"uids,omitempty"`
	TotalWh         float64                   `json:"total_wh"`
	Bars            []energyBarDTO            `json:"bars"`
	SeriesByUID     map[string][]energyBarDTO `json:"series_by_uid,omitempty"`
	Inverters       []inverterEnergyDTO       `json:"inverters"`
	AvailableMonths []string                  `json:"available_months"`
	AvailableYears  []string                  `json:"available_years"`
	Error           string                    `json:"error,omitempty"`
}

type anchorRow struct {
	key string
	wh  float64
}

func computePeriodDeltas(rows []anchorRow, currentLifetimeWh float64) []energyBarDTO {
	if len(rows) == 0 {
		return nil
	}
	sort.Slice(rows, func(i, j int) bool { return rows[i].key < rows[j].key })
	out := make([]energyBarDTO, 0, len(rows))
	for i := range rows {
		var nextWh float64
		if i+1 < len(rows) {
			nextWh = rows[i+1].wh
		} else {
			nextWh = currentLifetimeWh
		}
		delta := nextWh - rows[i].wh
		if delta < 0 || math.IsNaN(delta) || math.IsInf(delta, 0) {
			delta = 0
		}
		out = append(out, energyBarDTO{
			Key:   rows[i].key,
			Label: rows[i].key,
			Wh:    math.Round(delta*10) / 10,
		})
	}
	return out
}

func filterBarsForMode(mode, ym, yr, from, to string, dayAnchors, monthAnchors, yearAnchors []anchorRow, currentLifetimeWh float64) []energyBarDTO {
	bars := make([]energyBarDTO, 0)
	switch mode {
	case "month":
		for _, b := range computePeriodDeltas(dayAnchors, currentLifetimeWh) {
			if strings.HasPrefix(b.Key, ym+"-") {
				if len(b.Key) >= 10 {
					b.Label = b.Key[8:10]
				}
				bars = append(bars, b)
			}
		}
	case "year":
		for _, b := range computePeriodDeltas(monthAnchors, currentLifetimeWh) {
			if strings.HasPrefix(b.Key, yr+"-") {
				if len(b.Key) >= 7 {
					b.Label = b.Key[5:7]
				}
				bars = append(bars, b)
			}
		}
	case "all":
		bars = computePeriodDeltas(yearAnchors, currentLifetimeWh)
		if bars == nil {
			bars = []energyBarDTO{}
		}
	case "custom":
		for _, b := range computePeriodDeltas(dayAnchors, currentLifetimeWh) {
			if (from == "" || b.Key >= from) && (to == "" || b.Key <= to) {
				if len(b.Key) >= 10 {
					b.Label = b.Key[5:10]
				}
				bars = append(bars, b)
			}
		}
	}
	return bars
}

func loadInverterEnergies(db *sql.DB) []inverterEnergyDTO {
	rows, err := db.Query(`
		SELECT e.inverter_uid, COALESCE(i.model, ''), e.channel_idx, e.cumulative_wh
		FROM energy_lifetime e
		LEFT JOIN inverters i ON i.uid = e.inverter_uid
		ORDER BY e.inverter_uid ASC, e.channel_idx ASC
	`)
	if err != nil {
		return []inverterEnergyDTO{}
	}
	defer rows.Close()

	byUID := make(map[string]*inverterEnergyDTO)
	order := make([]string, 0)
	for rows.Next() {
		var uid, model string
		var ch int
		var wh float64
		if err := rows.Scan(&uid, &model, &ch, &wh); err != nil {
			continue
		}
		if math.IsNaN(wh) || math.IsInf(wh, 0) || wh < 0 {
			wh = 0
		}
		wh = math.Round(wh*10) / 10
		inv, ok := byUID[uid]
		if !ok {
			inv = &inverterEnergyDTO{UID: uid, Model: model}
			byUID[uid] = inv
			order = append(order, uid)
		}
		inv.Channels = append(inv.Channels, channelEnergyDTO{Channel: ch + 1, Wh: wh})
		inv.TotalWh = math.Round((inv.TotalWh+wh)*10) / 10
	}

	out := make([]inverterEnergyDTO, 0, len(order))
	for _, uid := range order {
		out = append(out, *byUID[uid])
	}
	return out
}

func (s *Server) handleEnergyHistory(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	mode := q.Get("mode")
	if mode == "" {
		mode = "month"
	}
	rawUIDs := q.Get("uids")
	if rawUIDs == "" {
		rawUIDs = q.Get("uid")
	}
	var selectedUIDs []string
	for _, part := range strings.Split(rawUIDs, ",") {
		u := strings.TrimSpace(part)
		if u != "" {
			selectedUIDs = append(selectedUIDs, u)
		}
	}

	ym := q.Get("ym")
	if ym == "" {
		ym = time.Now().Format("2006-01")
	}
	yr := q.Get("year")
	if yr == "" {
		yr = time.Now().Format("2006")
	}
	from := q.Get("from")
	to := q.Get("to")

	dbPath := os.Getenv("OPENAPS_STATE_DB")
	if dbPath == "" {
		dbPath = defaultInvDriverDBPath
	}

	dsn := fmt.Sprintf("file:%s?mode=ro&_pragma=busy_timeout(2000)", dbPath)
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		writeJSON(w, http.StatusOK, energyHistoryRespDTO{
			Mode:      mode,
			UIDs:      selectedUIDs,
			Bars:      []energyBarDTO{},
			Inverters: []inverterEnergyDTO{},
			Error:     fmt.Sprintf("ouverture state.db impossible : %v", err),
		})
		return
	}
	defer db.Close()

	inverters := loadInverterEnergies(db)
	lifetimeByUID := make(map[string]float64, len(inverters))
	for _, inv := range inverters {
		lifetimeByUID[inv.UID] = inv.TotalWh
	}

	monthSet := map[string]bool{time.Now().Format("2006-01"): true}
	yearSet := map[string]bool{time.Now().Format("2006"): true}

	recordKeys := func(dA, mA, yA []anchorRow) {
		for _, a := range dA {
			if len(a.key) >= 7 {
				monthSet[a.key[:7]] = true
			}
			if len(a.key) >= 4 {
				yearSet[a.key[:4]] = true
			}
		}
		for _, a := range mA {
			monthSet[a.key] = true
			if len(a.key) >= 4 {
				yearSet[a.key[:4]] = true
			}
		}
		for _, a := range yA {
			yearSet[a.key] = true
		}
	}

	seriesByUID := make(map[string][]energyBarDTO)
	if s.invHist != nil {
		for _, inv := range inverters {
			dA := s.invHist.getAnchors(inv.UID, "day")
			mA := s.invHist.getAnchors(inv.UID, "month")
			yA := s.invHist.getAnchors(inv.UID, "year")
			recordKeys(dA, mA, yA)
			seriesByUID[inv.UID] = filterBarsForMode(mode, ym, yr, from, to, dA, mA, yA, lifetimeByUID[inv.UID])
		}
	}

	var bars []energyBarDTO
	if len(selectedUIDs) > 0 {
		aggMap := make(map[string]*energyBarDTO)
		var keys []string
		for _, u := range selectedUIDs {
			for _, b := range seriesByUID[u] {
				cur, ok := aggMap[b.Key]
				if !ok {
					cur = &energyBarDTO{Key: b.Key, Label: b.Label}
					aggMap[b.Key] = cur
					keys = append(keys, b.Key)
				}
				cur.Wh = math.Round((cur.Wh+b.Wh)*10) / 10
			}
		}
		sort.Strings(keys)
		bars = make([]energyBarDTO, 0, len(keys))
		for _, k := range keys {
			bars = append(bars, *aggMap[k])
		}
	} else {
		var currentLifetimeWh float64
		if err := db.QueryRow(`SELECT COALESCE(SUM(cumulative_wh), 0) FROM energy_lifetime`).Scan(&currentLifetimeWh); err != nil {
			if s.cfg.Snap != nil {
				currentLifetimeWh = float64(s.cfg.Snap.Fleet(time.Now()).LifetimeWh)
			}
		}
		var dayAnchors, monthAnchors, yearAnchors []anchorRow
		rows, err := db.Query(`SELECT period, period_key, anchor_wh FROM energy_period_anchor ORDER BY period_key ASC`)
		if err != nil {
			writeJSON(w, http.StatusOK, energyHistoryRespDTO{
				Mode:      mode,
				Bars:      []energyBarDTO{},
				Inverters: inverters,
				Error:     fmt.Sprintf("lecture energy_period_anchor impossible : %v", err),
			})
			return
		}
		defer rows.Close()

		for rows.Next() {
			var period, key string
			var wh float64
			if err := rows.Scan(&period, &key, &wh); err != nil {
				continue
			}
			switch period {
			case "day":
				dayAnchors = append(dayAnchors, anchorRow{key: key, wh: wh})
			case "month":
				monthAnchors = append(monthAnchors, anchorRow{key: key, wh: wh})
			case "year":
				yearAnchors = append(yearAnchors, anchorRow{key: key, wh: wh})
			}
		}
		recordKeys(dayAnchors, monthAnchors, yearAnchors)
		bars = filterBarsForMode(mode, ym, yr, from, to, dayAnchors, monthAnchors, yearAnchors, currentLifetimeWh)
	}

	availMonths := make([]string, 0, len(monthSet))
	for m := range monthSet {
		availMonths = append(availMonths, m)
	}
	sort.Sort(sort.Reverse(sort.StringSlice(availMonths)))

	availYears := make([]string, 0, len(yearSet))
	for y := range yearSet {
		availYears = append(availYears, y)
	}
	sort.Sort(sort.Reverse(sort.StringSlice(availYears)))

	var totalWh float64
	for _, b := range bars {
		totalWh += b.Wh
	}

	singleUID := ""
	if len(selectedUIDs) == 1 {
		singleUID = selectedUIDs[0]
	}

	writeJSON(w, http.StatusOK, energyHistoryRespDTO{
		Mode:            mode,
		UID:             singleUID,
		UIDs:            selectedUIDs,
		TotalWh:         math.Round(totalWh*10) / 10,
		Bars:            bars,
		SeriesByUID:     seriesByUID,
		Inverters:       inverters,
		AvailableMonths: availMonths,
		AvailableYears:  availYears,
	})
}
