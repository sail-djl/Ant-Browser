package backend

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

func readProfilePreferences(t *testing.T, root string) map[string]interface{} {
	t.Helper()
	data, err := os.ReadFile(filepath.Join(root, "Default", "Preferences"))
	if err != nil {
		t.Fatal(err)
	}
	prefs := map[string]interface{}{}
	if err := json.Unmarshal(data, &prefs); err != nil {
		t.Fatal(err)
	}
	return prefs
}

func TestEnsureBrowserPasswordSavePreferenceDefaultsOn(t *testing.T) {
	root := t.TempDir()
	if err := ensureBrowserPasswordSavePreference(root); err != nil {
		t.Fatal(err)
	}
	prefs := readProfilePreferences(t, root)
	if got := prefs[browserPasswordSavePrefKey]; got != true {
		t.Fatalf("%s = %#v, want true", browserPasswordSavePrefKey, got)
	}
}

func TestEnsureBrowserPasswordSavePreferenceKeepsExistingValue(t *testing.T) {
	for _, want := range []bool{true, false} {
		root := t.TempDir()
		dir := filepath.Join(root, "Default")
		if err := os.MkdirAll(dir, 0o755); err != nil {
			t.Fatal(err)
		}
		content := `{"credentials_enable_service":` + map[bool]string{true: "true", false: "false"}[want] + `,"profile":{"name":"Default"}}`
		if err := os.WriteFile(filepath.Join(dir, "Preferences"), []byte(content), 0o644); err != nil {
			t.Fatal(err)
		}
		if err := ensureBrowserPasswordSavePreference(root); err != nil {
			t.Fatal(err)
		}
		prefs := readProfilePreferences(t, root)
		if got := prefs[browserPasswordSavePrefKey]; got != want {
			t.Fatalf("%s = %#v, want %#v", browserPasswordSavePrefKey, got, want)
		}
		if _, ok := prefs["profile"].(map[string]interface{}); !ok {
			t.Fatalf("existing preferences were not preserved: %#v", prefs)
		}
	}
}
