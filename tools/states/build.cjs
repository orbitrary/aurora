// Standalone generator, no build-time dependencies beyond Node.js.
const fs=require('node:fs'),path=require('node:path')
const rows=require('./content.json')
const {marks,ink,a,b,p,mist,paint,line,field,rect,dot,place,star}=require('./marks.cjs')
const output=path.resolve(__dirname,'../..')
const colors={[ink]:'text-primary',[a]:'primary',[b]:'accent',[p]:'background-primary',[mist]:'background-secondary'}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const bind=s=>s.replace(/<(path|circle|rect|ellipse) [^>]+\/>/g,tag=>{
 const styles=[...tag.matchAll(/(stroke|fill)="(#[\dA-F]{6})"/g)].map(([,attr,hex])=>{
  const key=colors[hex]
  if(!key)throw Error('Missing color '+hex)
  return attr+':var(--orb-'+key+',var(--color-'+key+','+hex+'))'
 })
 return styles.length?tag.slice(0,-2)+' style="'+styles.join(';')+'"/>':tag
})
const translucent=(alpha,g)=>'<g opacity="'+alpha+'">'+g+'</g>'
// Asymmetric veils define the family. Detached trails on one edge and a small star cluster give each group its bearing.
const veils=[
 ['M-119 23C-100-12-79-14-55-39Q-20-72 26-44Q42-32 81-47C158-70 118-10 85-3C46 6 55 38 6 51C-32 61-61 36-92 45Q-139 58-119 23Z',
 'M-117 51Q-91 19-62 24T4-7Q52-69 99-26C72-27 56-3 40 14C3 52-55 21-117 51Z',
 'M-100-25Q-69-66-31-59M69 40Q91 32 102 11'],
 ['M-129 28C-106 33-95 4-81-13C-42-62-21-19 18-46C59-74 90-18 126-37Q115 1 77 9C20 22 17 63-17 55C-69 40-72 76-129 28Z',
 'M-117 6C-70-46-47 6-10-12C61-46 60-16 99-36C90-5 60-18 7 11Q-29 31-63 7Q-88-10-117 6Z',
 'M-109 52Q-60 75-36 60M39-56Q67-52 82-41'],
 ['M-128-15C-92-51-77-38-39-22Q-7-10 28-45C48-66 89-58 106-45Q143-16 106 9C77 30 55 20 34 31C-22 61-93 54-119 15Z',
 'M-112-18Q-79-25-57-10C-4 26 34-56 109-25C78-19 62 12 26 14Q-39 24-112-18Z',
 'M-88 30Q-64 58-9 58M23-52L55-63'],
 ['M-117 41C-130-9-64-37-25-29C43-14 80-78 110-51C151-17 78-22 76 7Q70 62 17 41C-42 17-103 91-117 41Z',
 'M-110 54Q-99 4-46 7C15 9 2-26 83-38Q38-21 27 3C10 38-42 11-110 54Z',
 'M-125 21Q-117-13-86-27M25 51Q67 70 87 28'],
 ['M-121-11C-101-49-69-40-26-52Q14-63 51-27C84 5 124-19 121 3C112 52 68 23 43 40C-15 80-25 46-61 43C-119 38-138 17-121-11Z',
 'M-123-22C-67-18-66 25-32 8Q6-12 44-1Q75 11 109-2C66 31 33-1-8 22Q-78 59-123-22Z',
 'M-97-55L-66-57M59 44Q94 45 119 23'],
 ['M-126-36Q-73-62-17-23C14 0 42-16 54-36C99-87 145-21 112-3C54 22 73 81 30 59C-23 27-32 54-67 29Q-97 7-126-36Z',
 'M-94-31C-63-28-63-42-26-21Q8-2 28-24T102-47Q58-33 29 1C-11 38-48-16-94-31Z',
 'M-99-9Q-82 29-46 46M21 39Q75 78 88 34']
]
function fieldFor(i){
 const [back,belt,trails]=veils[i%veils.length]
 const isMirrored=(i%3===1)
 const slant=[-5,1,7,-9,4,0,9,-3,8,-2,-1][i%11]
 const cloud=translucent(.12,field(back,a))+translucent(.12,field(belt,b))+
   translucent(.52,line(trails,a,1.9))
 const specks=star(-77+(i*11)%16,-38-(i*7)%21,9,ink)+star(84+(i*5)%18,23+(i*3)%23,7,b)+
   dot(67+(i*9)%21,-48+(i*3)%22,3,b)+dot(-80+(i*7)%14,49-(i*5)%22,2.4,a)+
   dot(-93-(i*3)%13,-7+(i*4)%19,2.3,a)
 return place(160,100,'<g transform="scale('+(isMirrored?-1:1)+' 1)">'+cloud+specks+'</g>',slant)
}
function draw(meta,i){
 const symbol=marks[meta.id]
 if(!symbol)throw Error('Missing symbol for '+meta.id)
 return bind('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+escape(meta.title)+'">\n'+
 '<g data-layer="veil">'+fieldFor(i)+'</g>\n<g data-layer="mark">'+place(160,100,symbol)+'</g>\n</svg>\n')
}
function write(file,text){
 const f=path.join(output,file)
 fs.mkdirSync(path.dirname(f),{recursive:true})
 fs.writeFileSync(f,text)
 return file
}
const ids=new Set()
const list=rows.map((entry,i)=>{
 if(!/^[a-z0-9-]+$/.test(entry.id)||ids.has(entry.id))throw Error(entry.id)
 ids.add(entry.id)
 return {...entry,path:write('assets/illustrations/states/'+entry.id+'.svg',draw(entry,i))}
})
write('catalog/states.json',JSON.stringify(list,null,2)+'\n')
console.log('Aurora · '+list.length+' states')
