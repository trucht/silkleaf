import fs from 'node:fs'
import {ensure, pathFor, validID, ROOT} from './common.mjs'
import {join} from 'node:path'

// Only these ports need a native encoder. Other templates ship as plain files.
const formats={vscode:'vsix',zed:'zed',iterm2:'itermcolors'}
export const primary=Object.keys(formats)
export const versionPattern=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
export function ports(){
  const extra=fs.readdirSync(join(ROOT,'ports'),{withFileTypes:true})
    .filter(e=>e.isDirectory()&&validID(e.name)&&!primary.includes(e.name)).map(e=>e.name).sort()
  return [...primary,...extra]
}
export function metadata(id){
  ensure(validID(id),'Invalid port ID')
  const f=pathFor('ports',id+'/manifest.json')
  const {name,version,status,format,folder}=JSON.parse(fs.readFileSync(f,'utf8'))
  ensure(typeof name==='string' && /^[A-Za-z0-9][A-Za-z0-9 .+_-]*$/.test(name),'Invalid name: '+id)
  ensure(typeof version==='string' && versionPattern.test(version),'Invalid version: '+id)
  ensure(['available','preview','draft'].includes(status),'Invalid status: '+id)
  ensure(!(Object.hasOwn(formats,id)&&status==='draft'),'Mac bundle ports must be published: '+id)
  ensure(format===(Object.hasOwn(formats,id)?formats[id]:'files'),'Invalid format: '+id)
  ensure(folder===undefined || (format==='files' && validID(folder)),'Invalid install folder: '+id)
  const asset=format==='vsix'?'silkleaf.vsix':'Silkleaf-'+name.replaceAll(' ','')+'.zip'
  return {id,name,version,status,format,folder,asset}
}
export function published(){
  const list=ports().map(metadata).filter(p=>p.status!=='draft')
  const taken=new Set(['silkleaf-mac.zip','silkleaf-all.zip'])
  for(const p of list){
    const key=p.asset.toLowerCase()
    ensure(!taken.has(key),'Duplicate release asset: '+p.asset)
    taken.add(key)
  }
  return list
}
