// Edit basis.json and palettes.json. Use --check to compare the bundled exports.
const output = require('../output.cjs')
const {palette, roles, font, type, layout} = require('./basis.json')
const {text: families, emoji, emojiFaces} = require('../dependencies/fonts.cjs')
const all = {...palette, ...roles}
const banner = '/* Aurora · generated from tools/palette · put overrides in a separate file. */\n'
const write = (file, content) => output('css/'+file, banner+content+'\n')
const props = object => Object.entries(object).map(([k,v])=>'  --'+k+': '+v+';').join('\n')
const select = (sel,object) => sel+' {\n'+props(object)+'\n}\n'
function luminance(value){
 const rgb=value.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
}
let checked=0
function test(mode,fg,bg,min=4.5){
 const a=luminance(all[fg][mode]), b=luminance(all[bg][mode])
 const contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
 if(contrast<min)throw Error([mode,fg,bg,contrast.toFixed(2)].join(' / '))
 checked++
}
for(const mode of ['light','dark','print']){
 for(const key of Object.keys(all))if(!/^#[\da-f]{6}$/i.test(all[key][mode]))throw Error(key)
 for(const role of ['primary','secondary','tertiary','accent']){
  const bg='background-'+role
  for(const name of ['primary','secondary','tertiary','accent'])test(mode,'text-'+name,bg)
  for(const state of ['success','warning','error','info'])test(mode,state,bg)
  for(const outline of ['focus','control'])test(mode,outline,bg,3)
  test(mode,'on-'+role,role)
 }
}
console.log(checked+' colour pairs checked')
function colors(mode){
 const c={}
 for(const [key,value] of Object.entries(all)){
   c['orb-'+key]=value[mode]
   if(key in palette)for(const [tone,target] of [['lighter','white'],['darker','black']])
    c['orb-'+key+'-'+tone]='color-mix(in srgb, var(--orb-'+key+') 75%, '+target+')'
 }
 return c
}
function scale(mode){
 const t={}
 for(const [id,role] of Object.entries(type)){
   t['orb-size-'+id]=mode==='print'?role.pt+'pt':role.web
   t['orb-leading-'+id]=mode==='print'?(role.printLine??role.line):role.line
   t['orb-weight-'+id]=role.weight
   t['orb-tracking-'+id]=role.tracking
 }
 return t
}
const shared={'orb-font-emoji':JSON.stringify(emoji.noto)}
for(const [key,val] of Object.entries(font))shared['orb-font-'+key]=val
for(const [key,val] of Object.entries(layout))shared['orb-'+key]=val
const aliases={}
for(const key of Object.keys(all))for(const suffix of (key in palette?['','-lighter','-darker']:['']))
 aliases['color-'+key+suffix]='var(--orb-'+key+suffix+')'
for(const k in font)aliases['font-'+k]='var(--orb-font-'+k+')'
const textRoles={primary:'body',secondary:'label',tertiary:'caption',accent:'lead',special:'hero',prose:'prose'}
for(const [k,id] of Object.entries(textRoles))aliases['text-'+k]='var(--orb-size-'+id+')'
// The primary text face keeps ordinary digits. Emoji precede system and generic fallbacks.
let emojiRules=''
for(const [id,{family,formats}] of Object.entries(emojiFaces)){
 if(!formats)continue
 const test=formats.map(format=>'font-tech(color-'+format+')').join(' or ')
 const rule=select(':root[data-orb-emoji="'+id+'"]',{'orb-font-emoji':'"'+family+'", "'+emoji.noto+'"'})
 emojiRules+='@supports '+test+' {\n'+rule+'}\n'
}
write('parts/tokens.css',select(':root',{...shared,...scale('web'),...aliases})+emojiRules+
 '@media (prefers-reduced-motion: reduce) { :root { --orb-duration:0ms; } }')
write('parts/paper.css','@media print {\n'+select(':root[data-orb-theme].dark, :root[data-orb-theme], :root.dark, :root',{...colors('print'),...scale('print'),'orb-flow':'.85em','orb-measure':'75ch','orb-duration':'0ms'})+'}')
const short={'text-primary':'ink','text-secondary':'muted','text-tertiary':'subtle','text-accent':'link','background-primary':'canvas','background-secondary':'surface','background-tertiary':'inset','background-accent':'highlight'}
const tw={}
for(const key of Object.keys(all))for(const suffix of (key in palette?['','-lighter','-darker']:['']))
 tw['color-'+(short[key]??key)+suffix]='var(--orb-'+key+suffix+')'
for(const key of Object.keys(font))tw['font-'+key]='var(--orb-font-'+key+')'
for(const key of Object.keys(type)){
 const k='text-'+key
 tw[k]='var(--orb-size-'+key+')'
 tw[k+'--line-height']='var(--orb-leading-'+key+')'
 tw[k+'--font-weight']='var(--orb-weight-'+key+')'
 tw[k+'--letter-spacing']='var(--orb-tracking-'+key+')'
}
tw['radius-panel']='var(--orb-radius)'
tw['container-reading']='var(--orb-measure)'
write('parts/tailwind.css','@theme inline {\n'+props(tw)+'\n}')
const tags={title:'h1',section:'h2',subhead:'h3',lead:'.lead',quote:'blockquote',caption:'figcaption',code:'pre'}
let text=''
for(const [name,role] of Object.entries(type)){
 let sel='.orb-'+name
 if(name in tags)sel+=',\n.orb-prose :where('+tags[name]+'):not(:where(.not-prose,.not-prose *))'
 text+=sel+' {\n  font-family: var(--orb-font-'+role.font+');\n  font-size: var(--orb-size-'+name+');\n  line-height: var(--orb-leading-'+name+');\n  font-weight: var(--orb-weight-'+name+');\n  letter-spacing: var(--orb-tracking-'+name+');\n}\n'
}
for(const [id,family] of Object.entries(families)){
 const generic=['mono','jetbrains','pixels'].includes(id)?'monospace':
   ['noto-serif','serif','literata'].includes(id)?'serif':'sans-serif'
 const stack='"'+family+'", var(--orb-font-emoji), '+generic
 text+=select('.brand[data-logo-font="'+id+'"]',{'brand-face':stack})
 text+='[data-orb-font="'+id+'"] { font-family: '+stack+'; }\n'
}
for(const role of Object.keys(font)){
 text+='[data-orb-font="%'+role+'"] { font-family: var(--orb-font-'+role+'); }\n'
}
const colorsForText=Object.keys(aliases).filter(key=>key.startsWith('color-')).map(key=>key.slice(6))
output('catalog/color-roles.json',JSON.stringify(colorsForText,null,2)+'\n')
for(const role of colorsForText){
 text+='[data-orb-color="'+role+'"] { color: var(--color-'+role+'); }\n'
}
write('parts/type.css',text)


// Derive readable colours against every background in this palette.
const mix=(x,y,n)=>'#'+[1,3,5].map(i=>Math.round(parseInt(x.slice(i,i+2),16)*(1-n)+parseInt(y.slice(i,i+2),16)*n).toString(16).padStart(2,'0')).join('')
const ratio=(x,y)=>{const a=luminance(x),b=luminance(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
const palettes=require('./palettes.json')
const variants={}
for(const [i,p] of palettes.entries()){
 const key=p.name.toLowerCase(), attr='[data-orb-theme="'+key+'"]'
 let content='@custom-variant '+key+' (&:where('+attr+', '+attr+' *));\n'
 variants[key]={}
 for(const [d,c] of p.farben.entries()){
  const mode=d?'dark':'light', vals=colors(mode), base={}
  const backgrounds=[c.w,c.b,c.g,mix(c.w,c.a,d?.14:.09)]
  const fit=(hex,min=4.5)=>{
   for(let step=0;step<=100;step++){
    const ink=mix(hex,c.t,step/100)
    if(backgrounds.every(bg=>ratio(ink,bg)>=min))return ink
   }
   throw Error('Insufficient contrast: '+key+' '+hex)
  }
  {
   Object.assign(base,{primary:c.p,secondary:c.q,tertiary:c.t,accent:c.a,
    'text-primary':c.t,'text-secondary':fit(c.q),'text-tertiary':fit(mix(c.q,c.w,.22)),'text-accent':fit(c.a),
    'background-primary':c.w,'background-secondary':c.b,'background-tertiary':c.g,'background-accent':backgrounds[3],
    border:mix(c.b,c.t,.2),control:fit(mix(c.b,c.t,.42),3),focus:fit(c.a,3),info:fit(c.a)})
   for(const k of ['success','warning','error'])base[k]=fit(vals['orb-'+k])
   for(const k of ['primary','secondary','tertiary','accent']){
    base['on-'+k]=[k==='primary'?c.on:c.w,'#FFFFFF','#0A1426','#000000'].find(hex=>ratio(hex,base[k])>=4.5)
    if(!base['on-'+k])throw Error(key+k)
   }
   for(const [k,v] of Object.entries(base))vals['orb-'+k]=v
  }
  variants[key][mode]=Object.fromEntries(Object.entries(vals).filter(([,v])=>v.startsWith('#')))
  content+=select(':root'+(i?attr:'')+(d?'.dark':''),vals)
 }
 write('themes/'+key+'.css',content)
}
output('catalog/colors.json',JSON.stringify(variants,null,2)+'\n')
