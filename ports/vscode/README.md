# Silkleaf

One bamboo grove at three times of day. Choose **Glow** for a light workspace, **Blush** for softer afternoon shadows or **Hush** for deep green nights.

![Silkleaf VS Code syntax colors](https://raw.githubusercontent.com/trucht/silkleaf/main/ports/vscode/preview.svg)

## Choose your theme

1. [Download the VSIX](https://github.com/trucht/silkleaf/releases/latest/download/silkleaf.vsix) and run **Extensions: Install from VSIX…**. Choose the downloaded file.
2. Open **Preferences: Color Theme** with **⌘K ⌘T** on macOS or **Ctrl+K Ctrl+T** on Windows and Linux.
3. Search for **Silkleaf** and select a variant.

| Color theme | Palette | Base |
| --- | --- | --- |
| Silkleaf Glow | Morning sky, ink and terracotta | `#F4FAFF` |
| Silkleaf Blush | Sunlit bamboo and honey | `#445A4E` |
| Silkleaf Hush | Moonlight and fireflies | `#122021` |

## Follow the system appearance

To switch automatically between morning and night, add these settings to your existing VS Code settings.

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredLightColorTheme": "Silkleaf Glow",
  "workbench.preferredDarkColorTheme": "Silkleaf Hush"
}
```

All three themes include editor and workbench colors, semantic highlighting, TextMate scopes, Git changes and the 16 ANSI terminal colors. Your language service controls which identifiers are classified as constants, parameters and variables.

To remove Silkleaf, select a different theme and uninstall `trucht.silkleaf` from Extensions. The extension contributes static color themes only, with no executable code, telemetry or settings changes.

[Zed and iTerm2](https://github.com/trucht/silkleaf/releases) · [Color tokens and Sprout](https://github.com/trucht/silkleaf) · [Report an issue](https://github.com/trucht/silkleaf/issues)
