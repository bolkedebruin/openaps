package httpserver

import (
	"encoding/json"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
)

type logSourceDef struct {
	ID   string
	Name string
	Path string
}

var defaultLogSources = []logSourceDef{
	{ID: "inv-driver", Name: "inv-driver", Path: "/var/log/inv-driver.log"},
	{ID: "ecu-zb", Name: "ecu-zb (ZigBee)", Path: "/var/log/ecu-zb.log"},
	{ID: "ecu-sunspec", Name: "ecu-sunspec (Modbus)", Path: "/var/log/ecu-sunspec.log"},
	{ID: "ecu-web", Name: "ecu-web (Interface)", Path: "/var/log/ecu-web.log"},
	{ID: "tls-proxy", Name: "tls-proxy", Path: "/var/log/openaps-tls-proxy.log"},
}

type logEntryDTO struct {
	Service  string `json:"service"`
	Time     string `json:"time"`
	Level    string `json:"level"`
	Message  string `json:"message"`
	Raw      string `json:"raw"`
	IsIssue  bool   `json:"is_issue"`
}

type logIssueSummaryDTO struct {
	Key         string `json:"key"`
	Service     string `json:"service"`
	Severity    string `json:"severity"`
	Title       string `json:"title"`
	Explanation string `json:"explanation"`
	Count       int    `json:"count"`
	LastSeen    string `json:"last_seen"`
	Sample      string `json:"sample"`
}

type systemLogsRespDTO struct {
	Enabled bool                 `json:"enabled"`
	Issues  []logIssueSummaryDTO `json:"issues"`
	Entries []logEntryDTO        `json:"entries"`
}

type systemLogsStore struct {
	cfgPath string
	mu      sync.RWMutex
	enabled bool
}

func newSystemLogsStore(srv *Server) *systemLogsStore {
	p := ""
	if srv.cfg.StateDir != "" {
		p = filepath.Join(srv.cfg.StateDir, "logs-config.json")
	}
	st := &systemLogsStore{cfgPath: p}
	if p != "" {
		if b, err := os.ReadFile(p); err == nil {
			var f struct {
				Enabled bool `json:"enabled"`
			}
			if json.Unmarshal(b, &f) == nil {
				st.enabled = f.Enabled
			}
		}
	}
	return st
}

func (st *systemLogsStore) isEnabled() bool {
	st.mu.RLock()
	defer st.mu.RUnlock()
	return st.enabled
}

func (st *systemLogsStore) setEnabled(v bool) error {
	st.mu.Lock()
	st.enabled = v
	st.mu.Unlock()
	if st.cfgPath == "" {
		return nil
	}
	return writeAtomicJSON(st.cfgPath, map[string]bool{"enabled": v})
}

func readTailLines(path string, maxBytes int64) []string {
	f, err := os.Open(path)
	if err != nil {
		return nil
	}
	defer f.Close()

	info, err := f.Stat()
	if err != nil || info.Size() == 0 {
		return nil
	}
	offset := int64(0)
	if info.Size() > maxBytes {
		offset = info.Size() - maxBytes
		_, _ = f.Seek(offset, io.SeekStart)
	}
	data, err := io.ReadAll(f)
	if err != nil {
		return nil
	}
	txt := string(data)
	if offset > 0 {
		if idx := strings.IndexByte(txt, '\n'); idx >= 0 {
			txt = txt[idx+1:]
		}
	}
	rawLines := strings.Split(txt, "\n")
	out := make([]string, 0, len(rawLines))
	for _, l := range rawLines {
		l = strings.TrimSpace(l)
		if l != "" {
			out = append(out, l)
		}
	}
	return out
}

func extractKV(line, key string) string {
	needle := key + "="
	idx := strings.Index(line, needle)
	if idx < 0 {
		return ""
	}
	rest := line[idx+len(needle):]
	if len(rest) == 0 {
		return ""
	}
	if rest[0] == '"' {
		var sb strings.Builder
		escaped := false
		for i := 1; i < len(rest); i++ {
			c := rest[i]
			if escaped {
				sb.WriteByte(c)
				escaped = false
				continue
			}
			if c == '\\' {
				escaped = true
				continue
			}
			if c == '"' {
				break
			}
			sb.WriteByte(c)
		}
		return sb.String()
	}
	if sp := strings.IndexByte(rest, ' '); sp >= 0 {
		return rest[:sp]
	}
	return rest
}

