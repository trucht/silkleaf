import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
import {join} from 'node:path'
import {ROOT,text} from '../src/common.mjs'
import {assets,download,notes,tag} from '../src/release.mjs'
import {metadata,published} from '../src/ports.mjs'

test('Published ports have distinct packages, previews and working documentation links',()=>{
  const items=assets()
  const readme=text('README.md')
  const body=notes()
  for(const {id,asset,version} of published()){
    assert.ok(items.get(asset)?.length,asset)
    assert.ok(readme.includes('(ports/'+id+')') || readme.includes('href="ports/'+id+'"'),id+' needs a setup link')
    assert.ok(readme.includes(download+asset))
    assert.ok(text('ports/'+id+'/README.md').includes(download+asset))
    assert.ok(body.includes('/download/'+tag+'/'+asset))
    assert.ok(body.includes(version))
    assert.doesNotMatch(text('ports/'+id+'/preview.svg'),/undefined|\{\{/)
  }
  const iterm=text('ports/iterm2/README.md')
  for(const variant of ['Glow','Blush','Hush']){
    const file='Silkleaf%20'+variant+'.itermcolors'
    assert.ok(iterm.includes('/ports/iterm2/presets/'+file+'"'),variant+' needs a preset link')
  }
  for(const script of ['docs/grove/sync.mjs','docs/ports.mjs']){
    execFileSync(process.execPath,[join(ROOT,script),'--check'])
  }
})
test('Every app has an equally visible setup guide, download and sample',()=>{
  const home=text('README.md')
  const index=text('ports/README.md')
  const intro=home.split('<!-- end intro -->')[0]
  const editors=home.split('<!-- apps -->')[1].split('Terminal and shell')[0]
  assert.match(editors, /href="ports\/vscode"[\s\S]*href="ports\/zed"[\s\S]*href="ports\/neovim"/)
  for(const {id,name,asset,status} of published()){
    assert.ok(intro.includes('href="ports/'+id+'">'+name+'</a>'),name)
    for(const [doc,prefix] of [[home,'ports/'],[index,'']]){
      const rows=doc.split('<!-- apps -->')[1].split('<!-- end apps -->')[0].split('</tr>')
      const row=rows.find(r=>r.includes('href="'+prefix+id+'"'))
      assert.ok(row?.includes(download+asset),name+' download')
      assert.equal(row.includes('<sup>*</sup>'),status==='preview',name+' status')
    }
    assert.ok(home.includes('(ports/'+id+'/preview.svg)'),name+' sample')
  }
})
test('Release creation is deterministic and refuses a non-release ref',()=>{
  assert.deepEqual(assets(),assets())
  assert.throws(()=>metadata('../iterm2'),/Invalid port ID/)
  const r=spawnSync(process.execPath,[join(ROOT,'bin/publish.mjs')],{
    encoding:'utf8',env:{...process.env,GITHUB_REF:'refs/heads/main',GH_TOKEN:''}
  })
  assert.equal(r.status,1)
  assert.match(r.stderr,/Expected a release tag push/)
})
