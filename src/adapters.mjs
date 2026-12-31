import fs from 'node:fs'
import {join} from 'node:path'
import {ROOT,ensure,read,text,config,pkg,xml,json,validID,pathFor} from './common.mjs'
import {zip} from './archive.mjs'
import {ANSI,render,rgb,isHex} from './tokens.mjs'

export const primary=['vscode','zed','iterm2']
export const vsixName=config.extension+'-'+pkg.version+'.vsix'
export function ports(){
  const extra=fs.readdirSync(join(ROOT,'ports'),{withFileTypes:true})
    .filter(e=>e.isDirectory()&&validID(e.name)&&!primary.includes(e.name)).map(e=>e.name).sort()
  return [...primary,...extra]
}

function vsix(extension,entries){
  const manifest=`<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
  <Metadata>
    <Identity Language="en-US" Id="${xml(extension.name)}" Version="${pkg.version}" Publisher="${xml(extension.publisher)}" />
    <DisplayName>Silkleaf</DisplayName>
    <Description xml:space="preserve">${xml(extension.description)}</Description>
    <Categories>Themes</Categories>
    <Tags>silkleaf,bamboo,theme,light,dark,color-theme,__web_extension</Tags>
    <GalleryFlags>Public</GalleryFlags>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="${xml(config.vscode)}" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="ui,workspace,web" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.LocalizedLanguages" Value="" />
      <Property Id="Microsoft.VisualStudio.Services.Links.Source" Value="${xml(extension.repository.url)}"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Getstarted" Value="${xml(extension.repository.url)}"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Learn" Value="${xml(extension.homepage)}"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Support" Value="${xml(extension.bugs.url)}"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.GitHub" Value="${xml(extension.repository.url)}"/>
      <Property Id="Microsoft.VisualStudio.Services.Branding.Color" Value="${extension.galleryBanner.color}"/>
      <Property Id="Microsoft.VisualStudio.Services.Branding.Theme" Value="dark"/>
      <Property Id="Microsoft.VisualStudio.Code.EnabledApiProposals" Value=""/>
      <Property Id="Microsoft.VisualStudio.Services.GitHubFlavoredMarkdown" Value="true"/>
      <Property Id="Microsoft.VisualStudio.Services.Content.Pricing" Value="Free"/>
    </Properties>
    <Icon>extension/icon.png</Icon>
  </Metadata>
  <Installation><InstallationTarget Id="Microsoft.VisualStudio.Code" /></Installation>
  <Dependencies/>
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Icons.Default" Path="extension/icon.png" Addressable="true"/>
  </Assets>
</PackageManifest>\n`
  const types=`<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="json" ContentType="application/json"/>
  <Default Extension="vsixmanifest" ContentType="text/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="md" ContentType="text/markdown"/>
</Types>\n`
  return zip([['extension.vsixmanifest',manifest],['[Content_Types].xml',types],
    ...[...entries].map(([k,b])=>['extension/'+k,b])])
}

export function plist(colors){
  const lines=['<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">','<dict>']
  for(const [key,color] of Object.entries(colors)){
    ensure(isHex(color),'Invalid iTerm2 color: '+key)
    lines.push('  <key>'+xml(key)+'</key>','  <dict>',
      '    <key>Color Space</key><string>sRGB</string>',
      '    <key>Alpha Component</key><real>1</real>')
    rgb(color).forEach((v,i)=>lines.push('    <key>'+['Red','Green','Blue'][i]+' Component</key><real>'+v/255+'</real>'))
    lines.push('  </dict>')
  }
  return lines.concat('</dict>','</plist>','').join('\n')
}

