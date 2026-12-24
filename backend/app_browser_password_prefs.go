package backend

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

// browserPasswordSavePrefKey 是 Chromium「提示保存密码」开关对应的偏好键。
const browserPasswordSavePrefKey = "credentials_enable_service"

// ensureBrowserPasswordSavePreference 在实例尚未写入该偏好时默认开启「提示保存密码」。
// fingerprint-chromium 内核该偏好默认值为 false，不显式写入则浏览器不会弹出保存密码提示；
// 已存在的值（用户在浏览器内手动开关过）保持不变。
func ensureBrowserPasswordSavePreference(userDataDir string) error {
	profileDir := filepath.Join(userDataDir, "Default")
	if err := os.MkdirAll(profileDir, 0o755); err != nil {
		return err
	}

	prefsPath := filepath.Join(profileDir, "Preferences")
	prefs := map[string]interface{}{}
	if data, err := os.ReadFile(prefsPath); err == nil && len(strings.TrimSpace(string(data))) > 0 {
		if err := json.Unmarshal(data, &prefs); err != nil {
			return fmt.Errorf("解析浏览器密码保存偏好失败: %w", err)
		}
	} else if err != nil && !os.IsNotExist(err) {
		return err
	}
	if _, exists := prefs[browserPasswordSavePrefKey]; exists {
		return nil
	}
	prefs[browserPasswordSavePrefKey] = true

	data, err := json.MarshalIndent(prefs, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(prefsPath, append(data, '\n'), 0o644)
}
