package httpserver

import (
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"regexp"
	"strings"
	"time"
)

const (
	defaultInvDriverInitPath = "/etc/rcS.d/S48-inv-driver"
	defaultSunspecInitPath   = "/etc/rcS.d/S99-sunspec"
)

var (
	rePollInterval = regexp.MustCompile(`(-telemetry-poll-interval\s+)([0-9]+[smh])`)
	reOnlineMaxAge = regexp.MustCompile(`(--invdriver-online-max-age\s+)([0-9]+[smh])`)
)

type pollingConfigDTO struct {
	PollInterval  string   `json:"poll_interval"`
	OnlineMaxAge  string   `json:"online_max_age"`
	PollOptions   []string `json:"poll_options"`
	AgeOptions    []string `json:"age_options"`
	ScriptFound   bool     `json:"script_found"`
	Restarted     bool     `json:"restarted,omitempty"`
	Error         string   `json:"error,omitempty"`
}

var allowedPollIntervals = map[string]bool{
	"5s": true, "10s": true, "15s": true, "30s": true, "60s": true, "120s": true,
}

var allowedOnlineMaxAges = map[string]bool{
	"30s": true, "60s": true, "90s": true, "120s": true, "180s": true, "300s": true,
}

func invDriverInitPath() string {
	if p := os.Getenv("OPENAPS_INVDRIVER_INIT"); p != "" {
		return p
	}
	return defaultInvDriverInitPath
}

func sunspecInitPath() string {
	if p := os.Getenv("OPENAPS_SUNSPEC_INIT"); p != "" {
		return p
	}
	return defaultSunspecInitPath
}

func readPollingConfig() pollingConfigDTO {
	cfg := pollingConfigDTO{
		PollInterval: "15s",
		OnlineMaxAge: "60s",
		PollOptions:  []string{"5s", "10s", "15s", "30s", "60s", "120s"},
		AgeOptions:   []string{"30s", "60s", "90s", "120s", "180s", "300s"},
	}
	if b, err := os.ReadFile(invDriverInitPath()); err == nil {
		cfg.ScriptFound = true
		if m := rePollInterval.FindSubmatch(b); len(m) == 3 {
			cfg.PollInterval = string(m[2])
		}
	}
	if b, err := os.ReadFile(sunspecInitPath()); err == nil {
		if m := reOnlineMaxAge.FindSubmatch(b); len(m) == 3 {
			cfg.OnlineMaxAge = string(m[2])
		}
	}
	return cfg
}

func (s *Server) handleGetPolling(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, readPollingConfig())
}

func (s *Server) handlePostPolling(w http.ResponseWriter, r *http.Request) {
	var req struct {
		PollInterval string `json:"poll_interval"`
		OnlineMaxAge string `json:"online_max_age"`
	}
	if !decodeJSON(w, r, &req) {
		return
	}
	req.PollInterval = strings.TrimSpace(req.PollInterval)
	req.OnlineMaxAge = strings.TrimSpace(req.OnlineMaxAge)

	if !allowedPollIntervals[req.PollInterval] {
		http.Error(w, "intervalle de polling invalide", http.StatusBadRequest)
		return
	}
	if req.OnlineMaxAge != "" && !allowedOnlineMaxAges[req.OnlineMaxAge] {
		http.Error(w, "délai offline invalide", http.StatusBadRequest)
		return
	}

	cur := readPollingConfig()
	invPath := invDriverInitPath()
	bInv, err := os.ReadFile(invPath)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, pollingConfigDTO{
			Error: fmt.Sprintf("lecture %s impossible : %v", invPath, err),
		})
		return
	}
	if !rePollInterval.Match(bInv) {
		writeJSON(w, http.StatusInternalServerError, pollingConfigDTO{
			Error: "paramètre -telemetry-poll-interval introuvable dans S48-inv-driver",
		})
		return
	}

	updatedInv := rePollInterval.ReplaceAllString(string(bInv), "${1}"+req.PollInterval)
	if err := os.WriteFile(invPath, []byte(updatedInv), 0755); err != nil {
		writeJSON(w, http.StatusInternalServerError, pollingConfigDTO{
			Error: fmt.Sprintf("écriture %s impossible : %v", invPath, err),
		})
		return
	}

	restartSunspec := false
	sunPath := sunspecInitPath()
	if req.OnlineMaxAge != "" && req.OnlineMaxAge != cur.OnlineMaxAge {
		if bSun, err := os.ReadFile(sunPath); err == nil && reOnlineMaxAge.Match(bSun) {
			updatedSun := reOnlineMaxAge.ReplaceAllString(string(bSun), "${1}"+req.OnlineMaxAge)
			if os.WriteFile(sunPath, []byte(updatedSun), 0755) == nil {
				restartSunspec = true
			}
		}
	}

	restartInv := req.PollInterval != cur.PollInterval
	if restartInv || restartSunspec {
		go func(doInv, doSun bool, pInv, pSun string) {
			time.Sleep(350 * time.Millisecond)
			if doInv {
				_ = exec.Command("/bin/sh", "-c", pInv+" restart >/dev/null 2>&1").Run()
			}
			if doSun {
				_ = exec.Command("/bin/sh", "-c", pSun+" restart >/dev/null 2>&1").Run()
			}
		}(restartInv, restartSunspec, invPath, sunPath)
	}

	resp := readPollingConfig()
	resp.Restarted = restartInv || restartSunspec
	writeJSON(w, http.StatusOK, resp)
}
