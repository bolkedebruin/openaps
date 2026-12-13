package codec

import (
	"encoding/hex"
	"errors"
	"testing"
)

// ds3LiveReply is a 0xBB telemetry reply captured from a DS3 on a live ECU.
const ds3LiveReply = "fcfc61f0cda5704000006835fbfb5cbbbb2000030043ffff000000000000000007610774009b005e035f13872a430069002bffff04a907fd00495c72002b062700ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3703fefe"

func ds3LiveEnv(t *testing.T, mutate func([]byte)) L1Envelope {
	t.Helper()
	raw, err := hex.DecodeString(ds3LiveReply)
	if err != nil {
		t.Fatal(err)
	}
	if mutate != nil {
		mutate(raw)
	}
	env, err := ParseL1(raw)
	if err != nil {
		t.Fatal(err)
	}
	return env
}

func TestDecodeDS3_LiveReplySumValid(t *testing.T) {
	if _, err := DecodeReplyForModel(ds3LiveEnv(t, nil), ModelDS3); err != nil {
		t.Fatalf("live DS3 reply rejected: %v", err)
	}
}

func TestDecodeDS3_CorruptBodyRejected(t *testing.T) {
	env := ds3LiveEnv(t, func(b []byte) { b[40] ^= 0x20 })
	if _, err := DecodeReplyForModel(env, ModelDS3); !errors.Is(err, ErrBadL2Sum) {
		t.Fatalf("err = %v, want ErrBadL2Sum", err)
	}
}

// An unpinned model's trailer is not checked, so its telemetry still decodes.
func TestDecodeDS3Class_UnpinnedModelNotChecked(t *testing.T) {
	env := ds3LiveEnv(t, func(b []byte) { b[40] ^= 0x20 })
	if _, err := DecodeReplyForModel(env, 0); err != nil {
		t.Fatalf("unknown model: %v", err)
	}
}

func TestBuildL2Frame_SumValid(t *testing.T) {
	f, err := ParseL2(BuildL2Frame(0xAA, []byte{0x27, 0x00, 0x00, 0x12, 0x34}))
	if err != nil {
		t.Fatal(err)
	}
	if !f.SumValid() {
		t.Fatal("BuildL2Frame output fails SumValid")
	}
}
