# Releasing Silkleaf

Each app has its own version and installation guide in `ports/<id>/`. The collection version in `package.json` identifies a complete set of downloads. Change only the app versions that need an update. Keep the asset names stable so the latest download links continue to work.

## Prepare a release

1. Edit the relevant templates or tokens. Bump the changed versions in the app manifests and the collection version in `package.json` using `major.minor.patch`.
2. Run `npm run sync:zed` if the Zed version or theme changed. Keep the checked-in Zed extension in `packages/zed/`.
3. Run `npm run sync:docs`. Review the README downloads, [Zed palette](PALETTE.md), app previews and individual presets in `ports/iterm2/presets/`. Commit the generated files together.
4. Run the following with Node.js 22.2+ and Python 3.9+.

```sh
npm run release:check
npm run release:publish -- --dry-run
```

The dry run checks local asset bytes and prints release notes. It does not contact GitHub. To build a single package, use `node bin/sprout.mjs pack iterm2` or substitute an ID from `node bin/sprout.mjs list`. Use `npm run pack:all` for the collection under `release/v<version>/`.

## Publish a collection

Commit the reviewed changes to main and wait for CI. From a clean checkout of that commit, push just its new version tag.

```sh
tag="v$(node -p "require('./package.json').version")"
git tag "$tag"
git push origin "refs/tags/$tag"
```

[Release Silkleaf](../.github/workflows/release.yml) verifies the packages on macOS and Linux. The Linux job loads all three tmux styles in an isolated server. The publish job requires the exact collection tag and a commit on main. It rebuilds the assets, verifies them and creates a GitHub Release. A normal branch push never publishes a release. A failed verification stops publication. Retry a transient failure from Actions. If a release is already public, ship fixes under a new version.

The release includes all supported apps and the apps in testing, a ZIP of those packages, the three-app Mac bundle, the offline palette, design tokens and checksums. Draft themes stay out of the downloads. The file list comes from the build, so old files left under `release/` are ignored.

The workflow publishes on GitHub only. VS Code Marketplace and the Zed extension registry have separate submission processes. Only the standalone Zed extension carries the [MIT license](../packages/zed/LICENSE).

## Verify a download

Download the package and `SHA256SUMS.txt` from the same release. In their directory on macOS, run the following for iTerm2.

```sh
grep '  Silkleaf-iTerm2.zip$' SHA256SUMS.txt | shasum -a 256 -c -
```

Compare the result with the expected filename and `OK`. For older versions, open the specific release tag instead of using a latest link.

## Release VS Code file icons separately

Silkleaf Icons lives in [packages/vscode-icons](../packages/vscode-icons). Its version and tag are independent of the color themes. Keep the three icon theme IDs stable for existing workspaces.

1. Update the icon package version, its README download link and the preview if the artwork changed. Run `npm run release:check` at the repository root.
2. From `packages/vscode-icons`, package the reviewed version with the VS Code extension CLI. The preview in the packaged README points to the matching tag.

```sh
version=$(node -p "require('./package.json').version")
tag="icons-v$version"
out="../../release/$tag"
mkdir -p "$out"
npx --yes @vscode/vsce@4.1.1 package --no-dependencies --skip-license \
  --baseImagesUrl "https://raw.githubusercontent.com/trucht/silkleaf/$tag/packages/vscode-icons/" \
  --out "$out/silkleaf-icons-$version.vsix"
(cd "$out" && shasum -a 256 "silkleaf-icons-$version.vsix" > SHA256SUMS.txt)
```

3. Test all three variants in VS Code. Once CI passes, create a GitHub release for the reviewed commit using the icon tag and attach the VSIX and checksum. Use `--latest=false` with `gh release create` to preserve the collection download links. Check the public files against the checksum and confirm that `releases/latest` still points to the collection.
