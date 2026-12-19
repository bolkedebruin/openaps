package httpserver

import (
	"encoding/json"
	"net/http"
)

func (s *Server) handleCT(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	ct := s.cfg.Snap.CTSample()
	if ct == nil {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"available":false}`))
		return
	}
	_ = json.NewEncoder(w).Encode(struct {
		Available bool   `json:"available"`
		TsMs      int64  `json:"ts_ms"`
		Channels  any    `json:"channels,omitempty"`
		Error     string `json:"error,omitempty"`
	}{
		Available: true,
		TsMs:      ct.TsMs,
		Channels:  ct.Channels,
		Error:     ct.Error,
	})
}
