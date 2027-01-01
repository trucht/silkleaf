# Silkleaf for Mac

[Choose an individual download](https://github.com/trucht/silkleaf#install) or use the instructions below for the Mac bundle.

Open `Silkleaf-Preview.html` in a browser to compare all three themes. This package is ready to use. You can install one app at a time without Node.js or a build step.

| Name in the theme picker | Appearance | Scene |
| --- | --- | --- |
| Silkleaf Glow | Light | Morning mist, ink and terracotta |
| Silkleaf Blush | Dark | Afternoon sun through the leaves |
| Silkleaf Hush | Dark | Moonlight and fireflies |

Note your current theme or preset before switching. Keep a backup of any same-named files or custom presets.

## VS Code

1. Open the Command Palette with **⇧⌘P**. Run **Extensions: Install from VSIX…**.
2. Pick the `.vsix` inside **VS Code**. The extension ID is `trucht.silkleaf`. If you previously installed the local test build `silkleaf-local.silkleaf`, uninstall it first to avoid duplicate entries.
3. Press **⌘K**, then **⌘T** and search for **Silkleaf**. Select Glow, Blush or Hush.

All three themes are in one extension for VS Code 1.90 or later. It contains static color data and artwork only. For a clean comparison, check for overrides under `workbench.colorCustomizations`, `editor.tokenColorCustomizations` and `editor.semanticTokenColorCustomizations`. Each language service supplies its own semantic tokens.

To remove it, switch back to your previous color theme. Open Extensions with **⇧⌘X** and uninstall **Silkleaf**.

## Zed

Choose one installation method to avoid duplicate theme names.

### Install the extension

1. Download [Silkleaf-Zed.zip](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Zed.zip) and unzip it to a folder you plan to keep. When working from the source checkout, use `packages/zed/` instead.
2. In Zed, open the Command Palette with **⇧⌘P** and run **zed: install dev extension**. Select the folder containing `extension.toml`.
3. Run **theme selector: toggle** and search for **Silkleaf**. Select **Silkleaf Glow**, **Silkleaf Blush** or **Silkleaf Hush**.
4. To remove it, switch to another theme, then uninstall the development extension from the Extensions view before moving or deleting its folder.

### Update an existing installation

If you installed the development extension, replace its manifest and theme file in the same folder with the ones from the new archive. Open **Extensions** in Zed and choose **Rebuild** next to Silkleaf. If you installed just the JSON, replace your existing `silkleaf.json` with `silkleaf-theme/themes/silkleaf.json` from the archive and restart Zed.

### Install just the JSON

1. In Finder, press **⇧⌘G** and enter `~/.config/zed`. Create the `themes` folder there if needed. If the parent folders do not exist yet, run `mkdir -p "$HOME/.config/zed/themes"` in Terminal.
2. Copy **Zed/silkleaf.json** from the Mac bundle or **silkleaf-theme/themes/silkleaf.json** from the standalone extension to `~/.config/zed/themes/silkleaf.json`. If you use a custom Zed configuration directory, use its `themes` folder.
3. Quit and reopen Zed. Open the Command Palette with **⇧⌘P**, run **theme selector: toggle** and search for **Silkleaf**.

The single JSON file contains all three variants. If you use automatic light and dark switching, select Glow for light and either Blush or Hush for dark.

To remove it, select another theme, remove only the copied `silkleaf.json` and restart Zed. Restore any previous copy.

## iTerm2

1. Open **Settings → Profiles**. Duplicate your profile if you want to keep its current colors intact.
2. Under **Colors → Color Presets → Import…**, import the files in **iTerm2** or the extracted [standalone presets](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-iTerm2.zip). You can import them one at a time.
3. Open **Color Presets** again and choose the preset. Open a new tab with this profile to verify the result.

Each preset contains 16 ANSI colors plus the background, foreground, selection, cursor and other terminal colors. Transparency, minimum contrast, bold text and true-color applications may change the result. No shell, font or keyboard settings are included.

To undo the change, reselect your previous colors or switch back to the original profile. To clean up the list, use the preset manager to delete only the imported Silkleaf presets.

## Compare the apps

Open `Examples/grove.ts` in the editors. Try the same variant in both apps. Compare `Row`, `LIMIT`, the number `12` and the selected text. In iTerm2, open Terminal in this package folder and run `sh Examples/ansi.sh` to see both ANSI rows. The samples cannot change your profile.

The illustrated scenes and bamboo marks belong to the preview. The installed themes control interface and code colors. Editors may classify the same source text differently.
