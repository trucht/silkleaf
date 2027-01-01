# Silkleaf for tmux

[Download the ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-tmux.zip) · Preview · Glow, Blush and Hush

![tmux status bars and window labels in Glow, Blush and Hush](preview.svg)

## Try Hush

Unzip the archive. From a shell inside tmux, open the extracted folder and run the following command. It changes the status bar, pane borders, messages and copy mode on the current server.

```sh
tmux source-file "$PWD/silkleaf-hush.conf"
```

Replace `hush` with `glow` or `blush` to try another variant. A terminal with true color support gives the closest match.

## Keep your choice

Copy the three `.conf` files into `~/.config/tmux/`, creating the folder if needed. Add this line after any existing theme settings in your tmux configuration.

```tmux
source-file ~/.config/tmux/silkleaf-hush.conf
```

## Remove

Remove the line and restore your previous styles. A new server will use your original configuration. For a running server, load your previous theme again to reset any styles it defines.

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
