import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve, relative, sep, dirname, join} from 'node:path'

export const ROOT = fileURLToPath(new URL('../', import.meta.url))
export const read = path => fs.readFileSync(join(ROOT, path))
export const text = path => read(path).toString('utf8')
export const json = obj => JSON.stringify(obj, null, 2) + '\n'
export const pkg = JSON.parse(text('package.json'))
export const config = pkg.silkleaf
export const xml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
export const validID = id => typeof id==='string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)
export function ensure(ok,message) { if (!ok) throw new Error(message) }

// Only write files within the project output directories. Never follow symlinks.
export function pathFor(base, file) {
  const dest=resolve(ROOT,base,file)
  const rel=relative(resolve(ROOT,base),dest)
  ensure(rel && !rel.startsWith('..') && !rel.startsWith(sep),'Unsafe file name: '+file)
  let path=ROOT
  for(const name of relative(ROOT,dest).split(sep)){
    path=join(path,name)
    const s=fs.lstatSync(path,{throwIfNoEntry:false})
    ensure(!s?.isSymbolicLink(),'Unexpected symbolic link: '+path)
  }
  return dest
}
export function writeSet(folder,files,verify=false) {
  const entries=[...files].map(([name,raw])=>[pathFor(folder,name),Buffer.from(raw)])
  for(const [path,buf] of entries) {
    if(verify) {
      ensure(fs.existsSync(path) && fs.readFileSync(path).equals(buf),'Missing or stale file: '+relative(ROOT,path)+'. Run sprout build.')
    } else {
      fs.mkdirSync(dirname(path),{recursive:true})
      const temp=path+'.'+process.pid+'.tmp'
      fs.writeFileSync(temp,buf,{flag:'wx'})
      try { fs.renameSync(temp,path) } finally { fs.rmSync(temp,{force:true}) }
    }
  }
}
