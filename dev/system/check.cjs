const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const {child, root, parent, theme} = require('./target.cjs')()
process.chdir(parent)
const read=f=>fs.readFileSync(f,'utf8')
const painted=new Set()
{
 const sets=theme.collections
 for(const set of sets){
  const list=JSON.parse(read(root+'/dev/catalog/'+set+'.json'))
  const ids=new Set()
  assert(Array.isArray(list)&&list.length,'Empty catalogue: '+set)
  const files=new Set()
  for(const item of list){
   assert(!ids.has(item.id)&&item.id&&item.title&&item.title_de,set+' '+item.id)
   ids.add(item.id)
   const check=['path']
   if(['hero','identities'].includes(set))check.push('dark')
   if(set==='identities')check.push('illustration')
   if(child&&theme.styles.mascot&&set==='states')check.push(theme.id)
   for(const role of check){
    const rel=item[role]
    assert((rel.startsWith('assets/')||rel.startsWith('images/hero/'))&&!rel.includes('..')&&!files.has(rel),String(rel))
    const s=read(root+'/'+rel)
    assert(/^<svg\b/.test(s.trim())&&s.includes('</svg>')&&!/<script|(?:href|src)="(?!#)/i.test(s),rel)
    if(set==='hero')assert(s.includes('.hero-motion ')&&s.includes('prefers-reduced-motion'),rel)
    if(set!=='identities'){
     assert(!painted.has(rel),'Duplicate file '+rel)
     painted.add(rel)
    }
    files.add(rel)
   }
  }
  console.log(theme.id,set,ids.size,'entries',files.size,'references')
 }
 execFileSync(process.execPath, [path.join(parent, 'dev/system/generate.cjs'), '--check', ...(child ? ['--child'] : [])], {cwd:root, stdio:'inherit'})
 const sheet=read(root+'/build/css/site.css')
 assert(!/(?:@import|url\()\s*["']?(?:https?:)?\/\//i.test(sheet))
 assert(sheet.includes('--orb-background-primary')&&sheet.includes('.hero-media')&&!sheet.includes('.motion-button')&&sheet.includes('.orb-wrap'))
 const colors=JSON.parse(read(root+'/dev/catalog/colors.json'))
 for(const [name,color] of Object.entries(colors)){
  assert(read(root+'/css/themes/'+name+'.css').includes('@custom-variant '+name))
  for(const scheme of ['light','dark']){
   for(const role of ['primary','secondary','tertiary','accent']){
    for(const prefix of ['','text-','background-'])assert(/^#[0-9a-f]{6}$/i.test(color[scheme]['orb-'+prefix+role]))
   }
  }
 }
}
const fontFiles=fs.readdirSync('assets/fonts',{recursive:true})
for(const file of fontFiles)assert(!/\.(?:ttf|otf|woff|eot)$/i.test(file),'Expected WOFF2 webfonts only: '+file)
for(const file of fontFiles.filter(x=>x.endsWith('.css'))){
 const p=path.join('assets/fonts',file)
 for(const [,url]of read(p).matchAll(/(?:@import\s+|url\()(['"]?[^'")\s;]+)/g)){
  const asset=url.replace(/^["']/,'').split('?')[0]
  assert(fs.existsSync(path.resolve(path.dirname(p),asset)),p+' '+asset)
 }
}
const {text,emoji,emojiFaces,emojiRange,standalone}=require('../dependencies/fonts.cjs')
const noto=read('assets/fonts/Noto/Noto.css').split('@font-face').filter(block=>block.includes("'"+emoji.color+"'"))
assert.equal(noto.length,1,'Noto Color Emoji needs one face with alternative sources')
assert(noto[0].includes('unicode-range: '+emojiRange+';'),'Unexpected Noto Color Emoji range')
const formats=[...noto[0].matchAll(/format\("woff2"\) tech\(color-([^)]+)\)/g)].map(match=>match[1])
assert.deepEqual(formats,emojiFaces.color.formats,'Unexpected Noto Color Emoji sources or order')
const imports=read('assets/fonts/fonts.css')
const tabler='tabler-icons/tabler-icons.css'
assert(imports.includes("'./"+tabler+"'"),'Missing Tabler icon stylesheet')
const icons=read('assets/fonts/'+tabler)
assert(icons.includes('@font-face')&&/\.ti-[a-z0-9-]+:before\{content:/.test(icons),'Missing Tabler font or icon classes')
const faces=new Set()
for(const [,file] of imports.matchAll(/@import '\.\/([^']+)'/g)){
 if(file===tabler)continue
 const sheet=read('assets/fonts/'+file)
 assert(/SIL Open Font License[^\n]*1\.1/i.test(read('assets/fonts/'+path.dirname(file)+'/OFL.txt')),file)
 for(const [,name] of sheet.matchAll(/font-family: '([^']+)'/g))faces.add(name)
}
assert.deepEqual(faces,new Set([...Object.values(text),...Object.values(emoji)]))
for(const file of fontFiles.filter(file=>file.endsWith('.woff2'))){
 const bytes=fs.readFileSync(path.join('assets/fonts',file))
 assert.equal(bytes.toString('ascii',0,4),'wOF2',file)
}
for(const {folder,sha256} of standalone){
 const file=path.join('assets/fonts',folder,folder+'.woff2')
 const digest=require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')
 assert.equal(digest,sha256,file)
}
for(const file of ['components','course','docs-navigation','editor-color','editor-tabler','site','mode','svg-motion']){
 execFileSync(process.execPath,['--check','js/'+file+'.js'])
}
execFileSync(process.execPath, ['--check', 'admin-next/fields/orb-artwork.js'])
assert(fs.existsSync('js/vendor/htmx.min.js'))
const js=read('js/site.js')
assert(js.includes("Alpine.data('navigation'")&&fs.existsSync('js/vendor/alpine.csp.min.js'))
assert(!read('templates/partials/header.html.twig').includes('data-select-palette'))
console.log('OK · local fonts, CSS, JS and '+painted.size+' indexed SVG files')
