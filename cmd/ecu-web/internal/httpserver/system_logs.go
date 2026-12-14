package httpserver

import (
	"io"
	"net/http"
	"os"
	"sort"
	"strings"
)

type logSourceDef struct {
	ID   string
	Name string
	Path string
}

var defaultLogSources = []logSourceDef{
	{ID: "inv-driver", Name: "inv-driver", Path: "/var/log/inv-driver.log"},
	{ID: "ecu-zb", Name: "ecu-zb", Path: "/var/log/ecu-zb.log"},
	{ID: "ecu-sunspec", Name: "ecu-sunspec", Path: "/var/log/ecu-sunspec.log"},
	{ID: "ecu-web", Name: "ecu-web", Path: "/var/log/ecu-web.log"},
	{ID: "recoveryd", Name: "recoveryd", Path: "/var/log/recoveryd.log"},
	{ID: "tls-proxy", Name: "tls-proxy", Path: "/var/log/openaps-tls-proxy.log"},
}

type logEntryDTO struct {
	Service string `json:"service"`
	Time    string `json:"time"`
	Level   string `json:"level"`
	Message string `json:"message"`
	Raw     string `json:"raw"`
}

type systemLogsRespDTO struct {
	Services []string      `json:"services"`
	Entries  []logEntryDTO `json:"entries"`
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

func normalizeLogLevel(rawLevel, rawLine string) string {
	switch strings.ToLower(strings.TrimSpace(rawLevel)) {
	case "err", "error", "fatal", "panic":
		return "error"
	case "warn", "warning":
		return "warn"
	case "debug":
		return "debug"
	case "info":
		return "info"
	}
	low := strings.ToLower(rawLine)
	switch {
	case strings.Contains(low, "error") || strings.Contains(low, "panic") || strings.Contains(low, "fatal"):
		return "error"
	case strings.Contains(low, "warn"):
		return "warn"
	default:
		return "info"
	}
}

func parseLogLine(service, raw string) logEntryDTO {
	ts := extractKV(raw, "time")
	lvl := normalizeLogLevel(extractKV(raw, "level"), raw)
	msg := extractKV(raw, "msg")
	if msg == "" {
		msg = raw
	}
	return logEntryDTO{
		Service: service,
		Time:    ts,
		Level:   lvl,
		Message: msg,
		Raw:     raw,
	}
}

func collectSystemLogs(sources []logSourceDef, filterSvc, filterLevel string, maxEntries int) systemLogsRespDTO {
	services := make([]string, 0, len(sources))
	for _, src := range sources {
		services = append(services, src.ID)
	}

	entries := make([]logEntryDTO, 0, maxEntries)
	for _, src := range sources {
		if filterSvc != "" && filterSvc != "all" && src.ID != filterSvc {
			continue
		}
		for _, line := range readTailLines(src.Path, 32*1024) {
			entry := parseLogLine(src.ID, line)
			if filterLevel != "" && filterLevel != "all" && entry.Level != filterLevel {
				continue
			}
			entries = append(entries, entry)
		}
	}

	sort.SliceStable(entries, func(i, j int) bool {
		if entries[i].Time != "" && entries[j].Time != "" && entries[i].Time != entries[j].Time {
			return entries[i].Time > entries[j].Time
		}
		return i > j
	})
	if maxEntries > 0 && len(entries) > maxEntries {
		entries = entries[:maxEntries]
	}

	return systemLogsRespDTO{
		Services: services,
		Entries:  entries,
	}
}

func (s *Server) handleGetSystemLogs(w http.ResponseWriter, r *http.Request) {
	filterSvc := r.URL.Query().Get("service")
	filterLevel := strings.ToLower(strings.TrimSpace(r.URL.Query().Get("level")))
	resp := collectSystemLogs(defaultLogSources, filterSvc, filterLevel, 250)
	writeJSON(w, http.StatusOK, resp)
}
