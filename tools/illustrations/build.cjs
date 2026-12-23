// Aufruf im Theme-Verzeichnis mit node tools/illustrations/build.cjs [--check]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {draw} = require('./nebula.cjs')
const root = path.resolve(__dirname, '../..')
const groups = fs.readdirSync(__dirname).filter(s=>/^\d\d-[-a-z]+\.cjs$/.test(s)).sort()
const catalog = []
const files = new Map()
const ids = new Set()
const shapes = new Set()
const labels = new Set()
const slugPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

// Erst alles prüfen. Eine fehlerhafte neue Form lässt den letzten Satz unberührt.
for (const file of groups) {
  const [category, category_de, items] = require('./'+file)
  const topic = file.slice(3, -4)
  if (!slugPattern.test(topic) || !category || !items.length) throw Error('Invalid series: '+file)
  for (const item of items) {
    const [slug, title, title_de, track, shape, rotation=0, zoom=1] = item
    const id = topic+'-'+slug
    if (!slugPattern.test(slug) || ids.has(id) || !title || !title_de || !category_de || labels.has(title)) throw Error('Verify labels: '+id)
    if (!Number.isInteger(track) || track<0 || track>19) throw Error('Invalid nebula: '+id)
    if (!Number.isFinite(rotation) || !Number.isFinite(zoom) || zoom<=0) throw Error('Invalid transform: '+id)
    if (!shape || shapes.has(shape)) throw Error('Missing or duplicate artwork: '+id)
    const svg = draw([slug,title,track,shape,rotation,zoom])
    if (/(?:undefined|NaN|null|Infinity)/.test(svg)) throw Error('Check drawing: '+id)
    const rel = 'assets/illustrations/'+topic+'/'+slug+'.svg'
    files.set(rel,svg)
    catalog.push({id,title,title_de,category,category_de,path:rel})
    ids.add(id)
    labels.add(title)
    shapes.add(shape)
  }
}
files.set('catalog/illustrations.json', JSON.stringify(catalog,null,2)+'\n')

const check = process.argv.includes('--check')
const differences = []
for (const [rel,content] of files) {
  const target = path.join(root,rel)
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target,'utf8')!==content) differences.push(rel)
  } else {
    fs.mkdirSync(path.dirname(target),{recursive:true})
    fs.writeFileSync(target,content)
  }
}
if (differences.length) {
  console.error('Missing or outdated outputs:\n'+differences.join('\n'))
  process.exitCode = 1
} else {
  console.log(catalog.length+' illustrations in '+groups.length+' series '+(check?'verified':'written'))
}
