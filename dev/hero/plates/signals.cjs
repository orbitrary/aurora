'use strict'

const {P, L, C, E, R, T, rep, star, transform} = require('./pen.cjs')
const {lens, orbit, veil, halo, light} = require('./sky.cjs')

function marker(c,ink,x,y,k=1){
 return T(x,y,E(c.q,0,1,16,4)+P(c.d,'M-12 0L-8-18L-4-21L-2-36H2L4-21L8-18L12 0Z')+
 P(ink,'M-9-2L-7-15L0-17V-2Z')+L(c.w,1.3,'M-7-13H6M-8-8H6')+
 C(c.s,0,-36,8)+C(ink,0,-36,6)+C(c.w,0,-36,3),0,k)
}

function relay(c,col,x,y,k=1,a=0){
 const wing=P(c.q,'M10-8H35V8H10Z')+P(col,'M11-7H34V7H11Z')+
 P(c.f,'M13 6L23-7H28L20 6Z')+L(c.c,.9,'M11 0H34M18-7V7M26-7V7')
 return T(x,y,L(c.d,5,'M-21 0H22M0-15V12')+wing+T(0,0,wing,180)+
 P(c.s,'M-11-6L-2-12L10-6V6L0 12L-11 6Z')+lens(c,c.p,c.c,0,0,.7)+
 L(c.b,1.7,'M-9 12Q0 21 9 12')+C(c.w,0,16,2),a,k)
}

function parabola(c,accent,x,y,k=1,angle=0){
 const dish=P(c.d,'M-41-10Q-31 22 0 24Q31 22 41-10Z')+
 P(accent,'M-41-10Q-29 19 0 19L16 10L32-10Z')+
 E(c.s,0,-10,41,9)+E(c.f,0,-11,37,6)+E(c.k,0,-9,34,4)+
 L(c.d,2,'M-33-10L0-44L33-10M0-10V-44')+C(c.q,0,-44,5)+C(c.c,0,-44,2.7)+
 L(c.w,1.3,'M-37-4Q-25 11-2 12')
 const pier=P(c.d,'M-19 53L-5 5H5L19 53Z')+P(c.v,'M-11 48L-3 20H3L8 48Z')+
 L(accent,2.7,'M-22 52H22M-7 39H7M-9 44H9')
 return T(x,y,pier+T(0,0,dish,angle),0,k)
}

function stair(c,front,x,y){
 const wall=[],top=[],rail=[],ticks=[]
 const steps=98
 const point=(i,rim,level)=>{
  const t=i/steps,a=-Math.PI+7*Math.PI*t
  const r=16+51*t-rim*(6+17*t)
  return [r*Math.cos(a),131*t+r*Math.sin(a)*.23+level].map(v=>Math.round(v*10)/10).join(' ')
 }
 for(let i=0;i<steps;i++){
  if((Math.floor(i/14)%2)!==front)continue
  const rise=(i/steps)*5+3,hand=-(3+i/steps*5)
  wall.push('M'+point(i,0,0)+'L'+point(i+1,0,0)+'L'+point(i+1,0,rise)+'L'+point(i,0,rise)+'Z')
  top.push('M'+point(i,0,-1)+'L'+point(i+1,0,.2)+'L'+point(i+1,1,.2)+'L'+point(i,1,-1)+'Z')
  rail.push('M'+point(i,0,hand)+'L'+point(i+1,0,hand))
  ticks.push('M'+point(i,0,0)+'L'+point(i,1,0))
  if(i%2===0)rail.push('M'+point(i,0,hand)+'L'+point(i,0,0))
 }
 return T(x,y,P(c.s,wall.join(''))+P(front?c.f:c.b,top.join(''))+L(front?c.k:c.s,.68,ticks.join(''))+L(front?c.c:c.p,1.14,rail.join('')))
}

