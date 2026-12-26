'use strict'
const {P,L,C,E,R,star,pine,fleck}=require('./pen.cjs')
const motifs=require('./motifs.cjs')

// All coordinates here are in 600 × 220 drawing space. The base drawing uses
// the same inks as its neighbours, with a few local materials for night lighting.
const {art}=require('../art.cjs')
const glow=require('../glow-ink.cjs')
const landscape=require('../nature-ink.cjs')
const glint=require('../glint-ink.cjs')
function inkSet(key,dark){
 if(key!=='v')throw Error('Unknown palette '+key)
 const base=art(dark)
 const {deep:d,slate:s,violet:v,indigo:m,sky:l,foam:f,sea:u,teal:t,orchid:o,rose:r}=glow(base)
 const {ink:q,ice:c,iris:z,light:e,blue:B,shade:D,ridge:R}=landscape(base)
 const {orchid:x,steel:U}=glint(base)
 return {...base,d,s,v,m,l,f,u,t,o,r,q,c,z,e,x,B,D,R,U,
  H:dark?base.i:d,W:dark?f:base.w,y:dark?'#FFF0C8':'#FFDFAB',
  S:dark?'#6A4D9C':'#D98FD1',F:dark?'#96A6EF':'#526AB9',
  I:dark?'#162055':'#284793',L:dark?'#2C314F':'#CFD7FF'}
}

// One coloured outline or surface. The notation also supports repeated
// geometric primitives and independent day and night accents.
function paint(cmd,c){
 const wash=/^\^(\d+) (.+)/.exec(cmd)
 if(wash&&Number(wash[1])>100)throw Error('Invalid opacity '+cmd)
 if(wash)return '<g opacity="'+Number(wash[1])/100+'">'+paint(wash[2],c)+'</g>'
 if(cmd.startsWith('@')){
  const [name,...args]=cmd.slice(1).split(/\s+/)
  if(!Object.hasOwn(motifs,name))throw Error('Missing component '+name)
  const values=args.map(x=>{
   if(Object.hasOwn(c,x))return c[x]
   if(!Number.isFinite(Number(x)))throw Error('Invalid component argument '+cmd)
   return Number(x)
  })
  return motifs[name](c,...values)
 }
 const key=cmd[0],ink=c[key],s=cmd.slice(1).trim()
 if(typeof ink!=='string')throw Error('Invalid ink '+cmd)
 if(s[0]==='M')return P(ink,s)
 const stroke=s.match(/^([\d.]+)(?:\/([\d. ]+))?M(.+)$/)
 if(stroke)return L(ink,+stroke[1],'M'+stroke[3],stroke[2])
 const symbol=/^[*+~:]/.test(s)?s[0]:''
 const q=(symbol?s.slice(1):s).trim().split(/\s+/).map(Number)
 if(q.some(x=>!Number.isFinite(x)))throw Error('Invalid primitive '+cmd)
 if(symbol==='*')return star(ink,...q)
 if(symbol==='+')return pine(ink,...q)
 if(symbol==='~')return fleck(ink,...q)
 if(symbol===':')return R(ink,...q)
 if(q.length===3)return C(ink,...q)
 if(q.length===4)return E(ink,...q)
 throw Error('Invalid geometry '+cmd)
}
module.exports={inkSet,paint}
