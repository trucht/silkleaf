# Build with Sprout

Sprout generates all three variants from [58 color roles](../tokens/silkleaf.tokens.json) and one template per app. Run these commands from the repository root with Node.js 22.2 or later. The build and tests run offline with no dependencies to install.

```sh
node bin/sprout.mjs build
node bin/sprout.mjs check
npm test
node bin/sprout.mjs pack
```

Open `dist/Silkleaf-Preview.html` to explore the shared palette. The Mac bundle is in `release/`. For one app, run `node bin/sprout.mjs pack iterm2`. See the [release guide](RELEASING.md) for the complete collection.

## Commands

Each folder in [`ports/`](../ports) contains one app’s theme. Use the folder name as the app ID. For example, `pack neovim` builds the Neovim ZIP.

Start each command with `node bin/sprout.mjs` or `./bin/sprout.mjs`. The executable resolves the project relative to its own location.

| Command | Result |
| --- | --- |
| `list` | List the apps you can build themes for |
| `build` | Build themes for every app, export colors and generate the preview |
| `build zed` | Regenerate only Zed, with all three variants |
| `check` | Compare generated files byte for byte and test role mappings and contrast |
| `check vscode` | Check the VS Code theme without writing files |
| `pack` | Rebuild and create a versioned local Mac ZIP |
| `pack <app-id>` | Build just one app package |
| `pack all` | Prepare every app download, bundle and checksum |
| `preview` | Write the gallery without building other files |
| `add my-app json` | Create a template for a new app. Existing folders are protected |
| `render my-theme.conf` | Render an external template into `dist/custom/` |
| `--help` | List commands |

The main tasks are available as `npm run build`, `npm run check` and `npm run pack:mac`. Run a build before checking a fresh source tree. A check reads expected paths. It leaves unrelated output files alone. Mac packages are assembled from the current build in memory, so old files cannot be swept into a release.

## Outputs

| Folder in dist | Contents |
| --- | --- |
| `vscode/` | Local VSIX and unpacked extension with three themes, TextMate rules, semantic tokens and terminal colors |
| `zed/` | One theme family in `silkleaf.json` |
| `iterm2/` | Three sRGB color presets for macOS |
| `neovim/`, `fzf/`, `tmux/`, `starship/` | Themes in testing, three variants each |
| `palette/` | English design tokens, resolved roles, legacy palette, CSS variables and a contrast report |

To style a web preview, include `dist/palette/silkleaf.css`, add `data-silkleaf="hush"` to a parent element and reference `var(--silkleaf-background-base)` or `var(--silkleaf-syntax-keyword)`.

## Zed extension

Zed uses [custom colors](../ports/zed/tokens.json) for panels, selections, active lines and Blush syntax. Its release version lives in [the Zed manifest](../ports/zed/manifest.json). After editing the Zed template, colors or version, run `npm run sync:zed` and then `npm run sync:docs` to refresh the docs, preset files and previews. Verify the result with `npm test` and `npm run check:docs`. Commit the updated package and documentation together. Run `npm run pack:zed` to create the standalone archive.

## Color contract

The source is [silkleaf.tokens.json](../tokens/silkleaf.tokens.json). Every variant has the same 58 roles. A role holds an opaque sRGB color or a reference within that variant. The 17 original palette keys per variant are preserved in the token metadata. `dist/palette/roles.json` contains the resolved values by variant and role. `dist/palette/palette.json` retains the earlier Port Kit format.

Sprout checks the selected syntax and text pairs on the editor, surfaces, active line, selections, hover and Git backgrounds. It checks terminal foreground colors against the base, plus accent, ribbon, search and Git pairs. The minimum ratio is 4.5 for those text pairs and 3 for cursor and focus against the tested backgrounds. The report covers 519 pairs across three variants. It does not simulate every rendering engine, alpha blend, terminal setting or language grammar.

The test suite also fingerprints all 174 approved color assignments. Changing a template cannot silently modify that baseline. See [Contributing](../CONTRIBUTING.md) for examples and checks.

[All apps](../README.md#install) · [Palette](PALETTE.md) · [Add an app](../CONTRIBUTING.md) · [Release guide](RELEASING.md)
