# Silkleaf for fzf

[Download the ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-fzf.zip) · Preview · Glow, Blush and Hush

![fzf search, selection and matched text in Glow, Blush and Hush](preview.svg)

## Try Glow

Unzip the download and run this from the extracted folder. Type a few letters to see the match highlight. Press **Esc** to exit.

```sh
printf '%s\n' Glow Blush Hush | fzf --border "$(cat silkleaf-glow.txt)"
```

Each text file contains a single `--color` option. Replace `glow` with `blush` or `hush` to try another variant.

## Keep your choice

Copy the three text files into `~/.config/fzf/`, creating it if needed. Add this line after your existing fzf options in your zsh or bash startup file.

```sh
export FZF_DEFAULT_OPTS="${FZF_DEFAULT_OPTS:-} $(cat "$HOME/.config/fzf/silkleaf-glow.txt")"
```

Open a new shell to apply the change.

## Remove

Remove the line you added and open a fresh terminal window to restore your previous options.

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
