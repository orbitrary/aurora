'use strict'

const {P, L, C, E, R, T, rep} = require('./pen.cjs')
const {arc, veil, halo, light, nova, haze} = require('./sky.cjs')

function shadedRing(c){
 // Trace the near and far halves separately so the shadow only falls on the near arc.
 const strand=(rx,ry,ink,width,a,b)=>{
  const point=angle=>[rx*Math.cos(angle*Math.PI/180),ry*Math.sin(angle*Math.PI/180)].map(v=>Math.round(v*10)/10).join(' ')
  return L(ink,width,'M'+point(a)+'A'+rx+' '+ry+' 0 0 1 '+point(b))
 }
 const rings=[[151,45,c.p,2],[145,42,c.l,6.6],[138,39,c.b,1.4],[132,36,c.c,2.4],[127,33,c.r,1.2]]
 const far=rings.map(([rx,ry,hue,w])=>strand(rx,ry,hue,w,180,360)).join('')
 const body=halo(c,c.p,0,0,71,.16)+C(c.d,0,0,63)+P(c.b,'M-63 2A63 63 0 0 1 43-46Q-30-42-63 2Z')+
 P(c.v,'M-60-19A63 63 0 0 1 56-29Q-10-66-60-19Z')+
 P(c.p,'M-62-8Q-29-43 34-42Q-31-32-62-8Z')+
 P(c.s,'M-62 10Q-34 25 8 11Q46 1 57-19Q49 21-4 25Q-45 30-62 10Z')+
 arc(c,c.c,0,0,64,174,314,1.8)+arc(c,c.w,0,0,60,195,264,1.4)
 const close=rings.map(([rx,ry,hue,w],i)=>strand(rx,ry,hue,w,0,49-i*1.6)+
  strand(rx,ry,[c.s,c.q,c.s,c.m,c.q][i],w,49-i*1.6,98+i*2)+
  strand(rx,ry,i===1?c.f:hue,w,98+i*2,180)).join('')
 return T(456,113,far+body+close,-25)
}

function runway(c){
 const positions=[[412,578,211,4.6],[434,567,196,4],[452,557,184,3.55],[467,549,174,3.2],[479,542,166,2.7]]
 return positions.map(([left,right,y,r],i)=>
  c.layer(light(c,c.c,left,y,r)+light(c,c.c,right,y,r),'guide-'+i)
 ).join('')
}

function shuttle(c,x,y,k=1){
 const shell=P(c.w,'M20-21Q16-24 6-18L-9-9L-26-4L-37 5L-13 2L-9 6L9 5L16 1L38 4L36-1L20-9Z')+
 P(c.k,'M20-21L7-8L4 0L17-2L35 3L19-10Z')+
 P(c.z,'M-34 3L-9-7L4-14L-10 0Z')+P(c.b,'M12-6L37 3L15 0L6 3Z')+
 P(c.d,'M-37 5L-13 0L-9-5L7-6L15-1L38 4L36 6L16 3L10 7L-15 7L-18 4Z')+
 P(c.f,'M-12-3L5-17L20-21L8-5L4-7Z')+P(c.B,'M6-15L16-19L12-13L1-11Z')
 const rudders=P(c.w,'M-20-2L-19-17L-14-15L-12-3Z M13-3L22-16H26L20-1Z')+
 P(c.b,'M-20-2L-19-17L-17-13L-17-4Z M16-2L26-16L20-1Z')
 const thrust=R(c.c,-13,1,10,3,1)+R(c.c,3,1,10,3,1)+L(c.w,1.12,'M-11 2.4H-5M5 2.4H11')
 return T(x,y,shell+rudders+thrust+C(c.r,-33,4,1.38)+C(c.c,34,4,1.38),0,k)
}

