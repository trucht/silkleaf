# Silkleaf for Neovim

[Download Silkleaf for Neovim](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Neovim.zip) · Neovim 0.10 or later

This early version includes three color schemes. You can install them now without a plugin manager.

![Lua syntax in Glow, Blush and Hush for Neovim](preview.svg)

## Install

1. Unzip the archive and open its `colors/` folder.
2. Copy the three `.lua` files to the `colors/` folder in your Neovim configuration. On macOS and Linux this is usually `~/.config/nvim/colors/`. Create it if needed.
3. In Neovim, run `:set termguicolors` and then `:colorscheme silkleaf-glow`.

Use `:colorscheme silkleaf-blush` for afternoon shade or `:colorscheme silkleaf-hush` for moonlight.

## Keep your choice

Add these lines to `init.lua` after any other theme setup. Change the name to your preferred variant.

```lua
vim.opt.termguicolors = true
vim.cmd.colorscheme("silkleaf-glow")
```

## Remove

Restore your previous colorscheme in `init.lua` and delete only the three Silkleaf files you copied. Restart Neovim.

---

[All apps](https://github.com/trucht/silkleaf#install) · [Palette](https://github.com/trucht/silkleaf/blob/main/docs/PALETTE.md) · [Report an issue](https://github.com/trucht/silkleaf/issues/new)
