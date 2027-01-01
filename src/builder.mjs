import fs from 'node:fs'
import {join} from 'node:path'
import {compile,ports,primary,vsixName} from './adapters.mjs'
import {zip} from './archive.mjs'
import {pkg,ROOT,text,ensure,validID,json,writeSet,pathFor} from './common.mjs'
import {palette,contrastReport} from './tokens.mjs'
import {preview} from './preview.mjs'

export const macName='Silkleaf-Mac-'+pkg.version
export const previewName='Silkleaf-Preview.html'

export function generate(port){
  const modes=palette(),report=contrastReport(modes)
  const files=new Map()
  for(const target of port?[port]:ports()){
    for(const [key,body] of compile(target,modes))files.set(key,body)
  }
  if(!port) {
    files.set(previewName,preview(modes))
    files.set('palette/Silkleaf.tokens.json',text('tokens/silkleaf.tokens.json'))
    files.set('palette/roles.json',json(Object.fromEntries(modes.map(v=>[v.id,v.colors]))))
    const selection=Object.fromEntries(modes.map(v=>[v.title,v.id==='blush'?
      {name:v.description}:{option:'03',name:v.description}]))
    const variants=modes.map(v=>({name:v.title,colors:v.legacy,italic:false}))
    files.set('palette/palette.json',json({name:'Silkleaf',selection,variants}))
    files.set('palette/contrast.json',json(report))
    const kebab=k=>k.replaceAll('.','-').replace(/[A-Z]/g,s=>'-'+s.toLowerCase())
    const css=modes.map(v=>`[data-silkleaf="${v.id}"] {\n  color-scheme: ${v.appearance};\n`+
      Object.entries(v.colors).map(([k,c])=>'  --silkleaf-'+kebab(k)+': '+c+';').join('\n')+'\n}\n')
    files.set('palette/silkleaf.css',css.join('\n'))
  }
  return {files,checks:report.reduce((n,r)=>n+r.pairs.length,0)}
}

export function build(port,verify=false){
  const result=generate(port)
  writeSet('dist',result.files,verify)
  return result
}

export function macBundle(files){
  const entries=new Map()
  const push=(name,content)=>{
    ensure(content,'Missing bundle member: '+name)
    entries.set(macName+'/'+name,content)
  }
  push('START-HERE.md',text('docs/INSTALL.md'))
  push(previewName,files.get(previewName))
  for(const file of ['grove.ts','ansi.sh'])push('Examples/'+file,text('examples/'+file))
  for(const [name,content] of files) {
    if(name==='vscode/'+vsixName)push('VS Code/'+vsixName,content)
    if(name==='zed/silkleaf.json')push('Zed/silkleaf.json',content)
    if(name.startsWith('iterm2/'))push('iTerm2/'+name.slice(7),content)
  }
  ensure(entries.size===9,'Missing files in the Mac build')
  return zip(entries)
}
export function pack(){
  const {files}=build()
  const name=macName+'.zip'
  writeSet('release',[[name,macBundle(files)]])
  return join(ROOT,'release',name)
}

export function scaffold(id,ext){
  ensure(validID(id)&&id!=='all'&&!primary.includes(id),'Use a new lowercase port name with optional hyphens.')
  ensure(/^[a-z0-9][a-z0-9_-]*$/.test(ext??''),'Use a file extension without a leading dot.')
  const dir=pathFor('ports',id)
  ensure(!fs.existsSync(dir),'Port already exists: '+id)
  const data={name:'{{name}}',background:'{{background.base}}',foreground:'{{text.primary}}',
    accent:'{{identity.accent}}',selection:'{{interaction.selection}}'}
  const content=ext==='json'?json(data):Object.entries(data).map(([key,v])=>key+'='+v).join('\n')+'\n'
  fs.mkdirSync(dir)
  const filename=join(dir,'theme.'+ext)
  fs.writeFileSync(filename,content,{flag:'wx'})
  fs.writeFileSync(join(dir,'manifest.json'),json({name:id,version:'0.1.0',status:'draft',format:'files'}))
  fs.writeFileSync(join(dir,'README.md'),'# Silkleaf for '+id+'\n\nDescribe how to install, test and remove the three variants.\n')
  return filename
}
