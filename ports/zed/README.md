# Silkleaf for Zed

[Download the extension ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Zed.zip) · Glow, Blush and Hush

![Zed syntax in Glow, Blush and Hush, with the Bamboo tag in terracotta, rose clay and copper](preview.svg)

## Install

1. Unzip the download. Move the entire `silkleaf-theme` folder somewhere you plan to keep it.
2. Open the Command Palette in Zed (**⇧⌘P** on macOS) and run **zed: install dev extension**.
3. Select the **silkleaf-theme** folder, even if `extension.toml` is greyed out. If you opened `themes`, go up one level.
4. Run **theme selector: toggle** and search for `Silkleaf`. Select **Glow**, **Blush** or **Hush**.

To switch, reopen the theme selector.

<details>
<summary><strong>Compare the same TSX code in all three themes</strong></summary>

<p align="center">
  <img width="32%" src="../../docs/grove/glow.svg" alt="Glow · Light sky, ink and terracotta in TSX">
  <img width="32%" src="../../docs/grove/blush.svg" alt="Blush · Bamboo green, honey and Rose Clay in TSX">
  <img width="32%" src="../../docs/grove/hush.svg" alt="Hush · Deep green, moonlight and firefly yellow in TSX">
</p>

Watch the `<Bamboo>` tag change from terracotta in **Glow** to Rose Clay in **Blush** and warm copper in **Hush**. [Explore the Zed colors](../../docs/PALETTE.md#zed-colors).

</details>

<details>
<summary>Prefer a single JSON file?</summary>

Copy `silkleaf-theme/themes/silkleaf.json` to `~/.config/zed/themes/` and restart Zed. Use only one installation method to avoid duplicate entries. See the [macOS instructions](../../docs/INSTALL.md#install-just-the-json) for custom directories and backups.

</details>

## Update or remove

**Development extension.** Replace the files in the same folder and choose **Rebuild** in Extensions. To remove it, switch themes and uninstall the development extension before deleting its folder.

**JSON file.** Replace the copied file to update it, or switch themes and remove that file to uninstall it. Restart Zed.

The [MIT license](../../packages/zed/LICENSE) applies only to the [Zed extension](../../packages/zed).

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
