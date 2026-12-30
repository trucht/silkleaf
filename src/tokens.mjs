import {text, ensure} from './common.mjs'

export const MODES = ['glow','blush','hush']
export const ANSI = ['black','red','green','yellow','blue','magenta','cyan','white',
  'brightBlack','brightRed','brightGreen','brightYellow','brightBlue','brightMagenta','brightCyan','brightWhite']
export const LEGACY = { background:'background.base', foreground:'text.primary', surface:'background.surface',
  muted:'text.muted', selection:'interaction.selection', accent:'identity.accent', leaf:'identity.bamboo',
  light:'syntax.type', warm:'syntax.constant', highlight:'syntax.number' }
export const isHex = c => /^#[a-f\d]{6}$/i.test(c)
export const rgb = c => c.slice(1).match(/../g).map(h=>parseInt(h,16))
const toHex = n => n.toString(16).padStart(2,'0').toUpperCase()
export function contrast(a,b){
  const Y = c => rgb(c).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
    .reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0)
  const x=Y(a),y=Y(b)
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}

export function palette(doc=JSON.parse(text('tokens/silkleaf.tokens.json'))){
  let expected
  return MODES.map(id=>{
    const group=doc[id]
    ensure(group,'Missing variant: '+id)
    const entries=new Map(), colors={}, legacy={}, notes={}, aliases={}
    for(const [section,tokens] of Object.entries(group)){
      if(section.startsWith('$'))continue
      for(const [role,token] of Object.entries(tokens)){
        if(role.startsWith('$'))continue
        const k=section+'.'+role
        ensure(/^[a-z]\w*\.[a-z]\w*$/.test(k) && token.$type==='color','Invalid token: '+k)
        entries.set(k,token)
      }
    }
    const shape=[...entries.keys()].sort().join('/')
    expected??=shape
    ensure(shape===expected,'Inconsistent role names in '+id)
    function resolve(k,stack=[]){
      const t=entries.get(k)
      ensure(t,'Unknown token: '+id+'.'+k)
      ensure(!stack.includes(k),'Cyclic alias in '+id+': '+[...stack,k].join(' -> '))
      const v=t.$value
      if(typeof v==='string'){
        const match=/^\{(\w+)\.(\w+\.\w+)\}$/.exec(v)
        ensure(match && match[1]===id,'Invalid or cross-mode alias: '+v)
        aliases[k]=match[2]
        return resolve(match[2],[...stack,k])
      }
      ensure(v?.colorSpace==='srgb' && (v.alpha??1)===1 && Array.isArray(v.components) &&
        v.components.length===3 && v.components.every(n=>Number.isFinite(n)&&n>=0&&n<=1),
        'Invalid opaque sRGB token: '+id+'.'+k)
      const c='#'+v.components.map(n=>toHex(Math.round(n*255))).join('')
      ensure(v.hex?.toUpperCase()===c,'HEX and sRGB disagree: '+id+'.'+k)
      return c
    }
    for(const [k,t] of entries){
      colors[k]=resolve(k)
      notes[k]=t.$description||k
      const old=t.$extensions?.silkleaf?.source
      if(old) {
        ensure(/^[a-zA-Z]\w*$/.test(old)&&!(old in legacy),'Invalid legacy mapping: '+old)
        legacy[old]=colors[k]
      }
    }
    ensure(Object.keys(legacy).length===17 && entries.size>=58,'Incomplete Silkleaf token set for '+id)
    ensure(ANSI.every(n=>colors['ansi.'+n]),'Missing terminal slot in '+id)
    const title=id[0].toUpperCase()+id.slice(1)
    return {id,title,name:'Silkleaf '+title,description:group.$description,
      appearance:id==='glow'?'light':'dark',colors,notes,aliases,legacy}
  })
}

export function contrastReport(modes) {
  return modes.map(({id,colors:c})=>{
    const pairs=[]
    function test(f,b,min=4.5) {
      ensure(c[f]&&c[b],'Missing contrast token: '+f+' / '+b)
      const ratio=contrast(c[f],c[b])
      ensure(ratio>=min,id+' '+f+' on '+b+' is '+ratio.toFixed(3)+', below '+min)
      pairs.push({foreground:f,background:b,ratio:Number(ratio.toFixed(4)),minimum:min})
    }
    for (const bg of ['background.base','background.surface','background.overlay','background.line',
      'interaction.selection','interaction.hover','git.addedBg','git.modifiedBg','git.deletedBg']){
      for(const k of Object.keys(c).filter(k=>/^(syntax|text)\./.test(k)))test(k,bg)
      for(const k of ['interaction.cursor','interaction.focus'])test(k,bg,3)
    }
    for(const k of Object.keys(c).filter(k=>/^(status|ansi)\./.test(k)))test(k,'background.base')
    for(const k of ['added','deleted','modified']){
      test('git.'+k,'git.'+k+'Bg')
      test('git.'+k,'background.base')
    }
    test('identity.onRibbon','identity.ribbon')
    test('interaction.onMatch','interaction.match')
    test('interaction.onAccent','identity.accent')
    return {id,pairs}
  })
}

export function format(value,style='hex'){
  if(style==='hex') return value
  ensure(isHex(value),'Color filter needs a color, received '+value)
  if(style==='bare')return value.slice(1)
  const bytes=rgb(value)
  if(style==='rgb')return bytes.join(', ')
  if(style==='rgb-css')return 'rgb('+bytes.join(' ')+')'
  if(style==='ansi')return bytes.join(';')
  if(style==='float')return bytes.map(n=>Number((n/255).toFixed(6))).join(', ')
  if(style==='hsl'){
    const [r,g,b]=bytes.map(n=>n/255),hi=Math.max(r,g,b),lo=Math.min(r,g,b)
    const d=hi-lo,l=(hi+lo)/2,s=d?d/(1-Math.abs(2*l-1)):0
    const h=d===0?0:hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d
    return 'hsl('+Math.round((h*60+360)%360)+' '+Math.round(s*100)+'% '+Math.round(l*100)+'%)'
  }
  const a=/^alpha:(\d{1,3})$/.exec(style)
  ensure(a && Number(a[1])<=100,'Unknown filter or invalid opacity: '+style)
  return value+toHex(Math.round(Number(a[1])*255/100))
}

export function render(template,mode){
  const vars=new Map([['name',mode.name],['id',mode.id],['appearance',mode.appearance],['variant',mode.title]])
  for(const [k,c] of Object.entries(mode.colors)){
    vars.set(k,c)
    vars.set('color.'+k,c)
  }
  for(const [k,c] of Object.entries(mode.legacy))vars.set('color.'+k,c)
  for(const [k,role] of Object.entries(LEGACY))vars.set(k,mode.colors[role])
  const body=template.replace(/\{\{\s*([\w.]+)(?:\|([a-z:-]+\d*))?\s*\}\}/g,(_,key,filter)=>{
    ensure(vars.has(key),'Unknown template variable: '+key)
    return format(vars.get(key),filter)
  })
  ensure(!body.includes('{{'),'Malformed template variable')
  return body
}
