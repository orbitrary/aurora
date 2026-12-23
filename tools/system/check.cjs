const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
process.chdir(path.join(__dirname,'../..'))
const read=f=>fs.readFileSync(f,'utf8')
const painted=new Set()
{
 const child=process.argv.includes('--child')
 const root=child?'../comet':'.'
 if(child&&!fs.existsSync(root+'/comet.yaml'))throw Error('Expected the Comet theme at ../comet')
 const sets={hero:150,illustrations:200,states:50,...(child?{poses:50,identities:50}:{icons:210})}
 for(const [set,n] of Object.entries(sets)){
  const list=JSON.parse(read(root+'/catalog/'+set+'.json'))
  const ids=new Set()
  assert(list.length>=n,set)
  const files=new Set()
  for(const item of list){
   assert(!ids.has(item.id)&&item.id&&item.title&&item.title_de,set+' '+item.id)
   ids.add(item.id)
   const check=['path']
   if(['hero','identities'].includes(set))check.push('dark')
   if(set==='identities')check.push('illustration')
   if(child&&set==='states')check.push('comet','static')
   if(set==='poses')check.push('static')
   for(const role of check){
    const rel=item[role]
    assert(rel.startsWith('assets/')&&!rel.includes('..')&&!files.has(rel),String(rel))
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
  console.log(root,set,ids.size,'entries',files.size,'references')
 }
 const sheet=read(root+'/build/css/site.css')
 assert(!/(?:@import|url\()\s*["']?(?:https?:)?\/\//i.test(sheet))
 assert(sheet.includes('--orb-background-primary')&&sheet.includes('.hero-media')&&!sheet.includes('.motion-button')&&sheet.includes('.orb-wrap'))
 const colors=JSON.parse(read(root+'/catalog/colors.json'))
 for(const [name,color] of Object.entries(colors)){
  assert(read(root+'/css/themes/'+name+'.css').includes('@custom-variant '+name))
  for(const scheme of ['light','dark']){
   for(const role of ['primary','secondary','tertiary','accent']){
    for(const prefix of ['','text-','background-'])assert(/^#[0-9a-f]{6}$/i.test(color[scheme]['orb-'+prefix+role]))
   }
  }
 }
}
for(const file of fs.readdirSync('assets/fonts',{recursive:true}).filter(x=>x.endsWith('.css'))){
 const p=path.join('assets/fonts',file)
 for(const [,url]of read(p).matchAll(/(?:@import\s+|url\()(['"]?[^'")\s;]+)/g)){
  const asset=url.replace(/^["']/,'').split('?')[0]
  assert(fs.existsSync(path.resolve(path.dirname(p),asset)),p+' '+asset)
 }
}
const js=read('js/site.js')
assert(js.includes("Alpine.data('navigation'")&&fs.existsSync('js/vendor/alpine.csp.min.js'))
assert(!read('templates/partials/header.html.twig').includes('data-select-palette'))
console.log('OK · local fonts, CSS, JS and '+painted.size+' indexed SVG files')
