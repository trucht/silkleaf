#!/usr/bin/env node
import {execFileSync} from 'node:child_process'
import {join} from 'node:path'
import {ensure, writeSet} from '../src/common.mjs'
import {tag, assets, folder, notes} from '../src/release.mjs'

const repo='trucht/silkleaf'
const dry=process.argv[2]==='--dry-run'
ensure(dry?process.argv.length===3:process.argv.length===2,'Expected no arguments or --dry-run')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
if(!dry){
  ensure(process.env.GITHUB_REPOSITORY===repo && process.env.GITHUB_EVENT_NAME==='push' &&
    process.env.GITHUB_REF==='refs/tags/'+tag,'Expected a release tag push for '+repo+' at '+tag)
  ensure(git('rev-parse','HEAD')===git('rev-parse',tag+'^{commit}'),'Tag points at another commit')
  git('merge-base','--is-ancestor','HEAD','origin/main')
}
const items=assets()
writeSet(folder,items,true)
const paths=[...items.keys()].map(name=>join(folder,name))
if(dry)console.log(notes()+'\n\nVerified '+paths.length+' assets for '+tag)
else execFileSync('gh',['release','create',tag,'--repo',repo,'--verify-tag','--latest',
  '--title','Silkleaf '+tag,'--notes',notes(),...paths],{stdio:'inherit'})
