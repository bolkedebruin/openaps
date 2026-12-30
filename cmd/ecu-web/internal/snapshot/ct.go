package snapshot

import "github.com/bolkedebruin/openaps/wire"

// CTPhaseView is a read-only JSON representation of one CT phase.
type CTPhaseView struct {
	VoltageV    float64 `json:"voltage_v"`
	CurrentA    float64 `json:"current_a"`
	PowerW      float64 `json:"power_w"`
	PowerFactor float64 `json:"power_factor"`
	FrequencyHz float64 `json:"frequency_hz"`
}

// CTChannelView is a read-only JSON representation of one CT channel (PV / GRID).
type CTChannelView struct {
	Channel uint32        `json:"channel"`
	Name    string        `json:"name"`
	Phases  []CTPhaseView `json:"phases,omitempty"`
	TotalW  float64       `json:"total_w"`
	TsMs    int64         `json:"ts_ms"`
}

// CTSampleView is a read-only JSON snapshot of the latest CTSample received
// from ecu-ct via inv-driver.
type CTSampleView struct {
	TsMs     int64           `json:"ts_ms"`
	Channels []CTChannelView `json:"channels,omitempty"`
	Error    string          `json:"error,omitempty"`
}

// ApplyCTSample stores the latest CT sample and notifies SSE subscribers.
func (s *Snapshot) ApplyCTSample(sample *wire.CTSample) {
	if sample == nil {
		return
	}
	view := &CTSampleView{
		TsMs:  sample.GetTsMs(),
		Error: sample.GetError(),
	}
	for _, ch := range sample.GetChannels() {
		cv := CTChannelView{
			Channel: ch.GetChannel(),
			Name:    ch.GetName(),
			TotalW:  ch.GetTotalW(),
			TsMs:    ch.GetTsMs(),
		}
		for _, p := range ch.GetPhases() {
			cv.Phases = append(cv.Phases, CTPhaseView{
				VoltageV:    p.GetVoltageV(),
				CurrentA:    p.GetCurrentA(),
				PowerW:      p.GetPowerW(),
				PowerFactor: p.GetPowerFactor(),
				FrequencyHz: p.GetFrequencyHz(),
			})
		}
		view.Channels = append(view.Channels, cv)
	}

	s.mu.Lock()
	s.ct = view
	s.mu.Unlock()
	s.notify()
}

// CTSample returns a copy of the latest cached CT sample, or nil if none has
// been received yet.
func (s *Snapshot) CTSample() *CTSampleView {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if s.ct == nil {
		return nil
	}
	cp := *s.ct
	if s.ct.Channels != nil {
		cp.Channels = make([]CTChannelView, len(s.ct.Channels))
		for i, ch := range s.ct.Channels {
			cp.Channels[i] = ch
			if ch.Phases != nil {
				cp.Channels[i].Phases = make([]CTPhaseView, len(ch.Phases))
				copy(cp.Channels[i].Phases, ch.Phases)
			}
		}
	}
	return &cp
}