function cryo(c,x,y,k=1,angle=0){
 const mist=haze(c,c.c,2,-77,28,68,0,.13)+haze(c,c.f,-2,-62,15,62,3,.18)
 const jet=P(c.t,'M-8 1Q-9-53-48-76Q-23-70-11-46Q-15-97-45-111Q-19-108-3-69Q-3-125 35-135Q5-104 11-68Q31-103 52-89Q27-91 15-54L30-63Q12-39 6 0Z')+
 P(c.c,'M-6 0Q-10-60-30-88L-16-77Q-17-111-37-131Q-10-120-7-67Q-7-105 15-133Q1-105 5-65Q24-120 50-114Q15-99 11-45L24-53L5 0Z')+
 P(c.w,'M-4 0Q-6-38-22-61Q-5-49-2-29Q-3-84-17-107Q0-87 1-49Q9-102 32-112Q10-95 6-37L16-55L3 0Z')+
 P(c.w,'M-13-52Q-33-96-59-89Q-33-99-13-52Z M1-90Q-3-126-15-143Q4-130 1-90Z M17-51Q30-82 52-77Q36-79 17-51Z')
 const pressure=P(c.f,'M-40 1Q-40-7-25-7Q-24-16-10-12Q-2-23 11-13Q25-20 27-9Q36-11 45 0Z')+
 P(c.w,'M-44 1Q-30-10-25-5Q-16-14-6-9Q-1-18 10-10Q21-14 26-7L39 0Z')
 return T(x,y,mist+jet+pressure,angle,k)
}

function gasGiant(c,x,y,k=1,a=0){
 const globe=C(c.m,0,0,80)+P(c.v,'M-76-24.98Q-14-7 79-12.61A80 80 0 0 1 77 21.7Q-10 26-79 12.61A80 80 0 0 1-76-24.98Z')+
 P(c.o,'M-64-48Q-11-27 70-38.73A80 80 0 0 0-64-48Z')+
 P(c.x,'M-43-67.45Q-26-56 16-57Q31-57 52-60.8Q-3-50-43-67.45Z')+
 P(c.z,'M-78-17.77Q15-2 79-10Q35 1-33-6L-25-4Q-44-5-79-11Z')+
 P(c.S,'M-74 30.39Q7 46 75 27.84L69 40.48Q19 60-67 43.72Z')+
 P(c.p,'M-79.95-1Q-41 8 11 4Q51-1 75 8Q31 3 19 8Q-33 13-79.95 2Z')+
 veil(c.h,.46,P(c.s,'M-30 74.16A80 80 0 0 0 54-59Q84 47-30 74.16Z'))+
 L(c.f,1.9,'M-75-18Q-61-65-22-74')
 return T(x,y,globe,a,k)
}

function frontRing(c,x,y,k=1,angle=0){
 const band=P(c.f,'M-140-1A140 17 0 0 0 140-1A140 24 0 0 1-140-1Z')
 const rim=L(c.c,1.1,'M-132 0A132 15.5 0 0 0 132 0')
 return T(x,y,band+rim,angle,k)
}

