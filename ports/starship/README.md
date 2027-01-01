# Silkleaf for Starship

[Download for Starship](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Starship.zip) · Glow, Blush and Hush · Preview

![Silkleaf Starship color preview](preview.svg)

## Try the prompt

Unzip the archive. Each TOML file defines a complete example prompt, including the directory, Git branch, status and prompt character. Preview it from the extracted folder.

```sh
STARSHIP_CONFIG="$PWD/silkleaf-blush.toml" starship prompt
```

To keep the prompt without replacing your own TOML file, copy the three files into `~/.config/starship/`. Add this before Starship initialization in your zsh or bash profile.

```sh
export STARSHIP_CONFIG="$HOME/.config/starship/silkleaf-blush.toml"
```

Choose `glow`, `blush` or `hush` in the filename. Remove the line and open a new shell to return to your previous prompt.
