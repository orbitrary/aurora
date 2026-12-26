'use strict'

const {P, L, C, E, T, rep, star} = require('./pen.cjs')
const {veil} = require('./sky.cjs')

function flake(c,ink,rim,x,y,k=1,angle=0){
 const arms=rep(6,i=>T(0,0,L(ink,2.5,'M0 0V-21M-5-17L0-12L5-17')+
 L(rim,1,'M0 0V-20M-5-17L0-12L5-17')+C(ink,0,-21,1.8),i*60))
 return T(x,y,arms+C(ink,0,0,5)+C(rim,0,0,3),angle,k)
}

function cyclone(c,x,y,k=1){
 const swirl=(n,size,shift)=>{
  function point(i,radius){
   const f=i/44,theta=n*.5*Math.PI+f*3.23+shift
   const radius0=13+100*f-(1.4+Math.sin(f*Math.PI)*18)*radius
   return [Math.cos(theta)*radius0,Math.sin(theta)*radius0].map(z=>(z*size).toFixed(1)).join(' ')
  }
  const band=(start,end)=>{
   let d='M'+point(0,start)
   for(let i=1;i<=44;i++)d+='L'+point(i,start)
   for(let i=44;i>=0;i--)d+='L'+point(i,end)
   return d+'Z'
  }
  return P(n%2?c.p:c.b,band(0,1.15))+P(n%2?c.c:c.l,band(0,.65))+P(c.f,band(0,.25))
 }
 return T(x,y,rep(4,n=>swirl(n,n%2?.91:1,0))+
  C(c.c,0,0,20)+C(c.f,0,0,15)+C(c.s,0,0,11)+C(c.d,0,0,7)+star(c.c,0,0,7),-15,k)
}

function bough(c,body,rim,x,y,k=1,a=0){
 const crown=P(body,'M-27 4Q-26-10-12-10Q-4-25 16-18L35-23L29-14L42-14L32-6L35-6Q29 4 15 4Q5 15-27 4Z')+
 P(rim,'M-22-5Q-16-12-11-10Q-7-21 10-19L35-23Q17-17 13-13L15-9L5-12L0-8L-11-8Z')+
 P(rim,'M20-9L42-14L27-5Z')+
 P(c.q,'M-28 4Q-10 2-1-3L26-8L7-2L14-2L-15 6Z')
 return T(x,y,crown,a,k)
}

function northernVeil(c){
 const curve=t=>[326+t*270,132+11*Math.sin(t*12-1.6)+8*Math.cos(t*20)-Math.pow(t,3)*46]
 const fmt=n=>n.toFixed(1),pos=(x,y)=>fmt(x)+' '+fmt(y)
 let lines='',band=''
 for(let i=0;i<60;i++){
  const t=i/60,[x,y]=curve(t),[x2,y2]=curve(t+.021)
  const length=19+Math.sin(Math.PI*t)*42+Math.pow(Math.sin(t*16),4)*41
  const dx=9+t*42
  const color=t<.21?c.p:t<.46?c.b:t<.72?c.t:c.c
  lines+=veil(color,.4+.5*Math.sin(i*.68)**2,P(color,'M'+pos(x,y)+'L'+pos(x+dx,y-length)+'L'+pos(x2,y2)+'Z'))
  if(i%4===0)lines+=L(c.f,.9,'M'+pos(x,y)+'L'+pos(x+dx*.61,y-length*.66))
  band+=(i?'L':'M')+pos(x,y)
 }
 return lines+veil(c.c,.75,L(c.c,7,band))+L(c.w,1.8,band)
}

function whirl(c,body,rim,x,y,k=1,angle=0){
 const mouth=E(body,0,-140,51,13)+E(c.d,0,-141,42,8)+E(c.s,0,-142,31,5)
 const stem=P(body,'M-49-139C-57-108 4-75-12-52Q-27-33 0 0Q-7-31 13-39C44-80 29-78 28-92Q44-121 50-140Q0-119-49-139Z')+
 P(rim,'M-45-132Q-11-106 38-126Q-17-94-45-132ZM-33-108Q-12-88 38-102Q22-87 3-88Q-25-91-33-108ZM-10-78Q-5-69 27-82Q18-63-7-67Z M-13-41Q-4-39 17-54Q10-40-13-34Z M-13-24L1-31L-8-12Z')+
 P(c.f,'M-41-141Q-32-149 10-149Q-22-149-41-141ZM-36-115Q-18-105 24-116Q-8-100-36-115ZM-3-69Q23-75 24-79Q17-71-3-69Z')
 const gust=L(c.c,1.3,'M-69-108Q-11-88 56-125M-34-78Q6-68 42-91M-19-60Q0-55 40-77M-32-31Q-8-21 25-42M-29-12Q-10-9 12-18')
 return T(x,y,mouth+stem+gust,angle,k)
}

function hail(c,trail,x,y,dx,k=1){
 const points=rep(9,i=>{
  const u=(i+1)/10,r=i*.15+1.23,px=+(dx*u+Math.sin(x+i*7.9)*5).toFixed(1),py=+(u*89+Math.cos(x+i*9.34)*2.1).toFixed(1)
  const lines= i%3!==0?L(trail,.94,'M'+px+' '+py+'l'+(-dx/12)+' -7.2'):''
  return lines+C(c.b,px,py+.7,r+.36)+C(c.f,px,py,r)+C(c.w,px-.45,py-.4,r*.61)
 })
 return T(x,y,points,0,k)
}

function virga(c,body,rim,x,y,k=1,a=0){
 const rain=P(body,'M-23-1H27Q21 39-2 57L-32 78L-17 58L-42 64L-30 47L-43 50Q-12 25-23-1Z')+
 P(rim,'M-11 0H12Q12 29-20 51L-28 55L-23 45L-32 48Q-10 34-11 0Z')+
 L(c.w,1.3,'M-2 6Q-6 32-19 42M20 6Q17 31 1 43')+
 L(body,1.6,'M-12 58L-36 81M-31 63L-46 78M-41 56L-51 64M0 54L-11 73','1 5')
 return T(x,y,rain,a,k)
}

module.exports = {
  flake, cyclone, bough, northernVeil, whirl, hail, virga
}
