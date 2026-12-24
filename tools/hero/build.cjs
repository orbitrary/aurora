// Each drawing owns the whole canvas. Its motion target must be an untransformed group.
const fs=require('node:fs')
const path=require('node:path')
const {art,palettes}=require('./art.cjs')
const glintInk=require('./glint-ink.cjs')
const roles=['primary','accent','text-primary','background-secondary']
const library=require('./output.cjs')('aurora',palettes.map(values=>Object.fromEntries(roles.map((role,i)=>[values[i],role]))))
const categories=new Map()
function register(id,en,de,plates,nightPlates){
 for(const [z,[slug,title,title_de,description,description_de,shape,action,layer,seconds]] of plates.entries()){
  const night=nightPlates[z]
  if(night[0]!==slug||night[6]!==action||night[7]!==layer||night[8]!==seconds)throw Error(slug+' night mismatch')
  library.add(id,slug,en,de,title,title_de,description,description_de,layer,action,dark=>dark?night[5]:shape,seconds)
 }
}
for(const collection of ['light','voyage','wild','diagrams','horizons']){
 const scenes=require('./'+collection+'.cjs')
 const [day,night]=[false,true].map(dark=>scenes(art(dark)))
 for(const [j,[id,en,de,plates]] of day.entries()){
  categories.set(id,[en,de])
  register(id,en,de,plates,night[j][3])
 }
}
// Append the glint series in category order without moving existing catalogue entries.
const sources=new Set(fs.readdirSync(path.join(__dirname,'scenes')).filter(file=>file.endsWith('.cjs')))
const inks=[false,true].map(dark=>glintInk(art(dark)))
for(const [id,[en,de]] of categories){
 if(!sources.delete(id+'.cjs'))continue
 const draw=require('./scenes/'+id+'.cjs')
 register(id,en,de,...inks.map(draw))
}
if(sources.size)throw Error('Unknown panorama series: '+[...sources].join(', '))
library.save()
