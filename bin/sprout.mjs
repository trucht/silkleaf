#!/usr/bin/env node
import {join} from 'node:path'
import {pkg,ROOT,writeSet,ensure} from '../src/common.mjs'
import {build,pack,scaffold,previewName} from '../src/builder.mjs'
import {ports,metadata} from '../src/ports.mjs'
import {packPort,packAll} from '../src/release.mjs'
import {palette,contrastReport,render} from '../src/tokens.mjs'
import {preview} from '../src/preview.mjs'
import {readFileSync} from 'node:fs'
import {extname,basename} from 'node:path'

const help=`Sprout ${pkg.version} · Silkleaf theme builder

Usage   node bin/sprout.mjs <command>

  list                    List all available ports
  build [port]            Build all files or only one port
  check [port]            Check contrast, mappings and output freshness
  preview                 Write a standalone HTML gallery
  pack [port|all]         Package the Mac bundle (default), one port or the full release
  add <port> <ext>        Start a new template in ports/<port>/
  render <file>           Render a local template in dist/custom/
  --version               Print the version
  --help                  Show this help

Variants   Glow · Blush · Hush
Outputs    dist/ and release/ inside this project`

const [cmd='--help',...args]=process.argv.slice(2)
try{
  const limits=new Map([['--help',0],['-h',0],['--version',0],['-v',0],['list',0],['build',1],
    ['check',1],['pack',1],['preview',0],['add',2],['render',1]])
  ensure(limits.has(cmd),'Unknown command: '+cmd)
  ensure(args.length<=limits.get(cmd),'Too many arguments for '+cmd)
  const [id,ext]=args
  switch(cmd){
    case '--help':case '-h':console.log(help);break
    case '--version':case '-v':console.log(pkg.version);break
    case 'list':
      for(const name of ports()){
        const p=metadata(name)
        console.log(name.padEnd(16),p.version,p.status,p.format)
      }
      break
    case 'build':case 'check':{
      if(id!==undefined)ensure(ports().includes(id),'Unknown port: '+id)
      const verify=cmd==='check'
      const {files,checks}=build(id,verify)
      console.log(verify?'Verified':'Built',files.size,'files ·',checks,'contrast checks passed ·',join(ROOT,'dist',id||''))
      break
    }
    case 'pack':{
      const dest=!id?pack():id==='all'?packAll():packPort(id)
      console.log('Created',dest)
      break
    }
    case 'preview':{
      const modes=palette()
      contrastReport(modes)
      writeSet('dist',[[previewName,preview(modes)]])
      console.log(join(ROOT,'dist',previewName))
      break
    }
    case 'add':
      ensure(args.length===2,'Expected add <port> <extension>')
      console.log('Created',scaffold(id,ext))
      break
    case 'render':{
      ensure(id,'Expected render <file>')
      const template=readFileSync(id,'utf8'),suffix=extname(id),stem=basename(id,suffix)
      ensure(/^[\w-][\w.-]*$/.test(stem)&&/^\.[a-z0-9_-]+$/i.test(suffix),'Use a simple file name with an extension.')
      ensure(template.includes('{{'),'Expected a template with variables.')
      const modes=palette()
      contrastReport(modes)
      const files=modes.map(v=>{
        const body=render(template,v)
        if(suffix==='.json')JSON.parse(body)
        return ['custom/'+stem+'-'+v.id+suffix,body]
      })
      writeSet('dist',files)
      console.log('Rendered',files.length,'files in',join(ROOT,'dist','custom'))
      break
    }
  }
}catch(error){
  console.error('Sprout:',error.message)
  process.exitCode=1
}
