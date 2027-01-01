# Silkleaf for Starship

[Download the ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Starship.zip) · Preview · Glow, Blush and Hush

![Starship directory, branch, Git status and prompt character in Glow, Blush and Hush](preview.svg)

## Try Blush

Each TOML file defines a complete prompt with your directory, Git branch, status and prompt character. Unzip the download and run this in the extracted folder to preview it once.

```sh
STARSHIP_CONFIG="$PWD/silkleaf-blush.toml" starship prompt
```

Replace `blush` with `glow` or `hush` to try a different palette. Git information appears when you are in a repository.

## Keep your choice

Copy the three TOML files into `~/.config/starship/`, creating it if needed. In your zsh or bash startup file, add this line **before** Starship initializes.

```sh
export STARSHIP_CONFIG="$HOME/.config/starship/silkleaf-blush.toml"
```

Open a new shell. Starship now reads the selected Silkleaf prompt. Your original TOML file stays intact.

## Remove

Remove the export or restore your previous `STARSHIP_CONFIG` value. Open a fresh terminal window to return to your previous prompt.

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
