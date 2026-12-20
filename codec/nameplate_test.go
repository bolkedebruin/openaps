package codec

import "testing"

func TestRatedModel(t *testing.T) {
	for _, tc := range []struct {
		uid       string
		code      uint8
		wantModel uint8
		wantW     uint32
	}{
		// A DS3-family code: the serial prefix decides.
		{"702000123456", ModelDS3, ModelDS3, 640},
		{"703000123456", ModelDS3, ModelDS3L, 730},
		{"704000123456", ModelDS3, ModelDS3, 880},
		{"705000123456", ModelDS3, ModelDS3H, 960},
		{"707000123456", ModelDS3, ModelDS3, 800},
		{"703000123456", ModelDS3H, ModelDS3L, 730},
		// Other prefixes fall back to the model code.
		{"706000123456", ModelDS3, ModelDS3, 880},
		{"706000123456", ModelDS3H, ModelDS3H, 960},
		{"70", ModelDS3, ModelDS3, 880},
		{"", ModelDS3L, ModelDS3L, 730},
		// Other models keep their code, whatever the serial.
		{"703000123456", ModelQS2, ModelQS2, 2200},
		{"801000123456", ModelQS1A, ModelQS1A, 1500},
		{"703000123456", 0, 0, 0},
	} {
		model, w := RatedModel(tc.uid, tc.code)
		if model != tc.wantModel || w != tc.wantW {
			t.Errorf("RatedModel(%q, %#02x) = (%#02x, %d), want (%#02x, %d)",
				tc.uid, tc.code, model, w, tc.wantModel, tc.wantW)
		}
	}
}
