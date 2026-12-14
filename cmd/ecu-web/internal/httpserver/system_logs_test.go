package httpserver

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestParseLogLine(t *testing.T) {
	raw := `time=2026-12-14T10:15:30Z level=WARN msg="inverter poll timeout" uid=703000123456`
	got := parseLogLine("inv-driver", raw)
	if got.Service != "inv-driver" {
		t.Fatalf("service = %q, want inv-driver", got.Service)
	}
	if got.Time != "2026-12-14T10:15:30Z" {
		t.Fatalf("time = %q, want 2026-12-14T10:15:30Z", got.Time)
	}
	if got.Level != "warn" {
		t.Fatalf("level = %q, want warn", got.Level)
	}
	if got.Message != "inverter poll timeout" {
		t.Fatalf("message = %q, want inverter poll timeout", got.Message)
	}
}

func TestParseLogLineFallbackLevel(t *testing.T) {
	got := parseLogLine("recoveryd", "2026/12/14 10:16:00 fatal: failed to bind socket")
	if got.Level != "error" {
		t.Fatalf("level = %q, want error", got.Level)
	}
	if got.Message != got.Raw {
		t.Fatalf("message = %q, want raw fallback", got.Message)
	}
}

func TestReadTailLinesTruncatesLargeFiles(t *testing.T) {
	dir := t.TempDir()
	p := filepath.Join(dir, "test.log")
	var sb strings.Builder
	for i := 0; i < 100; i++ {
		sb.WriteString("time=2026-12-14T10:00:00Z level=INFO msg=\"line padding entry\"\n")
	}
	sb.WriteString("time=2026-12-14T10:59:59Z level=ERROR msg=\"last line\"\n")
	if err := os.WriteFile(p, []byte(sb.String()), 0600); err != nil {
		t.Fatal(err)
	}

	lines := readTailLines(p, 256)
	if len(lines) == 0 {
		t.Fatal("expected non-empty tail lines")
	}
	last := lines[len(lines)-1]
	if !strings.Contains(last, "last line") {
		t.Fatalf("last line = %q, want to contain 'last line'", last)
	}
}

func TestCollectSystemLogsFilters(t *testing.T) {
	dir := t.TempDir()
	invLog := filepath.Join(dir, "inv-driver.log")
	recLog := filepath.Join(dir, "recoveryd.log")

	if err := os.WriteFile(invLog, []byte(strings.Join([]string{
		`time=2026-12-14T10:01:00Z level=INFO msg="started"`,
		`time=2026-12-14T10:02:00Z level=WARN msg="slow frame"`,
	}, "\n")), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(recLog, []byte(strings.Join([]string{
		`time=2026-12-14T10:03:00Z level=ERROR msg="invalid key"`,
	}, "\n")), 0600); err != nil {
		t.Fatal(err)
	}

	sources := []logSourceDef{
		{ID: "inv-driver", Name: "inv-driver", Path: invLog},
		{ID: "recoveryd", Name: "recoveryd", Path: recLog},
	}

	resp := collectSystemLogs(sources, "recoveryd", "error", 50)
	if len(resp.Services) != 2 {
		t.Fatalf("services len = %d, want 2", len(resp.Services))
	}
	if len(resp.Entries) != 1 {
		t.Fatalf("entries len = %d, want 1", len(resp.Entries))
	}
	if resp.Entries[0].Service != "recoveryd" || resp.Entries[0].Level != "error" {
		t.Fatalf("unexpected entry: %+v", resp.Entries[0])
	}
}
