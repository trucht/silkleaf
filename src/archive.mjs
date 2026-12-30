// Deterministic ZIP32, UTF-8, uncompressed. Sprout only writes small project assets.
import { crc32 } from 'node:zlib'
import { ensure } from './common.mjs'

export function zip(entries){
  const files=[], records=[]
  let offset=0
  const names=new Set()
  for(const [path,raw] of [...entries].sort(([a],[b])=>a<b?-1:a>b?1:0)){
    ensure(!names.has(path)&&!path.includes('\\')&&path.split('/').every(p=>p&&p!=='.'&&p!=='..'),'Unsafe archive member: '+path)
    names.add(path)
    const name=Buffer.from(path), bytes=Buffer.from(raw)
    ensure(name.length<=65535 && bytes.length<0xffffffff,'Entry too large: '+path)
    const head=Buffer.alloc(30)
    head.writeUInt32LE(0x04034b50)
    head.writeUInt16LE(20,4)
    head.writeUInt16LE(0x800,6)
    head.writeUInt16LE(33,12) // 1980-01-01
    head.writeUInt32LE(crc32(bytes),14)
    head.writeUInt32LE(bytes.length,18)
    head.writeUInt32LE(bytes.length,22)
    head.writeUInt16LE(name.length,26)
    const dir=Buffer.alloc(46)
    dir.writeUInt32LE(0x02014b50)
    dir.writeUInt16LE(0x0314,4)
    head.copy(dir,6,4)
    dir.writeUInt32LE((path.endsWith('/bin/sprout.mjs')?0o100755:0o100644)*65536,38)
    dir.writeUInt32LE(offset,42)
    files.push(head,name,bytes)
    records.push(dir,name)
    offset+=head.length+name.length+bytes.length
  }
  const cd=Buffer.concat(records),end=Buffer.alloc(22)
  ensure(names.size<65535&&offset+cd.length<0xffffffff,'ZIP64 is not supported')
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(names.size,8)
  end.writeUInt16LE(names.size,10)
  end.writeUInt32LE(cd.length,12)
  end.writeUInt32LE(offset,16)
  return Buffer.concat([...files,cd,end])
}
