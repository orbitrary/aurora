// Each drawing owns the whole canvas. Its motion target must be an untransformed group.
const {art,palettes}=require('./art.cjs')
const roles=['primary','accent','text-primary','background-secondary']
const library=require('./output.cjs')('aurora',palettes.map(values=>Object.fromEntries(roles.map((role,i)=>[values[i],role]))))
for(const collection of ['light','voyage','wild','diagrams','horizons']){
 const scenes=require('./'+collection+'.cjs')
 const byMode=[false,true].map(dark=>scenes(art(dark)))
 for(const [j,[id,en,de,plates]] of byMode[0].entries()){
  for(const [z,[slug,title,title_de,description,description_de,shape,action,layer]] of plates.entries()){
   const night=byMode[1][j][3][z]
   if(night[0]!==slug||night[6]!==action||night[7]!==layer)throw Error(slug+' night mismatch')
   library.add(id,slug,en,de,title,title_de,description,description_de,layer,action,dark=>dark?night[5]:shape)
  }
 }
}
library.save()
