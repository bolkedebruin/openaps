package ingest

import (
	"github.com/bolkedebruin/openaps/wire"
	"google.golang.org/protobuf/proto"
)

// cacheCTSample stores a copy of the latest CTSample received from ecu-ct.
func (in *Ingestor) cacheCTSample(s *wire.CTSample) {
	if s == nil {
		return
	}
	cp := proto.Clone(s).(*wire.CTSample)
	in.ctMu.Lock()
	in.lastCT = cp
	in.ctMu.Unlock()
}

// CTSample returns a copy of the latest cached CTSample, or nil if none has
// been received yet.
func (in *Ingestor) CTSample() *wire.CTSample {
	in.ctMu.RLock()
	defer in.ctMu.RUnlock()
	if in.lastCT == nil {
		return nil
	}
	return proto.Clone(in.lastCT).(*wire.CTSample)
}
