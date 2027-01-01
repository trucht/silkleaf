import { text, writeSet, xml } from '../../src/common.mjs'
import { directory } from '../../src/zed-package.mjs'

// Render the TSX examples and the palette guide's HEX table from the shipped Zed theme.
const { themes } = JSON.parse(text(directory + '/themes/silkleaf.json'))
const roles = ['keyword', 'function', 'type', 'tag.component.jsx', 'attribute.jsx', 'number', 'string']

function preview({ name, style }) {
  const color = role => style.syntax[role].color
  const token = (role, value) => '<tspan fill="' + color(role) + '">' + xml(value) + '</tspan>'
  const sky = token('variable.parameter', 'sky')
  const prop = value => token('attribute.jsx', value) + token('operator', '=')
  const lines = [
    token('keyword', 'function') + ' ' + token('function', 'Grove') + '(' + sky + ': ' + token('type', 'Sky') + ') {',
    '  ' + token('keyword', 'return') + ' (',
    '    &lt;' + token('tag.component.jsx', 'Bamboo'),
    '      ' + prop('light') + '{' + sky + '.' + token('property', 'light') + '}',
    '      ' + prop('leaves') + '{' + token('number', '12') + '}',
    '      ' + prop('wind') + token('string', '"gentle"'),
    '    /&gt;',
    '  )',
    '}'
  ]
  const title = name.replace(/^Silkleaf /, '')
  const dots = roles.map((role, i) =>
    '<circle cx="' + (229 + 29*i) + '" cy="39" r="9" fill="' + color(role) + '"><title>' +
    role + ' ' + color(role) + '</title></circle>')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="448" height="428" viewBox="0 0 448 428" role="img">
  <title>${title} · TSX in Zed</title>
  <rect width="448" height="428" fill="${style['editor.background']}"/>
  <rect width="448" height="78" fill="${style['panel.background']}"/>
  <text x="25" y="52" font-family="Georgia,serif" font-size="40" font-style="italic" fill="${style.text}">${title}</text>
  ${dots.join('\n  ')}
  <rect y="166" width="448" height="34" fill="${style['editor.active_line.background']}"/>
  <g font-family="ui-monospace,Menlo,Consolas,'Liberation Mono',monospace" font-size="24" fill="${style['editor.foreground']}" xml:space="preserve">
    ${lines.map((line, i) => '<text x="24" y="' + (123 + 34*i) + '">' + line + '</text>').join('\n    ')}
  </g>
</svg>\n`
}

const rows = [
  ['Editor', 'editor.background'], ['Panel', 'panel.background'],
  ['Active line', 'editor.active_line.background'], ['Selected item', 'element.selected'],
  ['Text', 'editor.foreground'], ['Keyword', 'keyword'], ['Function', 'function'],
  ['Type', 'type'], ['JSX component', 'tag.component.jsx'], ['JSX prop', 'attribute.jsx'],
  ['Number', 'number'], ['String', 'string']
]
const table = rows.map(([label, role]) => {
  const cells = themes.map(({style}) => {
    const value = style.syntax[role]?.color ?? style[role]
    if (!value) throw new Error('Unknown Zed color: ' + role)
    return '`' + value + '`'
  })
  return '| ' + [label, ...cells].join(' | ') + ' |'
}).join('\n')
const palettePath = 'docs/PALETTE.md'
const readme = text(palettePath)
const body = /(?<=<!-- zed-colors -->\n)[\s\S]*?(?=\n<!-- end zed-colors -->)/
if (!body.test(readme)) throw new Error('Missing Zed palette markers')
const header = '| Role | ' + themes.map(t => t.name.replace(/^Silkleaf /, '')).join(' | ') + ' |\n| --- | --- | --- | --- |'
const files = themes.map(theme => ['docs/grove/' + theme.name.split(' ')[1].toLowerCase() + '.svg', preview(theme)])
files.push([palettePath, readme.replace(body, '\n' + header + '\n' + table + '\n')])
writeSet('.', files, process.argv.includes('--check'))
