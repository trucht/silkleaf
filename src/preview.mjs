import {read,xml,pkg,text,ensure} from './common.mjs'
import {ANSI} from './tokens.mjs'

function image(asset){
  return 'data:image/png;base64,'+read((asset.endsWith('-bamboo')?'assets/':'docs/grove/')+asset+'.png').toString('base64')
}

function editor(c){
  const token=(role,s)=>'<span style="color:'+c['syntax.'+role]+'">'+xml(s)+'</span>'
  const kw=s=>token('keyword',s),fn=s=>token('function',s),param=s=>token('parameter',s),
    op=s=>token('operator',s),type=s=>token('type',s),num=s=>token('number',s)
  const limit=token('constant','LIMIT'),rows=param('rows')
  const lines=[
    token('comment','// Morning in the grove'),
    kw('type')+' '+type('Row')+' '+op('=')+' { '+token('property','name')+': '+type('string')+' }',
    kw('const')+' '+limit+' '+op('=')+' '+num('12'),
    '',
    kw('export function')+' '+fn('format')+'('+rows+': '+type('Row')+'[]) {',
    '  '+kw('return')+' '+rows,
    '    .'+fn('slice')+'('+num('0')+', '+limit+')',
    '    .'+fn('map')+'('+param('row')+' '+op('=>')+' '+param('row')+'.'+token('property','name')+')',
    '    .'+fn('join')+'('+token('string','", "')+')',
    '}'
  ]
  // Keep the highlighted example in sync with the plain file in the Mac bundle.
  const code=lines.join('\n')
  ensure(xml(text('examples/grove.ts').trimEnd())===code.replace(/<[^>]+>/g,''),'The preview no longer matches grove.ts.')
  return '<pre>'+code+'</pre>'
}
function card(v){
  const c=v.colors
  const art='<img alt="" class="scene" src="'+image(v.id)+'">'
  const swatches=ANSI.map((key,i)=>`<span title="ANSI ${i} · ${key} · ${c['ansi.'+key]}" style="background:${c['ansi.'+key]}"></span>`).join('')
  const diff=[['added','+','leaves.ts'],['modified','~','grove.ts'],['deleted','−','winter.ts']].map(([key,s,file])=>
    `<div style="background:${c['git.'+key+'Bg']};color:${c['git.'+key]}">${s} ${file}</div>`).join('')
  const chips=['bamboo','silk','sunlight','ribbon'].map(key=>`<div style="background:${c['identity.'+key]};color:${key==='ribbon'?c['identity.onRibbon']:c['background.base']}">${key}</div>`).join('')
  return `<article style="background:${c['background.base']};color:${c['text.primary']};--line:${c['background.border']};--muted:${c['text.muted']};--bar:${c['background.surface']}">
  <header><img alt="" width="48" height="48" src="${image(v.id+'-bamboo')}"><h2>${v.title}</h2><code>${c['background.base']}</code></header>
  ${art}
  <div class="chips">${chips}</div>
  <div class="label"><span>grove.ts</span><span>TypeScript</span></div>
  ${editor(c)}
  <div class="label"><span>Git</span><span>Changes</span></div>
  <div class="changes">${diff}</div>
  <div class="label"><span>Terminal</span><span>ANSI 0–15</span></div>
  <div class="terminal"><div><b style="color:${c['ansi.green']}">❯</b> git status --short</div>
    <div><span style="color:${c['ansi.yellow']}"> M</span> grove.ts</div>
    <div><b style="color:${c['ansi.green']}">❯</b> <span style="background:${c['interaction.cursor']};color:${c['interaction.onAccent']}">&nbsp;</span></div>
    <div class="ansi">${swatches}</div>
  </div>
  </article>`
}

function rows(modes){
  const first=modes[0]
  return Object.keys(first.colors).map(key=>{
    const cells=modes.map(v=>{
      const color=v.colors[key]
      return `<td><button data-hex="${color}" aria-label="Copy ${v.title} ${key} ${color}"><i style="background:${color}"></i>${color}</button></td>`
    }).join('')
    return `<tr><th scope="row"><code>${key}</code><small>${xml(first.notes[key])}</small></th>${cells}</tr>`
  }).join('\n')
}
export function preview(modes){
  const count=Object.keys(modes[0].colors).length
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Silkleaf · Sprout ${pkg.version}</title>
<style>${text('src/preview.css')}</style></head>
<body><main>
<div class="brand"><h1>Silkleaf</h1><span>Sprout · v${pkg.version}</span><a href="#colors">Explore ${count} tokens ↓</a></div>
<section class="cards" aria-label="Theme comparison">${modes.map(card).join('')}</section>
<p class="note">These samples show the selected color roles. Language servers and terminal settings can affect the colors in your apps.</p>
<section id="colors"><div class="toolbar"><h2>Color tokens</h2><label>Filter <input id="search" type="search" placeholder="Keyword, HEX or role"></label></div>
<p>Choose a color to copy its HEX value. <span id="count" role="status">${count} of ${count} roles</span></p>
<div class="table-wrap"><table><thead><tr><th scope="col">Role</th>${modes.map(v=>'<th scope="col">'+v.title+'</th>').join('')}</tr></thead><tbody>${rows(modes)}</tbody></table></div>
</section><div role="status" id="toast"></div>
</main>
<script>${text('src/preview.js')}</script></body></html>\n`
}