function dendrite(c,shell,inside,x,y,k=1,angle=0){
 const axis=P(shell,'M0 0L-5-21L-20-38L-3-32L-4-63L0-92L4-63L3-32L20-38L5-21Z')+
 P(inside,'M0 0L0-92L4-63L3-32L20-38L5-21Z')+
 P(c.f,'M0-70L-7-80L0-92L7-80Z M-21-46L-29-59L-15-50L-3-31Z M21-46L29-59L15-50L3-31Z')+
 L(shell,2.1,'M-27-58L0-37L27-58 M-17-68L0-51L17-68 M-13-79L0-64L13-79')+
 L(c.w,1.3,'M0-80V-8M0-47L-13-59M0-47L13-59M-22-47L-23-56M22-47L23-56')+
 L(c.c,1.2,'M-9-67L-23-66M9-67L23-66M-8-73L0-68L8-73')+
 C(c.c,0,-80,2.8)+C(c.f,-9,-64,2)+C(c.f,9,-64,2)
 const ray=rep(6,i=>T(0,0,axis,i*60))
 return T(x,y,ray+P(c.m,'M0-20L17-10V10L0 20L-17 10V-10Z')+P(c.c,'M0-15L13-7V7L0 15L-13 7V-7Z')+C(inside,0,0,10),angle,k)
}

function trace(c,rim,x,y,size,...rest){
 const dot=(u,v,r)=>r>4?halo(c,rim,u,v,r*1.25,.25)+star(rim,u,v,r*1.23)+star(c.w,u,v,r)+C(c.w,u,v,r*.21):r?C(rim,u,v,r*1.4)+C(c.w,u,v,r*.8):''
 let d='M'+x+' '+y,knots=dot(x,y,size)
 for(let i=0;i<rest.length;i+=3){
  d+='L'+rest[i]+' '+rest[i+1]
  knots+=dot(rest[i],rest[i+1],rest[i+2])
 }
 return veil(rim,.36,L(rim,3.8,d))+L(c.w,1.3,d)+knots
}

function helix(c){
 const curve=(a,b)=>'M'+a+' 0C'+(a+20)+' -52 '+(b-20)+' -52 '+b+' 0'
 const strand=(face,line,phase)=>{
  const segment=(a,below)=>{
   const d=curve(a,a+84)
   const arc=veil(c.f,.16,L(face,18,d))+L(face,13,d)+L(line,1.3,d)+
   [[12,-22],[42,-39],[72,-22]].map(([x,y],j)=>light(c,line,a+x,y,j===1?8:4.7)).join('')
   return transform('scale(1 '+(below?-1:1)+')',arc)
  }
  return segment(-126,phase)+segment(-42,!phase)+segment(42,phase)
 }
 return T(456,109,L(c.c,1.25,'M-151 0H151','2 4')+
  L(c.f,1.1,'M-126 0V0M-84-39V39M0-39V39M84-39V39')+
  strand(c.p,c.r,false)+strand(c.b,c.c,true)+
  [-126,-42,42,126].map(x=>C(c.d,x,0,7.5)+light(c,c.f,x,0,9)).join(''),-23)
}

function strings(c){
 const inks=[c.c,c.b,c.p,c.w,c.r,c.p,c.c]
 let a=''
 for(let i=0;i<7;i++){
  const h=102+(i-3)*34,d='M342 102Q399 '+h+' 456 102T570 102'
  a+=veil(inks[i],.24,L(inks[i],5.5,d))+L(inks[i],1.9,d)
  a+=C(c.f,399,102+(i-3)*17,1.85)+C(c.f,513,102-(i-3)*17,1.85)
 }
 return a
}

function chimes(c){
 const bells=[52,44,71,48,60,67,48]
 let bars=''
 for(let i=0;i<7;i++){
  const theta=(148-19*i)*Math.PI/180
  const x0=116*Math.cos(theta),y0=27*Math.sin(theta)
  const x=Math.round(454+x0*.982+y0*.191),y=Math.round(57-x0*.191+y0*.982)
  const length=bells[i],offset=26+(i%2)*4
  const hue=i%2?c.p:c.b
  const body=L(c.H,1.55,'M0 0V'+offset)+C(c.f,0,0,3)+
   R(c.d,-8,offset,16,length,4)+R(hue,-7,offset,13,length-2,3)+
   R(i%2?c.r:c.c,-6,offset+4,4,length-8,2)+R(c.f,-6,offset+5,1.8,length-14,1)+
   E(c.s,0,offset+length-2,7.2,2.4)+E(c.f,0,offset+length-2,4.7,1.4)+
   L(c.f,1.3,'M-7 '+(offset+9)+'H6')
  bars+=T(x,y,body)
 }
 return bars
}