const upperFirst=k=>k[0].toUpperCase()+k.slice(1)
const snake=k=>k.replace(/[A-Z]/g,s=>'_'+s.toLowerCase())
const has=(actual,want,label)=>ensure(actual===want,'Unexpected '+label+': '+actual+' (expected '+want+')')
function validate(port,v,d){
  const c=v.colors
  const ansi=slot=>port==='vscode'?d.colors['terminal.ansi'+upperFirst(slot)]:
    port==='zed'?d.style['terminal.ansi.'+snake(slot)]:d['Ansi '+ANSI.indexOf(slot)+' Color']
  for(const slot of ANSI)has(ansi(slot),c['ansi.'+slot],port+' '+slot)
  if(port==='iterm2'){
    has(d['Background Color'],c['background.base'],'iTerm2 background')
    has(d['Foreground Color'],c['text.primary'],'iTerm2 foreground')
    has(d['Selection Color'],c['interaction.selection'],'iTerm2 selection')
    has(d['Cursor Color'],c['interaction.cursor'],'iTerm2 cursor')
    return
  }
  has(d.name,v.name,'theme name')
  const code=port==='vscode', style=code?d.colors:d.style
  has(code?d.type:d.appearance,v.appearance,'appearance')
  has(style['editor.background'],c['background.base'],'editor background')
  has(style['editor.foreground'],c['text.primary'],'editor text')
  has(style['terminal.background'],c['background.base'],'terminal background')
  has(code?style['editor.selectionBackground']:style.players[0].selection,c['interaction.selection'],'selection')
  has(code?style['editorCursor.foreground']:style.players[0].cursor,c['interaction.cursor'],'cursor')
  for(const k of Object.keys(c).filter(k=>k.startsWith('syntax.'))){
    const role=k.split('.')[1]
    const actual=code?d.semanticTokenColors[role==='constant'?'variable.readonly':role]:style.syntax[role].color
    has(actual,c[k],port+' '+role)
  }
}

export function compile(port,modes){
  ensure(validID(port)&&ports().includes(port),'Unknown port: '+port)
  const folder=pathFor('ports',port)
  const files=fs.readdirSync(folder).filter(f=>/^theme\.[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(f))
  ensure(files.length===1,'Expected one theme.<extension> in ports/'+port)
  const tpl=fs.readFileSync(pathFor('ports',port+'/'+files[0]),'utf8')
  ensure(tpl.includes('{{'),'Expected template variables in '+port)
  ensure(!/#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/i.test(tpl),'Replace literal colors with token names in '+port)
  const output=new Map(), zed=[], themes=[]
  const zedTokens=port==='zed'?JSON.parse(text('ports/zed/tokens.json')):null
  for(const v of modes){
    let mode=v
    if(zedTokens){
      // Keep the original UI accent when Zed overrides the syntax tint.
      const colors={...v.colors,'zed.constantAccent':v.colors['syntax.constant']}
      for(const [key,color] of Object.entries(zedTokens[v.id])){
        ensure((key.startsWith('zed.')||key==='syntax.constant') && isHex(color),'Invalid Zed token: '+key)
        colors[key]=color
      }
      mode={...v,colors}
    }
    const body=render(tpl,mode)
    if(!primary.includes(port)){
      if(files[0].endsWith('.json'))JSON.parse(body)
      output.set('silkleaf-'+v.id+files[0].slice(5),body)
      continue
    }
    const obj=JSON.parse(body)
    validate(port,mode,obj)
    if(port==='vscode'){
      const file='themes/silkleaf-'+v.id+'.json'
      themes.push({label:v.name,uiTheme:v.appearance==='light'?'vs':'vs-dark',path:'./'+file})
      output.set(file,json(obj))
    } else if(port==='zed')zed.push(obj)
    else output.set(v.name+'.itermcolors',plist(obj))
  }
  if(port==='vscode'){
    ensure(validID(config.publisher)&&validID(config.extension),'Invalid VS Code publisher or extension ID')
    const extension={name:config.extension,displayName:'Silkleaf',version:pkg.version,publisher:config.publisher,
      description:'A bamboo grove from morning to moonlight. Includes Glow, Blush and Hush.',
      engines:{vscode:config.vscode},categories:['Themes'],keywords:['silkleaf','bamboo','theme','light','dark'],
      repository:{type:'git',url:'https://github.com/trucht/silkleaf.git'},
      homepage:'https://github.com/trucht/silkleaf#readme',
      bugs:{url:'https://github.com/trucht/silkleaf/issues'},
      galleryBanner:{color:modes.find(v=>v.id==='hush').colors['background.base'],theme:'dark'},
      files:['themes/*.json','icon.png','README.md'],icon:'icon.png',contributes:{themes}}
    output.set('package.json',json(extension))
    output.set('README.md',text('ports/vscode/README.md'))
    output.set('icon.png',read('assets/icon.png'))
    output.set(vsixName,vsix(extension,output))
  }
  if(port==='zed')output.set('silkleaf.json',json({$schema:'https://zed.dev/schema/themes/v0.2.0.json',
    name:'Silkleaf',author:config.author,themes:zed}))
  return new Map([...output].map(([path,body])=>[port+'/'+path,body]))
}