function wreck(c,x,y,k=1,angle=-13){
 const tail=P(c.d,'M38-11L75-24L114-76H132L122-12L145 4V21L77 22L37 4Z')+
 P(c.v,'M68-11L114-76H128L110-15Z')+
 P(c.p,'M93-34L116-69H124L119-52Z M71-12L86-30L117-43L113-28Z')+
 L(c.c,1.9,'M105-56L115-70H121')+L(c.f,1.35,'M98-35H110M101-39H112')+
 P(c.s,'M91-16L128-18L143-14V-1H118Z')+
 P(c.b,'M116-13L139-11V-6L121-9Z')
 const spine=P(c.q,'M-49-7L48-10L60 16L-37 25Z')+
 L(c.m,2.4,'M-18 2L58-3M-34 7L53 5')+
 P(c.s,'M-27 0L45 2L53 25L-41 18Z')
 const ribs=rep(4,j=>T(-24+j*18,0,
  P(c.d,'M-7 11Q-14-13-5-23L2-22Q10-13 9 8L4 13Q7-6 0-17Q-5-15-2 12Z')+
  P(c.o,'M-8 9Q-14-13-5-23L0-22Q-9-17-5 7Z')+
  L(c.f,1.24,'M-10-10L-6-21L-1-21'),j===2?14:-5))
 const cabin=P(c.d,'M-146 4L-100-12L-70-31L-34-27L-30-13L-40-7L-29 1L-34 19L-117 21L-143 13Z')+
 P(c.i,'M-146 4L-96-13L-70-31L-35-27L-43-15L-36-14L-43-7L-91 2Z')+
 P(c.f,'M-143 4L-96-13L-71-30L-52-28L-72-26L-91-9Z')+
 P(c.q,'M-94-9L-70-26L-47-24L-59-11Z')+
 P(c.b,'M-84-12L-69-23H-54L-62-14Z')+
 P(c.c,'M-84-12L-69-23H-61L-73-14Z')+
 L(c.q,1.8,'M-72-13L-66-25M-56-5L-50 9')+
 P(c.s,'M-141 7L-91 2L-64-4L-38 2L-32 19L-117 21L-143 13Z')+
 P(c.v,'M-122 5L-80 0L-62-3L-69 4L-109 8Z')+
 L(c.f,1.3,'M-115 3L-98 1M-49-19L-45-21')
 const hull=P(c.d,'M37-24L91-22L119-9L131 15L54 21L43 13L38 4L44 0L36-9L42-14Z')+
 P(c.m,'M37-24L90-22L118-9L54-10L38-7L42-14Z')+
 P(c.f,'M38-24L83-22L63-20L71-18L47-19Z')+
 P(c.s,'M48-6L113-9L95-3L68-1L48 7Z')+
 L(c.c,1.6,'M61-15H74M80-15H84')+
 P(c.v,'M55 3L88-4L142 44L119 48Z')+
 P(c.d,'M55 3L114 42L142 44L138 52L103 51Z')
 return T(x,y,tail+spine+ribs+cabin+hull,angle,k)
}

function cometCup(c,x,y,k=1,angle=0){
 const back=P(c.v,'M0 10Q-53-4-55-52Q-33-52-15-23Q-18-48 1-65Q18-52 15-24Q24-50 52-56Q57-7 0 10Z')+
 P(c.o,'M-49-47Q-20-43-7-3Q-34-12-49-47ZM-1-58Q19-37 0-5Q-13-40-1-58ZM8-7Q13-35 47-51Q39-13 8-7Z')+
 P(c.r,'M-37-39Q-18-23-8-7Q-29-12-37-39ZM-1-52Q10-24 0-14Q-7-33-1-52Z M13-8Q18-32 39-41Q32-16 13-8Z')
 const centre=halo(c,c.x,0,-25,30,.18)+E(c.y,0,-20,26,10)+L(c.y,1.6,'M-7-14Q-10-28-23-34M0-15L1-38M7-17Q9-30 20-37')+
 light(c,c.w,-23,-34,3.8)+light(c,c.w,1,-38,3.7)+light(c,c.w,20,-37,4.2)+nova(c,c.w,-3,-23,10)
 const outer=P(c.b,'M0 10C-43 13-50-19-84-30C-51-40-21-26 0-4C18-29 46-33 82-33C51-21 54 10 0 10Z')+
 P(c.t,'M-84-30Q-48-36-14-10Q-40-27-63-26Q-33 0-16 5Q-54-4-84-30ZM9 7Q41-7 56-23Q35-24 16-14Q39-35 82-33Q54-20 45-5Z')+
 P(c.c,'M-71-32Q-55-34-26-20Q-63-30-48-23Z M21-14Q54-32 68-30L51-25L58-27Z')
 const folded=P(c.v,'M-43-27Q-20-27-1-14Q17-33 49-28Q30-19 25-2Q6 20-11 13Q-26 10-30-3Z')+
 P(c.p,'M-43-27Q-24-30-1-12Q13-29 49-28Q19-22 11-2L-2 10Q-13-21-43-27Z')+
 P(c.r,'M-44-27Q-22-29-1-11Q15-34 51-28Q15-26 0 1Q-12-21-44-27Z')+
 L(c.x,1.3,'M-23-11Q-16 1-6 7M18-9L8 4')
 return T(x,y,back+centre+outer+folded,angle,k)
}

module.exports = {
  shadedRing, runway, shuttle, cryo, gasGiant, frontRing, wreck, cometCup
}
