import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {generate, macBundle, previewName} from './builder.mjs'
import {vsixName} from './adapters.mjs'
import {ensure, pkg, ROOT, text, writeSet} from './common.mjs'
import {metadata, published, versionPattern} from './ports.mjs'
import {zedArchive} from './zed-package.mjs'
import {zip} from './archive.mjs'

ensure(versionPattern.test(pkg.version),'Invalid collection version')
export const tag='v'+pkg.version
export const folder='release/'+tag
export const download='https://github.com/trucht/silkleaf/releases/latest/download/'
export const sha256=data=>createHash('sha256').update(data).digest('hex')

function archive(port,files){
  if(port.format==='vsix')return files.get('vscode/'+vsixName)
  if(port.format==='zed')return zedArchive()
  const prefix=port.id+'/'
  const entries=[...files].filter(([path])=>path.startsWith(prefix)).map(([path,bytes])=>
    [(port.folder?port.folder+'/':'')+path.slice(prefix.length),bytes])
  ensure(entries.length===3,'Expected three variants for '+port.name)
  // iTerm2's download contains only presets so Select All works in the import dialog.
  if(port.format==='files'){
    const guide=text('ports/'+port.id+'/README.md')
    entries.push(['README.md',guide.replace(/!\[.*?\]\(preview\.svg\)\n\n/,'')])
  }
  return zip(entries)
}

export function packPort(id){
  const port=metadata(id)
  const data=archive(port,generate(id).files)
  writeSet('release',[[port.asset,data]])
  return join(ROOT,'release',port.asset)
}

// Select files from the current build only. Never upload the contents of a directory by glob.
export function assets(){
  const {files}=generate()
  const items=new Map(),ports=published()
  for(const p of ports)items.set(p.asset,archive(p,files))
  const instructions=ports.map(p=>p.name+'  ·  '+p.version+'  ·  '+p.status+'\n'+
    p.asset+'\nhttps://github.com/trucht/silkleaf/tree/'+tag+'/ports/'+p.id).join('\n\n')
  items.set('Silkleaf-All.zip',zip([...items,['START-HERE.txt',instructions+'\n']]))
  items.set('Silkleaf-Mac.zip',macBundle(files))
  items.set(previewName,files.get(previewName))
  items.set('Silkleaf.tokens.json',files.get('palette/Silkleaf.tokens.json'))
  items.set('SHA256SUMS.txt',[...items].map(([name,data])=>sha256(data)+'  '+name+'\n').join(''))
  return items
}
export function packAll(){
  writeSet(folder,assets())
  return join(ROOT,folder)
}
export function notes(){
  const base='https://github.com/trucht/silkleaf/'
  const link=file=>base+'releases/download/'+tag+'/'+file
  const rows=published().map(p=>'| ['+p.name+']('+base+'tree/'+tag+'/ports/'+p.id+') | '+p.version+
    ' | '+(p.status==='preview'?'Preview':'Available')+' | [Download]('+link(p.asset)+') |')
  return [
    'Glow, Blush and Hush in every download. Choose an app or get the [complete collection]('+link('Silkleaf-All.zip')+').',
    '', '| Installation guide | Version | Status | Package |', '| --- | --- | --- | --- |',...rows,'',
    'The [Mac bundle]('+link('Silkleaf-Mac.zip')+') includes VS Code, Zed and iTerm2. The iTerm2 ZIP contains just the three presets.',
    '', 'The [release guide]('+base+'blob/'+tag+'/docs/RELEASING.md) covers checksums. Only the Zed extension is MIT licensed.'
  ].join('\n')
}
