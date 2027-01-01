// Render small, inspectable color samples. No screenshots or editor preferences are needed.
import {ensure,text,writeSet,xml} from '../src/common.mjs'
import {palette,ANSI} from '../src/tokens.mjs'
import {published} from '../src/ports.mjs'
import {generate} from '../src/builder.mjs'
import {download} from '../src/release.mjs'

const modes=palette()
const zed=JSON.parse(text('packages/zed/themes/silkleaf.json')).themes
const ports=published()
const rect=(y,width,height,fill,x=0)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`
const label=(x,y,color,value)=>`<text x="${x}" y="${y}" fill="${color}">${xml(value)}</text>`
function card(id,{title,colors:c},i){
  const bg=c['background.base'],fg=c['text.primary'],accent=c['identity.accent'],leaf=c['identity.bamboo']
  const line=(y,parts)=>'<text x="18" y="'+y+'" xml:space="preserve">'+parts.map(([fill,value])=>
    '<tspan fill="'+fill+'">'+xml(value)+'</tspan>').join('')+'</text>'
  const heading=rect(0,352,164,bg)+
    '<text x="18" y="38" fill="'+fg+'" font-family="Georgia, serif" font-style="italic" font-size="30">'+title+'</text>'
  let sample
  if(id==='iterm2'){
    sample=line(80,[[c['ansi.green'],'❯ '],[fg,'echo Silkleaf']])+
      ANSI.map((role,n)=>rect(n<8?100:125,35,20,c['ansi.'+role],18+40*(n%8))).join('')
  }else if(id==='tmux'){
    sample=label(18,85,fg,'~/grove')+rect(111,352,36,c['background.surface'])+
      rect(111,100,36,leaf)+label(18,135,bg,'0:code')+label(120,135,c['text.muted'],'1:shell')+
      label(271,135,c['syntax.type'],'17:00')
  }else if(id==='starship'){
    sample=line(99,[[accent,'~/grove '],[leaf,'main '],[c['syntax.number'],'! '],[leaf,'❯']])
  }else if(id==='fzf'){
    sample=line(78,[[accent,'> '],[fg,'leaf']])+rect(91,352,30,c['interaction.selection'])+
      line(112,[[c['syntax.constant'],'> '],[fg,'silk'],[c['syntax.number'],'leaf'],[fg,'.ts']])+
      line(140,[[leaf,'  leaf'],[fg,'.md']])
  }else if(id==='vscode'||id==='neovim'||id==='zed'){
    const component=zed[i].style.syntax['tag.component.jsx'].color
    const lua=id==='neovim'
    sample=line(80,[[c['syntax.keyword'],lua?'local ':'const '],[fg,'leaves = '],[c['syntax.number'],'12']])+
      (id==='zed'?line(120,[[fg,'<'],[component,'Bamboo '],[c['syntax.property'],'size'],[fg,'={leaves} />']]):
       line(120,[[c['syntax.function'],'grow'],[fg,'('],[c['syntax.string'],'"bamboo"'],[fg,', leaves)']]))
  }else{
    sample=label(18,90,fg,'Silkleaf')+label(18,129,accent,'Glow · Blush · Hush')
  }
  return '<g transform="translate('+i*360+' 0)">'+heading+sample+'</g>'
}
const files=[]
for(const p of ports){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1072" height="164" viewBox="0 0 1072 164" font-family="Menlo,Consolas,monospace" font-size="18">\n'+
    '<title>Silkleaf for '+xml(p.name)+' · Glow, Blush and Hush</title>\n'+modes.map((m,i)=>card(p.id,m,i)).join('\n')+'\n</svg>\n'
  files.push(['ports/'+p.id+'/preview.svg',svg])
}

// Offer the same three presets as the ZIP, without a second set of source colors.
for(const [path,data] of generate('iterm2').files){
  files.push(['ports/iterm2/presets/'+path.slice('iterm2/'.length),data])
}

// Group by what the reader uses. Preview builds have the same links as stable builds.
const categories=[
  ['Code editors', ['vscode','zed','neovim']],
  ['Terminal and shell', ['iterm2','tmux','starship','fzf']]
]
const descriptions={
  vscode:'Editor, sidebar and terminal',
  zed:'Editor, tabs and panels',
  neovim:'Editor and syntax highlighting',
  iterm2:'Terminal text, background and cursor',
  tmux:'Status bar and pane borders',
  starship:'Shell prompt and Git status',
  fzf:'Search matches and selection'
}
const remaining=new Map(ports.map(p=>[p.id,p]))
const groups=categories.map(([title,ids])=>{
  const members=ids.map(id=>remaining.get(id)).filter(Boolean)
  for(const p of members)remaining.delete(p.id)
  return [title,members]
}).filter(([,members])=>members.length)
if(remaining.size)groups.push(['Other apps',[...remaining.values()]])
const ordered=groups.flatMap(([,members])=>members)
const links=ordered.map(p=>'<a href="ports/'+p.id+'">'+xml(p.name)+'</a>')
const appList=links.length>1 ? links.slice(0,-1).join(', ')+' and '+links.at(-1) : links[0]

function directory(prefix){
  const rows=['<table>']
  for(const [section,members] of groups){
    rows.push('  <tr>',
      '    <th width="225" align="left">'+section+'</th>',
      '    <th width="405" align="left">What changes</th>',
      '    <th width="310" align="left">Get started</th>',
      '  </tr>')
    for(const p of members){
      const label=xml(p.name)
      const guide='<a href="'+prefix+p.id+'" title="Set up Silkleaf for '+label+'">Setup guide</a>'
      const asset='<a href="'+download+p.asset+'" title="Download Silkleaf for '+label+'">Download</a>'
      rows.push('  <tr>',
        '    <td><strong>'+label+'</strong>'+(p.status==='preview'?'<sup>*</sup>':'')+'</td>',
        '    <td>'+xml(descriptions[p.id]??'App colors')+'</td>',
        '    <td>'+guide+' · '+asset+'</td>',
        '  </tr>')
    }
  }
  rows.push('</table>')
  if(ordered.some(p=>p.status==='preview')){
    rows.push('','<sub>* These themes are ready to try. Colors may change as we test them.</sub>')
  }
  return rows.join('\n')
}

const samples=groups.map(([section,members])=>{
  const examples=members.map(p=>'**'+p.name+'**\n\n![Glow, Blush and Hush in '+p.name+'](ports/'+p.id+'/preview.svg)')
  return '<details>\n<summary>'+section+'</summary>\n\n'+examples.join('\n\n')+'\n\n</details>'
}).join('\n\n')

function replaceBlock(source,key,body){
  const start='<!-- '+key+' -->',end='<!-- end '+key+' -->'
  const from=source.indexOf(start),to=source.indexOf(end)
  ensure(from>=0 && to>from,'Missing '+key+' markers')
  return source.slice(0,from)+start+'\n\n'+body+'\n\n'+source.slice(to)
}
let home=replaceBlock(text('README.md'),'apps',directory('ports/'))
home=replaceBlock(home,'examples',samples)
home=replaceBlock(home,'intro','<p align="center">\n  <em>A bamboo grove at three times of day.</em><br>\n  Color themes for '+appList+'.\n</p>')
files.push(['README.md',home])
files.push(['ports/README.md',replaceBlock(text('ports/README.md'),'apps',directory(''))])
writeSet('.',files,process.argv.includes('--check'))
