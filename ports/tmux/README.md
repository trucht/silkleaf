# Silkleaf for tmux

[Download for tmux](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-tmux.zip) · Glow, Blush and Hush · Preview

![Silkleaf tmux color preview](preview.svg)

## Install

Unzip the archive and copy the three configuration files to `~/.config/tmux/`. Add this line after your existing theme settings in your tmux configuration.

```tmux
source-file ~/.config/tmux/silkleaf-hush.conf
```

In a running tmux session, apply a variant with `tmux source-file ~/.config/tmux/silkleaf-hush.conf`. Substitute `glow` or `blush` to change the status bar, pane borders, messages and copy mode.

To undo, remove the source line and restore your previous styles. A new server will use your original configuration.
