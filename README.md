<h1 align="center">
  <img src="assets/silkleaf-title.svg" width="228" alt="Silkleaf">
</h1>

<p align="center">
  <em>A bamboo grove at three times of day.</em><br>
  Color themes for editors, terminals and shell prompts.
</p>

<p align="center">
  <img width="32%" src="docs/grove/glow.png" alt="Glow · Morning mist in a bamboo grove">
  <img width="32%" src="docs/grove/blush.png" alt="Blush · Afternoon sunlight on the path">
  <img width="32%" src="docs/grove/hush.png" alt="Hush · Fireflies in the moonlit grove"><br>
  <img width="32%" src="docs/grove/glow.svg" alt="Glow · Light sky, ink and terracotta in TSX">
  <img width="32%" src="docs/grove/blush.svg" alt="Blush · Bamboo green, honey and Rose Clay in TSX">
  <img width="32%" src="docs/grove/hush.svg" alt="Hush · Deep green, moonlight and firefly yellow in TSX">
</p>

<p align="center">
  <a href="#install"><strong>Install</strong></a> &nbsp;·&nbsp;
  <a href="#palette">Palette</a> &nbsp;·&nbsp;
  <a href="#build-with-sprout">Sprout</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

Watch the `<Bamboo>` tag change from terracotta in **Glow** to Rose Clay in **Blush** and warm copper in **Hush**. These TSX examples use the [Zed palette](packages/zed/themes/silkleaf.json). The illustrations appear only in the preview.

## Install

Choose your app to see its setup guide, or download the package directly. Each includes Glow, Blush and Hush. No build tools are required.

<!-- ports -->

