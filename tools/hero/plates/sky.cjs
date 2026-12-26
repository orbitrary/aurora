'use strict'

const {P, L, C, E, T, rep, star} = require('./pen.cjs')

function shine(c,color,x,y,k){
 return T(x,y,P(color,'M-34 0L42 -2L15 1L24 3L-9 6L5 9H-24L-7 5L-28 4L-6 2Z M13 6H30L21 8Z M-11 14L21 11L5 15Z'),0,k/70)
}

function thin(c,color,x,y,width,angle=0){
 return T(x,y,P(color,'M-50 0Q-16-2 4-2L50-1L14 0L29 1L-14 3L-4 .5Z'),angle,width/100)
}

function pit(c,body,shade,rim,x,y,k=1,angle=-12){
 return T(x,y,E(rim,0,1.2,12,6)+E(shade,0,-.6,12,5.8)+P(body,'M-10 2Q-4-4 11-2Q6 6-10 2Z'),angle,k)
}

function debris(c,light,base,shade,x,y,k=1,a=0){
 return T(x,y,P(base,'M-12 0L-7-10L4-12L12-5L9 7L-1 10L-9 5Z')+
 P(light,'M-12 0L-7-10L4-12L8-7L-3-7L-6 2Z')+
 P(shade,'M-6 2L5 0L12-5L9 7L-1 10L-9 5Z'),a,k)
}

function lens(c,metal,color,x,y,k=1,a=0){
 return T(x,y,C(c.q,0,0,12)+C(metal,0,0,10)+C(color,0,0,8)+C(c.w,2,-3,3)+C(c.w,-3,3,1.4),a,k)
}

function orbit(c,color,x,y,rx,ry,angle,w=1,dash=0,...stops){
 const orbit='<ellipse fill="none" stroke="'+color+'" stroke-width="'+w+'" rx="'+rx+'" ry="'+ry+'" stroke-linecap="round"'+(dash?' stroke-dasharray=".1 '+dash+'"':'')+'/>'
 const nodes=stops.map(alpha=>{const a=alpha*Math.PI/180
 return C(color,+(rx*Math.cos(a)).toFixed(2),+(ry*Math.sin(a)).toFixed(2),w*2.35)
 }).join('')
 return T(x,y,orbit+nodes,angle)
}

function arc(c,color,x,y,r,start,end,w=1,dash=0){
 const point=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)].map(v=>+(v*r).toFixed(2))
 return T(x,y,L(color,w,'M'+point(start).join(' ')+'A'+r+' '+r+' 0 '+(Math.abs(end-start)>180?1:0)+' '+(end>start?1:0)+' '+point(end).join(' '),dash?'.15 '+dash:''))
}

function target(c,color,x,y,k=1){
 return T(x,y,C(c.g,0,0,8)+C(color,0,0,6.6)+C(c.g,0,0,4.9)+C(color,0,0,2.4),0,k)
}

function ticks(c,color,x,y,r,count,start=0,end=360,len=4,w=1){
 return T(x,y,rep(count,i=>T(0,0,L(color,w,'M0 '+(-r)+'v'+(i%3===0?len*1.6:len)),start+(end-start)*i/count)))
}

function crescent(c,color,x,y,r,angle=0){
 return T(x,y,P(color,'M-45-21A50 50 0 1 0 45-21C41 26-40 26-45-21Z'),angle,r/50)
}

function dust(c,col,x,y,cx,cy,ex,ey,width,count,radius=1){
 const fmt=v=>Math.round(v*10)/10
 // Keep the irregular filament attached to the quadratic arc on both sides.
 return rep(count,i=>{
  const t=(i+.5)/count,s=1-t
  const spread=width*(.32+Math.sin(Math.PI*t)*.68)
  const xx=fmt(s*s*x+2*s*t*cx+t*t*ex+spread*Math.sin(i*8.789))
  const yy=fmt(s*s*y+2*s*t*cy+t*t*ey+spread*Math.cos(i*13.97))
  return C(col,xx,yy,fmt(radius*(.51+(i*19%13)/13)))
 })
}

function veil(color,amount,body){
 return '<g opacity="'+amount+'">'+body+'</g>'
}

function halo(c,color,x,y,r,opacity=.17){
 return veil(color,opacity,C(color,x,y,r))
}

function light(c,color,x,y,r=12,angle=0){
 return T(x,y,halo(c,color,0,0,r*.98,.13)+star(color,0,0,r)+star(c.w,0,0,r*.56)+C(c.w,0,0,r*.13),angle)
}

function nova(c,color,x,y,r=15,angle=0){
 return T(x,y,halo(c,color,0,0,r*.86,.13)+halo(c,color,0,0,r*.49,.24)+
  T(0,0,star(color,0,0,r*.78),45)+star(color,0,0,r*1.27)+star(c.w,0,0,r*.83)+C(c.w,0,0,r*.16),angle)
}

function haze(c,color,x,y,rx,ry,angle=0,opacity=.17){
 return T(x,y,veil(color,opacity,E(color,0,0,rx,ry)),angle)
}

function shard(c,color,shade,x,y,k=1,angle=0){
 return T(x,y,P(color,'M-6 7L-10-10L5-24L12 3L1 15Z')+
 P(shade,'M5-24L12 3L1 15L-3 1Z')+P(c.w,'M-10-10L5-24L-7-8L-6 7Z')+
 P(c.f,'M-10-10L-2-4L1 15L-3 0Z'),angle,k)
}

function spark(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M-2 0L0 -47L2 0Z')+star(color,0,0,6),angle,k)
}

function world(c,base,shade,rim,x,y,r,angle=0){
 return T(x,y,C(base,0,0,50)+P(shade,'M-37 33.65Q14 52 38-32.45A50 50 0 0 1-37 33.65Z')+
 P(rim,'M-48 14A50 50 0 0 1 36-34.7Q-29-69-48 14Z')+L(c.w,1.5,'M-42-10Q-39-29-17-40'),angle,r/50)
}

function bloom(c,x,y,k,angle){
 const petals=[[-113,.86],[-76,.96],[-22,1],[19,.84],[68,1.02],[128,.91],[190,.87],[217,.74]]
 return T(x,y,petals.map(([a,q],i)=>{
  const ink=[c.b,c.o,c.c,c.p][i%4]
  return T(0,0,P(ink,'M-3 0Q-32-53 6-94Q6-67 17-44Q19-21-3 0Z')+
   P(i%2?c.b:c.v,'M-3 0Q-19-33 6-94Q6-57 14-50L11-27Z')+
   P(c.w,'M-4-3Q-24-36 4-89Q-17-33-4-3Z')+
   L(c.c,1.3,'M6-4Q36-39 9-74'),a,q)
 }).join(''),angle,k)
}

module.exports = {
  shine, thin, pit, debris, lens, orbit, arc, target, ticks, crescent, dust, veil,
  halo, light, nova, haze, shard, spark, world, bloom
}