func classifyIssue(service, level, msg, raw string) (bool, string, string, string) {
	low := strings.ToLower(msg + " " + raw)
	switch {
	case strings.Contains(low, "illegaldataaddress"):
		return true, "sunspec_illegal_addr",
			"Lecture Modbus hors plage (IllegalDataAddress)",
			"Un équipement réseau interroge un registre SunSpec inexistant sur le port 502. Bénin si les capteurs utiles remontent bien."
	case strings.Contains(low, "tls handshake error"):
		return true, "web_tls_handshake",
			"Certificat TLS auto-signé refusé par un client",
			"Un navigateur ou script tente d'accéder en HTTPS sans accepter le certificat local de l'ECU-C."
	case strings.Contains(low, "panic") || strings.Contains(low, "fatal") || strings.Contains(low, "exited"):
		return true, service + "_crash",
			"Arrêt ou redémarrage inattendu du service " + service,
			"Le processus s'est interrompu puis a été relancé. Vérifiez l'alimentation et la mémoire libre."
	case strings.Contains(low, "offline") || strings.Contains(low, "timeout") || strings.Contains(low, "no response"):
		return true, service + "_radio_timeout",
			"Délai de réponse radio / onduleur dépassé",
			"Un ou plusieurs DS3 n'ont pas répondu à temps (faible luminosité, canal ZigBee 16 encombré par le Wi-Fi, ou portée limite)."
	case strings.Contains(low, "disconnected") || strings.Contains(low, "connection refused") || strings.Contains(low, "broken pipe"):
		return true, service + "_ipc_disconnect",
			"Perte temporaire de liaison interne entre services",
			"Un module (ecu-web, ecu-zb ou ecu-sunspec) a perdu la connexion avec inv-driver et tente une reconnexion."
	case strings.Contains(low, "loadoverlaysfromdir"):
		return false, "", "", ""
	case level == "error":
		return true, service + "_error",
			"Erreur signalée par " + service,
			msg
	case level == "warn":
		return true, service + "_warn",
			"Avertissement signalé par " + service,
			msg
	default:
		return false, "", "", ""
	}
}

func parseLogLine(service, raw string) logEntryDTO {
	ts := extractKV(raw, "time")
	lvl := strings.ToLower(extractKV(raw, "level"))
	msg := extractKV(raw, "msg")
	if msg == "" {
		msg = raw
	}
	if lvl == "" {
		low := strings.ToLower(raw)
		switch {
		case strings.Contains(low, "error") || strings.Contains(low, "panic") || strings.Contains(low, "fatal"):
			lvl = "error"
		case strings.Contains(low, "warn"):
			lvl = "warn"
		default:
			lvl = "info"
		}
	}
	isIssue, _, _, _ := classifyIssue(service, lvl, msg, raw)
	return logEntryDTO{
		Service: service,
		Time:    ts,
		Level:   lvl,
		Message: msg,
		Raw:     raw,
		IsIssue: isIssue,
	}
}

func (s *Server) handleGetSystemLogs(w http.ResponseWriter, r *http.Request) {
	if s.logsStore == nil || !s.logsStore.isEnabled() {
		writeJSON(w, http.StatusOK, systemLogsRespDTO{
			Enabled: false,
			Issues:  []logIssueSummaryDTO{},
			Entries: []logEntryDTO{},
		})
		return
	}

	filterSvc := r.URL.Query().Get("service")
	onlyIssues := r.URL.Query().Get("only_issues") == "1"

	allEntries := make([]logEntryDTO, 0, 300)
	issueMap := make(map[string]*logIssueSummaryDTO)

	for _, src := range defaultLogSources {
		lines := readTailLines(src.Path, 32*1024)
		for _, line := range lines {
			entry := parseLogLine(src.ID, line)
			if isIssue, key, title, expl := classifyIssue(src.ID, entry.Level, entry.Message, entry.Raw); isIssue {
				entry.IsIssue = true
				sum, ok := issueMap[key]
				if !ok {
					sev := "warn"
					if entry.Level == "error" {
						sev = "error"
					}
					sum = &logIssueSummaryDTO{
						Key:         key,
						Service:     src.ID,
						Severity:    sev,
						Title:       title,
						Explanation: expl,
					}
					issueMap[key] = sum
				}
				sum.Count++
				if entry.Time != "" {
					sum.LastSeen = entry.Time
				}
				sum.Sample = entry.Raw
			}

			if filterSvc != "" && filterSvc != "all" && entry.Service != filterSvc {
				continue
			}
			if onlyIssues && !entry.IsIssue {
				continue
			}
			allEntries = append(allEntries, entry)
		}
	}

	sort.SliceStable(allEntries, func(i, j int) bool {
		if allEntries[i].Time != "" && allEntries[j].Time != "" && allEntries[i].Time != allEntries[j].Time {
			return allEntries[i].Time > allEntries[j].Time
		}
		return i > j
	})
	if len(allEntries) > 250 {
		allEntries = allEntries[:250]
	}

	issues := make([]logIssueSummaryDTO, 0, len(issueMap))
	for _, it := range issueMap {
		issues = append(issues, *it)
	}
	sort.Slice(issues, func(i, j int) bool {
		if issues[i].Severity != issues[j].Severity {
			return issues[i].Severity == "error"
		}
		return issues[i].Count > issues[j].Count
	})

	writeJSON(w, http.StatusOK, systemLogsRespDTO{
		Enabled: true,
		Issues:  issues,
		Entries: allEntries,
	})
}

func (s *Server) handlePostSystemLogs(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Enabled bool `json:"enabled"`
	}
	if !decodeJSON(w, r, &req) {
		return
	}
	if s.logsStore != nil {
		if err := s.logsStore.setEnabled(req.Enabled); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
	}
	s.handleGetSystemLogs(w, r)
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