function skyline(c){
 const towers=[26,41,31,60,58,87,68,105,82,69,117,131,94,83,60,76,45,63,38,28]
 const color=[c.p,c.b,c.m,c.s,c.b]
 let blocks='',reflections=''
 towers.forEach((h,i)=>{
  const x=302+i*15,y=157-h,ink=color[(i*3)%5]
  blocks+=R(ink,x,y,13,h,2)+R(c.d,x+10,y+2,3,h-2)+
   rep(Math.floor(h/8)-1,j=>R((j+i)%3?c.f:c.c,x+3,y+5+j*8,4,3))
  if([3,5,7,10,11,15,17].includes(i)) blocks+=L(ink,1.6,'M'+(x+6)+' '+(y+1)+'v-10')+C(c.c,x+6,y-9,1.6)
  reflections+=veil(ink,.77,R(ink,x,161,13,h*.36,2))+
   rep(Math.floor(h/9),j=>R(j%3?c.c:c.f,x+2+j%3,162+j*3,5,1.35))
 })
 return blocks+reflections
}

function cymatic(c,x,y,k=1){
 const lobe=P(c.b,'M0 0C-72-114 72-114 0 0Z')+
 P(c.c,'M0 0Q-25-48 0-84Q25-48 0 0Z')+
 L(c.f,2,'M0 0C-72-114 72-114 0 0Z')+
 L(c.p,3,'M0-10Q-9-33 0-75Q9-33 0-10Z')+
 L(c.c,3,'M0-84Q27-72 60-60')+
 C(c.f,0,-84,5)
 const pattern=rep(8,i=>T(0,0,lobe,i*45))
 const island=E(c.q,0,26,125,124)+E(c.p,0,13,125,124)+E(c.d,0,0,125,124)+orbit(c,c.c,0,0,122,121,0,3)+
 orbit(c,c.m,0,0,113,113,0,6)+orbit(c,c.c,0,0,104,104,0,2.4,6)+pattern+
 L(c.w,1.8,'M0-95L67-67L95 0L67 67L0 95L-67 67L-95 0L-67-67Z')+
 C(c.v,0,0,22)+C(c.r,0,0,13)
 return T(x,y,transform('scale(1 .525)',island),-7,k)
}

function bowl(c,ink,rim,x,y,k=1,a=0){
 const base=P(c.d,'M-49 0 Q-44 44 0 49 Q44 44 49 0Z')+
 P(ink,'M-49 0Q-39 41 2 47L16 43L27 36L31 7Z')+
 P(rim,'M-46 2Q-22 33 1 36Q-25 34-32 31Z')+
 E(c.q,0,0,49,10)+orbit(c,rim,0,0,49,10,0,2.5)+E(ink,0,1.8,43,6)+E(c.c,0,2,38,3)+
 L(c.f,2,'M-41 9Q-24 34-13 34M-36 11Q-21 28-14 29')
 return T(x,y,base,a,k)
}

function phases(c){
 const bands=[c.p,c.o,c.w,c.c,c.b]
 return bands.map((color,i)=>{
  const left='M301 110C322 110 322 64 346 64S378 156 410 156Q434 156 458 110'
  const right='M466 57C501 55 502 132 538 132S564 78 608 78'
  const path=left+right
  return T(0,i*12-18,L(color,i===2?3:2,path))
 }).join('')
}

function spectrum(c){
 // Vary both the interval and the slope. Each band emerges from the same
 // cut, then keeps its own phase all the way to the right edge.
 return [c.p,c.r,c.k,c.b,c.c].map((ink,i)=>{
  let d=''
  for(let n=0;n<=150;n+=2){
   const f=n/150,angle=n*(.095-i*.008)
   const h=Math.round((100+(i-2)*(4+34*f)-Math.sin(angle)*(2+10*f))*10)/10
   d+=(n?'L':'M')+(464+n)+' '+h
  }
  return veil(ink,.3,L(ink,10,d))+L(ink,5,d)+L(c.f,1.3,d)
 }).join('')
}

module.exports = {
  marker, relay, parabola, stair, dendrite, trace, helix, strings, chimes, skyline,
  cymatic, bowl, phases, spectrum
}
