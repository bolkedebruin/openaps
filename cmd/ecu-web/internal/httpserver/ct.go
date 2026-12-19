package httpserver

import (
	"encoding/json"
	"net/http"
)

func (s *Server) handleCT(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")

	if s.cfg.CTSnapshot == nil {
		w.WriteHeader(http.StatusServiceUnavailable)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"status": "error",
			"error":  "ct meter not configured",
		})
		return
	}

	snap := s.cfg.CTSnapshot()
	_ = json.NewEncoder(w).Encode(snap)
}
