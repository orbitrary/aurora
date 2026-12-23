// Static SVG attributes for publishing. Optional, scoped CSS when the art is embedded inline.
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const escape=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const motion={
 track:['transform:translate(5px,-1px)',15],
 glide:['transform:translate(6px,-3px)',17],
 drift:['transform:translate(-5px,3px)',17],
 rise:['transform:translateY(-3px)',24],
 lift:['transform:translateY(-5px)',14],
 wash:['transform:translateX(4px)',13],
 sail:['transform:translateX(-8px)',24],
 pulse:['opacity:.79',11],
 soft:['opacity:.93',12],
 wink:['opacity:.48',8],
 turn:['transform:rotate(3deg)',17,'50% 50%'],
 sway:['transform:rotate(1.7deg)',12,'50% 100%'],
 hang:['transform:rotate(-4deg)',12,'50% 0%'],
 pan:['transform:rotate(-8deg)',19,'50% 50%'],
 swing:['transform:rotate(5deg)',9,'50% 0%'],
 flicker:['transform:scale(1.07,.95)',7,'50% 100%'],
 expand:['transform:scale(1.04)',18,'50% 50%']
}
function write(file,text){
 const full=path.join(root,file)
 if(fs.existsSync(full)&&fs.readFileSync(full,'utf8')===text+'\n')return
 if(process.argv.includes('--check'))throw Error('Missing or outdated file: '+file)
 fs.mkdirSync(path.dirname(full),{recursive:true})
 fs.writeFileSync(full,text+'\n')
}
function collection(prefix,colors) {
 const rows=[]
 const at=process.argv.indexOf('--only')
 const only=at<0 ? null : process.argv[at+1]
 if(at>=0&&(!only||!/^[a-z0-9-]+$/.test(only)))throw Error('Use --only <existing-id>')
 const previous=only ? JSON.parse(fs.readFileSync(path.join(root,'catalog/hero.json'),'utf8')) : []
 const slot=only ? previous.findIndex(o=>o.id===only) : -1
 if(only&&slot<0)throw Error('Unknown panorama: '+only)
 function add(dir,slug,category,category_de,title,title_de,alt,alt_de,layer,action,draw){
  if(!/^[a-z0-9-]+$/.test(dir+slug))throw Error('Slug: '+slug)
  const id=dir+'-'+slug
  if(only&&id!==only)return
  if(rows.some(a=>a.id===id)||![category,category_de,title,title_de,alt,alt_de,layer,action].every(x=>x))throw Error(id)
  const file='assets/hero/'+dir+'/'+slug
  const data={id,title,title_de,category,category_de,path:file+'-light.svg',dark:file+'-dark.svg',alt,alt_de}
  if(only&&(data.path!==previous[slot].path||data.dark!==previous[slot].dark))throw Error('Changed asset path: '+id)
  for(const dark of [false,true]){
   const key=id+'-'+(dark?'dark':'light')
   const scope='[data-orb-hero="'+key+'"]'
   const map=colors[+dark]
   const styles=new Set()
   const body=draw(dark).replace(/(fill|stroke)="(#[\dA-F]{6})"/gi,(m,k,raw)=>{
    const token=map[raw.toUpperCase()]
    if(!token)return m
    styles.add(scope+' [data-'+k+'="'+token+'"]{'+k+':var(--orb-'+token+','+raw+')}') 
    return m+' data-'+k+'="'+token+'"'
   })
   if(!body||/undefined|NaN|Infinity|<script|<image|<svg/.test(body)||!body.includes('data-layer="'+layer+'"'))throw Error(key+' motion '+layer)
   const [effect,time,origin]=motion[action]||[]
   if(!effect)throw Error(action)
   const tag=prefix+'-'+key+'-'+action
   const rule=(origin?'transform-box:fill-box;transform-origin:'+origin+';':'')+'animation:'+tag+' '+time+'s ease-in-out infinite'
   const style='<style>\n@supports (color: var(--orb-test)) {\n'+[...styles].join('\n')+'\n}\n'+
    '@media screen and (prefers-reduced-motion:no-preference){\n'+
    '@keyframes '+tag+'{50%{'+effect+'}}\n'+
    '.hero-motion '+scope+' [data-layer="'+layer+'"]{'+rule+'}\n}\n</style>\n'
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="440" viewBox="0 0 1200 440" role="img" aria-label="'+escape(alt)+'"><title>'+escape(title)+'</title>\n'+style+'<g data-orb-hero="'+key+'">\n'+body+'\n</g>\n</svg>'
   write(dark?data.dark:data.path,svg)
  }
  rows.push(data)
 }
 return {add,save(){
  if(only){
   if(rows.length!==1)throw Error('Expected one drawing for '+only)
   previous[slot]=rows[0]
   write('catalog/hero.json',JSON.stringify(previous,null,2))
   console.log(only+' · one panorama, both modes')
   return
  }
  if(rows.length<150)throw Error(rows.length)
  write('catalog/hero.json',JSON.stringify(rows,null,2))
  console.log(rows.length+' hero scenes · '+2*rows.length+' SVGs')
 }}
}
module.exports=collection
