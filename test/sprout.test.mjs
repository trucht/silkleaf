import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {text,ROOT,config} from '../src/common.mjs'
import {palette,contrast,contrastReport,render,format,ANSI} from '../src/tokens.mjs'
import {generate,macBundle,previewName} from '../src/builder.mjs'
import {ports,compile,vsixName} from '../src/adapters.mjs'
import {zip} from '../src/archive.mjs'

const original=()=>JSON.parse(text('tokens/silkleaf.tokens.json'))
const modes=palette(),[glow]=modes
const approved={
  glow:'71742d2d9754cd1cf0edd67a03b27f381b4e3830c1c2ded235532859e743e327',
  blush:'009e58dcc4e3138d5e5575eab041df2adc9537f3955b347071ce019f31b96c55',
  hush:'2dfbb4b37fc03cf66f270326fb676c825cdbddda27a325b06ba276c376adc610'
}
const {files}=generate()
const from=name=>JSON.parse(files.get(name))
test('All 174 approved role assignments are intact',()=>{
  assert.deepEqual(modes.map(m=>m.id),Object.keys(approved))
  for(const m of modes){
    const entries=Object.entries(m.colors).sort()
    assert.equal(entries.length,58)
    assert.equal(Object.keys(m.legacy).length,17)
    assert.equal(createHash('sha256').update(JSON.stringify(entries)).digest('hex'),approved[m.id])
    for(const [k,target] of Object.entries(m.aliases))assert.equal(m.colors[k],m.colors[target])
  }
})
test('Rejects broken, cyclic and cross-mode aliases',()=>{
  for(const [value,reason] of [['{glow.syntax.missing}',/Unknown/],['{glow.syntax.type}',/Cyclic/],['{hush.syntax.type}',/cross-mode/]]){
    const doc=original()
    doc.glow.syntax.type.$value=value
    assert.throws(()=>palette(doc),reason)
  }
})
test('Rejects inconsistent sRGB and missing roles',()=>{
  const doc=original()
  doc.glow.background.base.$value.hex='#000000'
  assert.throws(()=>palette(doc),/disagree/)
  const doc2=original()
  delete doc2.hush.ansi.brightBlue
  assert.throws(()=>palette(doc2),/Inconsistent/)
})
test('Contrast checks include selections, Git, ANSI and inverse text',()=>{
  assert.equal(contrast('#FFFFFF','#000000'),21)
  assert.equal(contrastReport(modes).flatMap(m=>m.pairs).length,519)
  const bad=structuredClone(glow)
  bad.colors['syntax.keyword']=bad.colors['interaction.selection']
  assert.throws(()=>contrastReport([bad]),/below/)
})
test('Template language handles legacy and semantic roles',()=>{
  const result=render('{{name}} {{variant}} {{id}} {{appearance}} {{syntax.type}} {{color.type}} {{background}}',glow)
  assert.equal(result,'Silkleaf Glow Glow glow light #202B25 #202B25 #F4FAFF')
  assert.throws(()=>render('{{unknown}}',glow),/Unknown/)
  assert.throws(()=>render('{{syntax.keyword}',glow),/Malformed/)
  assert.throws(()=>render('{{name|rgb}}',glow),/needs a color/)
})
test('Color formats and opacity boundaries',()=>{
  const sample='#202B25',expected={hex:sample,bare:'202B25',rgb:'32, 43, 37','rgb-css':'rgb(32 43 37)',ansi:'32;43;37',
    'alpha:0':sample+'00','alpha:25':sample+'40','alpha:100':sample+'FF'}
  for(const [filter,value] of Object.entries(expected))assert.equal(format(sample,filter),value)
  assert.equal(format('#FF0000','hsl'),'hsl(0 100% 50%)')
  assert.equal(format('#00FF00','float'),'0, 1, 0')
  assert.throws(()=>format(sample,'alpha:101'))
})
test('VS Code ships a theme-only extension with three declared files',()=>{
  const manifest=from('vscode/package.json')
  assert.equal(manifest.publisher,config.publisher)
  assert.equal(manifest.main,undefined)
  assert.equal(manifest.contributes.themes.length,3)
  for(const [i,entry] of manifest.contributes.themes.entries()){
    const t=from('vscode/'+entry.path.slice(2))
    assert.equal(t.name,modes[i].name)
    assert.equal(entry.uiTheme,i===0?'vs':'vs-dark')
    assert.ok(t.semanticHighlighting && t.tokenColors.length>=20)
    assert.ok(Object.keys(t.colors).length>=200)
    assert.equal(t.semanticTokenColors['variable.readonly'],modes[i].colors['syntax.constant'])
  }
  assert.equal(files.get('vscode/'+vsixName).toString('ascii',0,2),'PK')
})
test('Zed includes the three matching named themes and all ANSI slots',()=>{
  const family=from('zed/silkleaf.json')
  assert.deepEqual(family.themes.map(v=>v.name),modes.map(v=>v.name))
  for(const [i,{style}] of family.themes.entries()){
    assert.ok(Object.keys(style.syntax).length>=50)
    for(const slot of ANSI)assert.equal(style['terminal.ansi.'+slot.replace(/[A-Z]/g,k=>'_'+k.toLowerCase())],modes[i].colors['ansi.'+slot])
  }
})
test('iTerm2 has 26 opaque sRGB entries per preset',()=>{
  for(const m of modes){
    const body=files.get('iterm2/'+m.name+'.itermcolors')
    assert.equal(body.match(/<string>sRGB<\/string>/g).length,26)
    assert.equal(body.match(/<key>Ansi \d+ Color<\/key>/g).length,16)
  }
})
test('Each registered port renders without leftover variables',()=>{
  for(const port of ports()){
    const out=compile(port,modes)
    assert.ok(out.size)
    for(const [name,data] of out)if(typeof data==='string')assert.ok(!data.includes('{{'),name)
  }
  assert.throws(()=>compile('../invalid',modes),/Unknown port/)
})
test('Complete HTML gallery, CSS and JSON exports agree',()=>{
  const html=files.get(previewName),roles=from('palette/roles.json')
  assert.equal(html.match(/data-hex="/g).length,174)
  assert.equal(html.match(/data:image\/png;base64,/g).length,6)
  assert.equal(files.get('palette/silkleaf.css').match(/--silkleaf-/g).length,174)
  for(const m of modes)assert.deepEqual(roles[m.id],m.colors)
  assert.deepEqual(from('palette/palette.json').variants.map(v=>v.colors),modes.map(m=>m.legacy))
})
test('Repeated builds and Mac packages produce identical bytes',()=>{
  const second=generate()
  assert.deepEqual(files,second.files)
  assert.ok(macBundle(files).equals(macBundle(second.files)))
})
test('ZIP rejects duplicate and unsafe paths',()=>{
  assert.throws(()=>zip([['file','1'],['file','2']]),/Unsafe/)
  for(const name of ['../oops','a/../b','/x','a\\b'])assert.throws(()=>zip([[name,'']]),/Unsafe/)
})
test('CLI scaffolds, builds and detects stale files in an isolated project',t=>{
  const dir=fs.mkdtempSync(join(tmpdir(),'sprout-'))
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
  for(const file of ['package.json','bin','src','ports','tokens'])fs.cpSync(join(ROOT,file),join(dir,file),{recursive:true})
  const run=(...args)=>spawnSync(process.execPath,[join(dir,'bin/sprout.mjs'),...args],{cwd:tmpdir(),encoding:'utf8'})
  assert.equal(run('add','../bad','json').status,1)
  assert.equal(run('add','qa-port','json').status,0)
  assert.equal(run('add','qa-port','json').status,1)
  const manifest=JSON.parse(fs.readFileSync(join(dir,'ports/qa-port/manifest.json')))
  assert.equal(manifest.status,'draft')
  assert.equal(run('pack','qa-port').status,0)
  assert.ok(fs.existsSync(join(dir,'release','Silkleaf-qa-port.zip')))
  assert.equal(run('build','qa-port').status,0)
  assert.equal(run('check','qa-port').status,0)
  const generated=join(dir,'dist/qa-port/silkleaf-glow.json')
  fs.appendFileSync(generated,' ')
  assert.match(run('check','qa-port').stderr,/stale/)
  assert.equal(run('render',join(dir,'ports/qa-port/theme.json')).status,0)
  assert.equal(JSON.parse(fs.readFileSync(join(dir,'dist/custom/theme-glow.json'))).name,glow.name)
  fs.writeFileSync(join(dir,'ports/qa-port/theme.json'),'{"bg":"#F4FAFF","id":"{{id}}"}')
  assert.match(run('build','qa-port').stderr,/literal colors/)
})
