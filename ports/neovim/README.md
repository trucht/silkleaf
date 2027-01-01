# Silkleaf for Neovim

[Download for Neovim](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Neovim.zip) · Glow, Blush and Hush · Preview

![Silkleaf Neovim color preview](preview.svg)

## Install

Unzip the archive. Copy the three Lua files from `colors/` to the `colors/` directory inside your Neovim configuration. For the default macOS or Linux configuration this is `~/.config/nvim/colors/`. Create that folder if needed.

In Neovim 0.10 or later, try `:colorscheme silkleaf-glow`. Use `silkleaf-blush` or `silkleaf-hush` for the dark variants. To keep the theme, add this to `init.lua` after any other theme setup.

```lua
vim.opt.termguicolors = true
vim.cmd.colorscheme("silkleaf-hush")
```

To undo, restore your previous colorscheme and remove the copied files.
