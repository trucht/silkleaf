# Add Silkleaf to another app

Each app has its own folder in [`ports/`](ports). A **port** is the version of Silkleaf made for one app. For example, [`ports/neovim/`](ports/neovim) contains the Neovim theme template and setup guide.

[Sprout commands](docs/SPROUT.md) · [Palette](docs/PALETTE.md) · [Published apps](README.md#install)

One role should mean the same thing in every app. Use `syntax.type` for types and `syntax.constant` for constants even when two roles share a HEX value in one variant.

## Create a template

```sh
node bin/sprout.mjs add example conf
```

Edit `ports/example/theme.conf` to match the target application.

```ini
name={{name}}
background={{background.base}}
foreground={{text.primary}}
selection={{interaction.selection}}
cursor={{interaction.cursor}}
keyword={{syntax.keyword}}
type={{syntax.type}}
constant={{syntax.constant}}
```

```sh
node bin/sprout.mjs build example
node bin/sprout.mjs check example
```

You will find three files under `dist/example/`. You can also try an unregistered template with `node bin/sprout.mjs render path/to/theme.conf`. That writes to `dist/custom/`.

Each app has a lowercase, hyphenated directory name and exactly one `theme.<extension>` file. Keep the extension used by the app. JSON output must parse. Sprout rejects unknown roles, malformed placeholders and hard-coded six- or eight-digit HEX colors in registered templates. Templates perform text substitution only. For formats that need bundling, escaping or special serialization, add a dedicated adapter and tests in `src/adapters.mjs`.

## Template variables

| Variable | Example for Glow |
| --- | --- |
| `{{name}}` | Silkleaf Glow |
| `{{variant}}` | Glow |
| `{{id}}` | glow |
| `{{appearance}}` | light |
| `{{syntax.type}}` | #202B25 |
| `{{syntax.type\|bare}}` | 202B25 |
| `{{syntax.type\|rgb}}` | 32, 43, 37 |
| `{{syntax.type\|rgb-css}}` | rgb(32 43 37) |
| `{{syntax.type\|ansi}}` | 32;43;37 |
| `{{syntax.type\|alpha:25}}` | #202B2540 |

`float` returns normalized RGB channels. `hsl` returns CSS HSL. Opacity accepts whole percentages from 0 through 100. The original aliases `background`, `foreground`, `surface`, `muted`, `selection`, `accent`, `leaf`, `light`, `warm` and `highlight` still work, as do the 17 original `color.*` keys. Use explicit roles for new apps. The HTML gallery is a searchable reference.

## Check your changes

1. Run `npm run build`, `npm test`, `npm run check` and `npm run pack:mac`. Optional additional check with Python 3.9 or later, `python3 test/native.py`.
2. Review all three variants in the target application using a disposable profile. Check search, selection, current line, menus, diffs and error indicators. Compare `examples/grove.ts` and `sh examples/ansi.sh` where supported.
3. Include application and OS versions, known limitations and an install or removal note. Add format-specific checks for native files. Themes in testing ship individually and in the full collection.
4. For an intentional palette revision, inspect every changed role, its aliases and contrast before updating the approved fingerprints in `test/sprout.test.mjs`. Adding an app should leave those fingerprints unchanged.

## List the new app

1. Set the display name and independent version in `ports/<id>/manifest.json`. Keep `format` set to `files` for plain templates. An optional lowercase `folder` puts the three files under a directory in the ZIP.
2. Replace the draft README with installation, switching and removal instructions. Include a link to the asset and `![Color preview](preview.svg)`. In [the guide generator](docs/ports.mjs), choose a category, describe what changes and add a sample if needed. Apps without a category appear under **Other apps**.
3. Test all three variants. Change `status` to `preview` for early adopters or `available` for a supported app. Run `npm run sync:docs` to refresh the [app directory](README.md#install), previews, [Zed colors](docs/PALETTE.md) and standalone iTerm2 presets.
4. Run `npm run release:check` before submitting. The [release guide](docs/RELEASING.md) explains how new versions reach GitHub.

## Try the apps in testing

Run these commands from the project directory after a full build. Choose a terminal profile with the same variant and true-color support.

```sh
printf '%s\n' Glow Blush Hush | fzf --border "$(cat dist/fzf/silkleaf-hush.txt)"
STARSHIP_CONFIG="$PWD/dist/starship/silkleaf-hush.toml" starship prompt
nvim -u NONE -i NONE -n -c 'set termguicolors' -c 'syntax on' -c 'luafile dist/neovim/silkleaf-hush.lua' examples/grove.ts
demo_dir="$(mktemp -d)" && tmux -S "$demo_dir/silkleaf" -f "$PWD/dist/tmux/silkleaf-hush.conf" new-session
```
