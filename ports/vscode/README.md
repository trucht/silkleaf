# Silkleaf for VS Code

[Download the VSIX](https://github.com/trucht/silkleaf/releases/latest/download/silkleaf.vsix) · VS Code 1.90 or later · All three themes

<p align="center">
  <img src="https://raw.githubusercontent.com/trucht/silkleaf/main/docs/grove/glow.png" width="32%" alt="Glow · Morning mist">
  <img src="https://raw.githubusercontent.com/trucht/silkleaf/main/docs/grove/blush.png" width="32%" alt="Blush · Afternoon sun">
  <img src="https://raw.githubusercontent.com/trucht/silkleaf/main/docs/grove/hush.png" width="32%" alt="Hush · Moonlight and fireflies">
</p>

Choose **Glow** for a light workspace, **Blush** for afternoon shade or **Hush** for deep green nights. [Compare the syntax colors](https://github.com/trucht/silkleaf/blob/main/ports/vscode/preview.svg).

## Install

1. Open the Command Palette with **⇧⌘P** on macOS or **Ctrl+Shift+P** on Windows and Linux.
2. Run **Extensions: Install from VSIX…** and select `silkleaf.vsix`.
3. Run **Preferences: Color Theme**, search for `Silkleaf` and pick a theme.

To switch later, press **⌘K**, then **⌘T** on macOS, or **Ctrl+K**, then **Ctrl+T** on Windows and Linux.

## File icons

[Silkleaf Icons](https://github.com/trucht/silkleaf/tree/main/packages/vscode-icons) adds pixel art to the Explorer. Install the separate icon pack and choose the matching variant under **Preferences: File Icon Theme**.

## Follow the system appearance

Merge these settings into `settings.json` to switch from Glow to Hush when your system switches to dark mode. For softer shadows, use `Silkleaf Blush` as the dark theme.

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredLightColorTheme": "Silkleaf Glow",
  "workbench.preferredDarkColorTheme": "Silkleaf Hush"
}
```

<details>
<summary>Why might colors look different?</summary>

Silkleaf includes workbench colors, TextMate rules, semantic highlighting and 16 ANSI terminal colors. Your language service decides which symbols are parameters, variables and constants. Check for custom overrides in `workbench.colorCustomizations`, `editor.tokenColorCustomizations` and `editor.semanticTokenColorCustomizations`.

</details>

## Remove

Select another theme and uninstall `trucht.silkleaf` from Extensions. If you enabled automatic switching, restore your previous preferences. The extension contains static themes and artwork only.

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
