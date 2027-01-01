# Silkleaf for fzf

[Download for fzf](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-fzf.zip) · Glow, Blush and Hush · Preview

![Silkleaf fzf color preview](preview.svg)

## Try a palette

Unzip the archive and run this from the extracted folder. The text file contains one complete color option.

```sh
printf '%s\n' Glow Blush Hush | fzf "$(cat silkleaf-glow.txt)"
```

For a persistent setting in zsh or bash, copy the three text files into `~/.config/fzf/` and add the following line to your shell profile.

```sh
export FZF_DEFAULT_OPTS="${FZF_DEFAULT_OPTS:-} $(cat "$HOME/.config/fzf/silkleaf-glow.txt")"
```

Replace `glow` with `blush` or `hush` to switch. Remove the line and start a new shell to restore your previous settings.
