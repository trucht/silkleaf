import test from 'node:test'
import assert from 'node:assert/strict'
import {config,text} from '../src/common.mjs'
import {archiveName,directory,syncZed} from '../src/zed-package.mjs'
import {contrast} from '../src/tokens.mjs'

test('Tracked Zed theme matches Sprout and has the three variants in order',()=>{
  syncZed(true)
  const doc=JSON.parse(text(directory+'/themes/silkleaf.json'))
  assert.deepEqual(doc.themes.map(v=>[v.name,v.appearance]),[
    ['Silkleaf Glow','light'],['Silkleaf Blush','dark'],['Silkleaf Hush','dark']
  ])
})
test('Zed distinguishes JSX tags and props and preserves legible editor and panel text',()=>{
  const {themes}=JSON.parse(text(directory+'/themes/silkleaf.json'))
  const components=['#984F37','#E7C3B8','#E5A17D']
  for(const [i,{style:s}] of themes.entries()){
    const syntax=s.syntax, panel=s['panel.background']
    assert.equal(syntax['tag.component.jsx'].color,components[i])
    assert.notEqual(syntax['tag.component.jsx'].color,syntax.type.color)
    assert.equal(syntax['attribute.jsx'].color,syntax.property.color)
    assert.notEqual(syntax['attribute.jsx'].color,syntax['variable.parameter'].color)
    assert.equal(s['tab.inactive_background'],panel)
    assert.equal(s['tab.active_background'],s['editor.background'])
    assert.equal(s['element.selected'],s['ghost_element.selected'])
    assert.ok(contrast(s['text.muted'],panel)>=4.5)
    assert.ok(contrast(s.text,s['element.selected'])>=4.5)
    for(const bg of [s['editor.background'],s['editor.active_line.background']]){
      for(const key of ['tag.component.jsx','attribute.jsx','type','variable','keyword','function','string','variable.parameter']){
        assert.ok(contrast(syntax[key].color,bg)>=4.5,themes[i].name+' '+key+' on '+bg)
      }
    }
  }
})
test('Zed constants and booleans match JSX components without changing numbers or UI accents',()=>{
  const {themes}=JSON.parse(text(directory+'/themes/silkleaf.json'))
  for(const {name,style:{syntax}} of themes){
    for(const key of ['boolean','constant','constant.builtin','constant.macro','enumMember']){
      assert.equal(syntax[key].color,syntax['tag.component.jsx'].color,name+' '+key)
    }
  }
  const blush=themes.find(t=>t.name==='Silkleaf Blush').style
  assert.equal(blush.syntax.number.color,'#FFBF83')
  assert.equal(blush.syntax.float.color,'#FFBF83')
  assert.equal(blush.accents[3],'#F5C2C0')
  assert.equal(blush['border.focused'],'#F5C2C0')
})
test('Zed manifest and MIT license are scoped to the standalone extension',()=>{
  const manifest=text(directory+'/extension.toml')
  assert.match(config.zedVersion,/^\d+\.\d+\.\d+$/)
  assert.ok(manifest.includes('version = "'+config.zedVersion+'"'))
  assert.equal(archiveName,'Silkleaf-Zed-'+config.zedVersion+'.zip')
  assert.match(manifest,/^id = "silkleaf-theme"$/m)
  assert.match(manifest,/^schema_version = 1$/m)
  assert.match(text(directory+'/LICENSE'),/^MIT License\n/)
})
