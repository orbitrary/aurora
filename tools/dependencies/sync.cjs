// Copy the runtime scripts, WOFF2 webfonts and licence notices from the locked npm tree.
const fs=require('node:fs'),path=require('node:path')
process.chdir(path.resolve(__dirname,'../..'))
const copy=(from,to)=>{fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to)}
const read=f=>fs.readFileSync(f,'utf8')
const write=(f,s)=>fs.writeFileSync(f,s)
const deps=JSON.parse(read('catalog/dependencies.json'))
for(const id in deps)if(JSON.parse(read('node_modules/'+id+'/package.json')).version!==deps[id].version)throw Error(id)
copy('node_modules/@alpinejs/csp/dist/cdn.min.js','js/vendor/alpine.csp.min.js')
copy('node_modules/htmx.org/dist/htmx.min.js','js/vendor/htmx.min.js')
const dest='assets/fonts/'
const {packages,standalone,emojiRange}=require('./fonts.cjs')
let imports=''
for(const [folder,items] of Object.entries(packages)){
 const target=dest+folder+'/'
 let css=''
 for(const slug of items){
  const prefix=Object.keys(deps).find(id=>id.endsWith('/'+slug))
  if(!prefix)throw Error('Missing Fontsource package: '+slug)
  const src='node_modules/'+prefix+'/'
  if(JSON.parse(read(src+'package.json')).license!=='OFL-1.1')throw Error('Expected OFL-1.1: '+slug)
  // Fontsource 5.3.4 subsets contain only SVG glyphs. The complete face also includes COLRv1.
  const color=slug==='noto-color-emoji'
  const styles=prefix.includes('variable')?['wght','wght-italic']:['400','400-italic','700','700-italic']
  const selections=color?['emoji-400']:styles
  copy(src+'LICENSE',target+slug+'.LICENSE.txt')
  for(const name of selections){
   const file=src+name+'.css'
   if(!fs.existsSync(file))continue
   for(const block of read(file).match(/@font-face\s*\{[^}]+\}/g)||[]){
    const match=block.match(/url\((?:['"])?\.\/files\/([a-z0-9-]+\.woff2)/)
    if(!match||(!slug.includes('emoji')&&!match[1].includes('-latin-')))continue
    copy(src+'files/'+match[1],target+match[1])
    const face=block.replaceAll(" Variable'","'").replace(/src:[^;]+;/,'src: url("./'+match[1]+'") format("woff2");')
    css+=(color?face.replace('}', '  unicode-range: '+emojiRange+';\n}'):face)+'\n'
   }
  }
  if(!css.includes(slug+'-'))throw Error(slug)
 }
 write(target+folder+'.css',css)
 imports+="@import './"+folder+"/"+folder+".css';\n"
}
for(const {family,folder} of standalone){
 const sheet=`${folder}/${folder}.css`
 write(dest+sheet,`@font-face {
  font-family: '${family}';
  font-style: normal;
  font-display: swap;
  font-weight: 400;
  src: url("./${folder}.woff2") format("woff2");
  unicode-range: ${emojiRange};
}
`)
 imports+="@import './"+sheet+"';\n"
}
const tabler='node_modules/@tabler/icons-webfont/'
const sheet=read(tabler+'dist/tabler-icons.min.css').replace(/\/\*# sourceMappingURL=[^*]*\*\//g,'')
for(const m of sheet.matchAll(/url\("\.\/fonts\/([^"?]+)(?:[^"]*)"\)/g)){
 if(!m[1].endsWith('.woff2'))throw Error('Unexpected Tabler font format: '+m[1])
 copy(tabler+'dist/fonts/'+m[1],dest+'tabler-icons/fonts/'+m[1])
}
copy(tabler+'LICENSE',dest+'tabler-icons/LICENSE.txt')
write(dest+'tabler-icons/tabler-icons.css',sheet)
write(dest+'core.css',imports)
write(dest+'fonts.css',imports+"@import './tabler-icons/tabler-icons.css';\n")
