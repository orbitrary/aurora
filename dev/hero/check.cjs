/* Read-only integrity checks. */
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const rows = JSON.parse(read('dev/catalog/hero.json'))
const ids = new Set()
const files = new Set()
const shapes = new Set()
for (const row of rows) {
  assert(/^[a-z0-9-]+$/.test(row.id) && !ids.has(row.id), row.id)
  assert(row.title && row.alt && row.category && row.title_de && row.alt_de && row.category_de, row.id)
  ids.add(row.id)
  for (const [mode, file] of [['light', row.path], ['dark', row.dark]]) {
    assert(file.endsWith('-'+mode+'.svg') && /^images\/hero\/[a-z0-9-]+\/[a-z0-9-]+\.svg$/.test(file), file)
    assert(!files.has(file), file)
    files.add(file)
    const source = read(file)
    assert(source.includes('viewBox="0 0 1200 440"') && source.includes('aria-label="') && source.includes('<title>'), file)
    assert(!/NaN|undefined/.test(source) && !/<script|<image|<foreignObject|href=|\son\w+=|url\(/i.test(source), file)
    for (const role of ['primary','accent','background-secondary']) assert(source.includes('--orb-'+role+','), file+' · '+role)
    assert(source.includes('.hero-motion [data-orb-hero=') && source.includes('@media screen and (prefers-reduced-motion:no-preference)') && source.includes('@keyframes '), file)
    if(mode === 'light') {
      const signature = source.match(/<(?:rect|path|circle|ellipse|line|polygon|g)\b[^>]*>/g).join('').replace(/ (?:data-[\w-]+|fill|stroke|opacity)="[^"]*"/g,'')
      assert(!shapes.has(signature), 'Identical drawing in '+file)
      shapes.add(signature)
    }
  }
}
assert(ids.size, 'Empty panorama collection')
// An unregistered drawing would otherwise leave the previous scene in place.
const {load} = require('./plates/compose.cjs')
for (const file of fs.readdirSync(path.join(__dirname, 'plates'))) {
  if (!file.endsWith('.art')) continue
  const family = path.basename(file, '.art')
  const plates = load(family)
  assert(plates.size, 'Empty drawing file ' + file)
  for (const slug of plates.keys()) {
    assert(files.has('images/hero/' + family + '/' + slug + '-light.svg'), 'Unknown plate ' + family + '-' + slug)
  }
}
console.log(ids.size+' distinct compositions · '+files.size+' SVGs in the catalogue')
