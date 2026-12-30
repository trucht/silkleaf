import test from 'node:test'
import assert from 'node:assert/strict'
import {pkg,text} from '../src/common.mjs'
import {directory,syncZed} from '../src/zed-package.mjs'

test('Tracked Zed theme matches Sprout and has the three variants in order',()=>{
  syncZed(true)
  const doc=JSON.parse(text(directory+'/themes/silkleaf.json'))
  assert.deepEqual(doc.themes.map(v=>[v.name,v.appearance]),[
    ['Silkleaf Glow','light'],['Silkleaf Blush','dark'],['Silkleaf Hush','dark']
  ])
})
test('Zed manifest and MIT license are scoped to the standalone extension',()=>{
  const manifest=text(directory+'/extension.toml')
  assert.ok(manifest.includes('version = "'+pkg.version+'"'))
  assert.match(manifest,/^id = "silkleaf-theme"$/m)
  assert.match(manifest,/^schema_version = 1$/m)
  assert.match(text(directory+'/LICENSE'),/^MIT License\n/)
})