| App and install guide | Download | Version | Status |
| --- | --- | --- | --- |
| [VS Code](ports/vscode) | [VSIX](https://github.com/trucht/silkleaf/releases/latest/download/silkleaf.vsix) | 0.9.1 | Available |
| [Zed](ports/zed) | [Extension ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Zed.zip) | 0.9.1 | Available |
| [iTerm2](ports/iterm2) | [Presets ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-iTerm2.zip) | 0.9.0 | Available |
| [fzf](ports/fzf) | [ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-fzf.zip) | 0.1.0 | Preview |
| [Neovim](ports/neovim) | [ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Neovim.zip) | 0.1.0 | Preview |
| [Starship](ports/starship) | [ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Starship.zip) | 0.1.0 | Preview |
| [tmux](ports/tmux) | [ZIP](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-tmux.zip) | 0.1.0 | Preview |

<!-- end ports -->

**Just iTerm2?** Unzip the presets, then open **Settings → Profiles → Colors → Color Presets → Import…** and choose the `.itermcolors` file you want.

[Download all apps](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-All.zip) · [Mac bundle for VS Code, Zed and iTerm2](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Mac.zip) · [Release notes and checksums](https://github.com/trucht/silkleaf/releases/latest)

Preview ports are ready to try and may change as we test them in more setups. [Report an issue](https://github.com/trucht/silkleaf/issues/new) if a color looks off.

## Palette

In Zed, JSX components, constants and booleans share one color. Props use the leaf green of object properties. In **Blush**, this keeps Rose Clay distinct from the orange used for numbers.

<!-- zed-colors -->

| Role | Glow | Blush | Hush |
| --- | --- | --- | --- |
| Editor | `#F4FAFF` | `#445A4E` | `#122021` |
| Panel | `#DCEAE5` | `#304539` | `#1C322F` |
| Active line | `#E0EFE7` | `#354A3C` | `#233A35` |
| Selected item | `#B6D4C7` | `#1D3127` | `#304E46` |
| Text | `#2A4052` | `#F1F6E9` | `#D9E5DB` |
| Keyword | `#58701C` | `#CFE987` | `#B1D08D` |
| Function | `#0B4C40` | `#9DE0AD` | `#9BD5B2` |
| Type | `#202B25` | `#FFE5A0` | `#D6E9ED` |
| JSX component | `#984F37` | `#E7C3B8` | `#E5A17D` |
| JSX prop | `#46632A` | `#D6ECBE` | `#C4DCB0` |
| Number | `#984F37` | `#FFBF83` | `#F4E586` |
| String | `#785D36` | `#F5EAC1` | `#E3DDB7` |

<!-- end zed-colors -->

[Shared design tokens](tokens/silkleaf.tokens.json) · [Zed overrides](ports/zed/tokens.json) · [Offline palette](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Preview.html)

## Build with Sprout

Sprout generates all three variants from [58 color roles](tokens/silkleaf.tokens.json) and one template per app. Use Node.js 22.2 or later. The build and tests run offline with no dependencies to install.

```sh
node bin/sprout.mjs build
node bin/sprout.mjs check
npm test
node bin/sprout.mjs pack
```

Open `dist/Silkleaf-Preview.html` to explore the shared palette. The Mac bundle is in `release/`. For one app, run `node bin/sprout.mjs pack iterm2`. See the [release guide](docs/RELEASING.md) for the complete collection.

<details>
<summary>Sprout commands and generated files</summary>

### CLI

Run commands from this directory with `node bin/sprout.mjs` or `./bin/sprout.mjs`. The executable resolves the project relative to its own location.

| Command | Result |
| --- | --- |
| `list` | Show primary and community ports |
| `build` | Render all ports, color exports and preview |
| `build zed` | Regenerate only Zed, with all three variants |
| `check` | Compare generated files byte for byte and test role mappings and contrast |
| `check vscode` | Verify a single port without writing files |
| `pack` | Rebuild and create a versioned local Mac ZIP |
| `pack <port>` | Build just one app package |
| `pack all` | Prepare all published ports, bundles and checksums |
| `preview` | Write the gallery without building other files |
| `add my-app json` | Create a new port template. Existing folders are protected |
| `render my-theme.conf` | Render an external template into `dist/custom/` |
| `--help` | List commands |

The main tasks are available as `npm run build`, `npm run check` and `npm run pack:mac`. Run a build before checking a fresh source tree. A check reads expected paths. It leaves unrelated output files alone. Mac packages are assembled from the current build in memory, so old files cannot be swept into a release.

### Outputs

| Folder in dist | Contents |
| --- | --- |
| `vscode/` | Local VSIX and unpacked extension with three themes, TextMate rules, semantic tokens and terminal colors |
| `zed/` | One theme family in `silkleaf.json` |
| `iterm2/` | Three sRGB color presets for macOS |
| `neovim/`, `fzf/`, `tmux/`, `starship/` | Preview ports, three variants each |
| `palette/` | English design tokens, resolved roles, legacy palette, CSS variables and a contrast report |

To style a web preview, include `dist/palette/silkleaf.css`, add `data-silkleaf="hush"` to a parent element and reference `var(--silkleaf-background-base)` or `var(--silkleaf-syntax-keyword)`.

</details>

<details>
<summary>Color checks and Zed packaging</summary>

### Zed extension

Zed uses [port-specific colors](ports/zed/tokens.json) for panels, selections, active lines and Blush syntax. Its release version lives in [the port manifest](ports/zed/manifest.json). After editing the Zed template, colors or version, run `npm run sync:zed` and then `npm run sync:docs` to refresh the README examples and palette. Verify the result with `npm test` and `npm run check:docs`. Commit the updated package and documentation together. Run `npm run pack:zed` to create the standalone archive.

### Color contract

The source is [silkleaf.tokens.json](tokens/silkleaf.tokens.json). Every variant has the same 58 roles. A role holds an opaque sRGB color or a reference within that variant. The 17 original palette keys per variant are preserved in the token metadata. `dist/palette/roles.json` contains the resolved values by variant and role. `dist/palette/palette.json` retains the earlier Port Kit format.

Sprout checks the selected syntax and text pairs on the editor, surfaces, active line, selections, hover and Git backgrounds. It checks terminal foreground colors against the base, plus accent, ribbon, search and Git pairs. The minimum ratio is 4.5 for those text pairs and 3 for cursor and focus against the tested backgrounds. The report covers 519 pairs across three variants. It does not simulate every rendering engine, alpha blend, terminal setting or language grammar.

The test suite also fingerprints all 174 approved color assignments. Changing a template cannot silently modify that baseline. See [Contributing](CONTRIBUTING.md) for examples and checks.

</details>

## Contribute

[Add a port](CONTRIBUTING.md) or [report a color issue](https://github.com/trucht/silkleaf/issues/new). Include the app version, language, variant and a small example. Remove private information from screenshots.

The [MIT license](packages/zed/LICENSE) applies only to the [Zed extension](packages/zed). The artwork, Sprout and other ports are outside its scope.
