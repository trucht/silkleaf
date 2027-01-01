import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT, text } from '../src/common.mjs'

const dir = 'packages/vscode-icons'
const pkg = JSON.parse(text(dir + '/package.json'))

test('The VS Code icon extension has a separate download and stable workspace IDs', () => {
  assert.equal(pkg.publisher + '.' + pkg.name, 'trucht.silkleaf-icons')
  assert.deepEqual(Object.keys(pkg.contributes), ['iconThemes'])
  assert.ok(!pkg.main && !pkg.browser && !pkg.activationEvents)
  const link = '/releases/download/icons-v' + pkg.version + '/silkleaf-icons-' + pkg.version + '.vsix'
  assert.ok(text(dir + '/README.md').includes(link))
  assert.ok(text('README.md').includes('(' + dir + ')'))
  const labels = ['Glow', 'Blush', 'Hush']
  assert.deepEqual(pkg.contributes.iconThemes, labels.map(name => ({
    id: 'silkleaf-icons-' + name.toLowerCase(),
    label: 'Silkleaf Icons ' + name,
    path: './themes/' + name.toLowerCase() + '.json'
  })))
})

for (const {id, path} of pkg.contributes.iconThemes) {
  test(id + ' resolves every file and folder icon within its own palette', () => {
    const variant = id.slice('silkleaf-icons-'.length)
    const t = JSON.parse(text(join(dir, path)))
    assert.equal(t.rootFolder, 'non-la')
    assert.equal(t.rootFolderExpanded, 'non-la')
    assert.notEqual(t.folder, t.folderExpanded)
    for (const map of [t.folderNames, t.folderNamesExpanded]) {
      assert.equal(map.src, 'shoot')
      assert.equal(map.components, 'lotus')
      assert.equal(map.tests, 'panda')
      assert.equal(map.assets, 'bamboo-leaf')
    }
    const references = new Set([t.file, t.folder, t.folderExpanded, t.rootFolder, t.rootFolderExpanded,
      ...[t.folderNames, t.folderNamesExpanded, t.fileExtensions, t.languageIds].flatMap(Object.values)])
    assert.deepEqual(new Set(Object.keys(t.iconDefinitions)), references)
    const files = join(dir, 'icons', variant)
    assert.deepEqual(readdirSync(join(ROOT, files)).filter(f => f.endsWith('.svg')).sort(),
      [...references].map(name => name + '.svg').sort())
    for (const key of references) {
      assert.equal(t.iconDefinitions[key].iconPath, '../icons/' + variant + '/' + key + '.svg')
      const svg = text(join(files, key + '.svg'))
      assert.match(svg, /viewBox="0 0 16 16"/)
      assert.match(svg, /<path /)
      assert.doesNotMatch(svg, /<script|<image|href\s*=|\bon\w+\s*=/i)
    }
  })
}
