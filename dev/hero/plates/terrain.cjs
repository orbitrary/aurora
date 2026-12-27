'use strict'

const {P, L, C, E, T, rep, star, pine, transform} = require('./pen.cjs')
const {halo} = require('./sky.cjs')

function pines(c,color,...points){
 let s=''
 for(let i=0;i<points.length;i+=3)s+=pine(color,...points.slice(i,i+3))
 return s
}

function bird(c,color,x,y,w,a=0){
 return T(x,y,P(color,'M-20-5Q-10-9 0-1Q8-11 20-8Q8-6 0 4Q-9-5-20-5Z'),a,w/40)
}

function rock(c,x,y,k=1,a=0){
 return T(x,y,P(c.s,'M-21 0L-13-10L4-13L17-8L22 0Z')+
  P(c.m,'M-21 0L-13-10L4-13L-4-7Z')+P(c.d,'M-11 0L11-5L8-10L17-8L22 0Z'),a,k)
}

function leaf(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M0 0Q-25-24 0-54Q28-24 0 0Z')+P(c.t,'M0 0L0-54Q20-23 0 0Z')+L(c.f,1.05,'M0-4L0-44'),angle,k)
}

function sprig(c,stem,ink,x,y,k=1,angle=0){
 let out=P(stem,'M-2 0Q7-36-3-79Q9-40 2 0Z')
 for(let i=0;i<3;i++){
  out+=leaf(c,ink,1,-17-i*18,.62-i*.09,-51+i*6)+leaf(c,ink,1,-25-i*18,.6-i*.08,47-i*5)
 }
 return T(x,y,out+leaf(c,ink,-1,-64,.5,-10),angle,k)
}

function spire(c,shade,lit,x,y,k=1){
 const face=P(shade,'M-13 0V-29H-8L-5-51H-3L0-81L3-51H5L8-29H13V0Z')+
 P(c.v,'M0-79L4-51H1V-27H-6L-2-49Z')+P(lit,'M0-44L2-22H-2Z')+
 rep(3,n=>L(lit,2,'M-8 '+(-16+n*5)+'h5M3 '+(-16+n*5)+'h4'))
 return T(x,y,face,0,k)
}

function delta(c,stripe,x,y,k=1,angle=0){
 const core=P(c.w,'M0-38L10-10L29 17L30 26L9 17L7 21H-7L-9 17L-30 26L-29 17L-10-10Z')+
 P(c.q,'M0-37L9-9L28 17L29 24L8 16L6 19H-6L-8 16L-29 24L-28 17L-9-9Z')+
 P(stripe,'M0-37L9-9L28 17L29 24L4 10Z M-25 16L-9-8L-11 5Z')+
 P(c.f,'M0-32L7-4L3 12H-4L-7-4Z M-9 8L-16 13L-8 11Z M9 8L16 13L8 11Z')+
 P(c.k,'M0-32L7-4L3 12H0Z')+P(c.d,'M0-20Q6-13 4-5H-4Q-6-13 0-20Z')+
 L(c.c,1.3,'M-2-9L0-16')+P(c.c,'M-10 15L-6 28L-4 16ZM4 16L6 28L10 15Z')+
 L(c.w,1.5,'M-9 15h5M4 15h5')+C(c.w,0,6,1.5)
 return T(x,y,core,angle,k)
}

function cloud(c,body,rim,x,y,k=1,a=0){
 return T(x,y,P(body,'M-124 0Q-104-6-83-9Q-57-32-37-23C-16-56 38-41 38-19Q74-23 81-9L123 1Z')+
 P(rim,'M-110-3L-83-9Q-59-33-37-23C-16-56 38-41 38-19Q19-48-19-26L-22-21L-34-18Q-57-26-83-6Z')+
 P(rim,'M-78-2L-30-6L-44-3L2-1Z'),a,k)
}

function blade(c,light,shade,x,y,k=1,angle=0){
 const veins='M0-1Q-7-25 1-52M-3-15Q-11-18-12-24M-3-26L-11-36M-2-36L-7-44M-3-26Q5-28 12-39M-2-15Q11-21 13-27'
 return T(x,y,P(shade,'M0 0C-22-17-20-42 2-59Q27-17 0 0Z')+P(light,'M0 0Q-5-25 2-59C-20-42-22-17 0 0Z')+
 L(c.f,1,veins)+P(c.w,'M-13-24Q-17-34-4-48Q-13-35-13-24Z'),angle,k)
}

function grass(c,ink,tip,x,y,k=1,angle=0){
 return T(x,y,P(ink,'M-24 0Q-21-9-33-20Q-11-14-10-6Q-13-22-18-28Q-7-28-3-12Q-5-30 4-41Q11-21 5-7Q13-23 27-27Q16-16 15-7Q24-16 33-14L22 0Z')+
 P(tip,'M-19-4Q-20-12-29-17Q-16-13-13-6ZM-1 0Q-3-20 4-38ZM7 0Q8-13 25-25Z'),angle,k)
}

function floret(c,shade,rim,x,y,k=1,angle=0,count=5){
 const petals=rep(count,i=>T(0,0,P(shade,'M0 1C-11-6-5-19 0-19C6-19 10-7 0 1Z')+
 P(rim,'M0-3Q2-10 0-18Q8-10 0-3Z'),i*360/count))
 return T(x,y,petals+C(c.d,0,0,5.6)+C(c.y,0,0,3.8)+star(c.w,0,0,5),angle,k)
}

function lilyPad(c,ink,x,y,k=1,a=0){
 return T(x,y,P(ink,'M32-7A43 11 0 1 0 43-1L3-1Z')+P(c.t,'M-38 0Q-24-11 20-9Q-14-5-38 0Z')+
 L(c.l,1.3,'M-22 7Q-5 11 19 8'),a,k)
}

function cup(c,ink,rim,x,y,k=1,a=0){
 const ribs=rep(7,i=>L(c.l,1,'M'+((i-3)*14)+' 8Q'+((i-3)*11)+' 26 '+((i-3)*5)+' 35'))
 return T(x,y,P(c.s,'M-63-4Q-43 38-3 40Q45 36 62-4Z')+
 P(ink,'M-62-4Q-47 32-6 38Q21 39 36 8Z')+ribs+E(rim,0,-4,63,18)+E(c.d,0,-3,58,14)+
 E(c.v,4,0,45,10)+E(ink,0,3,33,6)+P(c.f,'M-60-1Q-20 21 51 3Q9 23-38 10Z')+
 C(c.c,-20,-6,3)+C(c.c,-8,-2,2)+C(c.w,32,-4,1.8),a,k)
}

function ivy(c,body,shade,x,y,k=1,a=0){
 return T(x,y,P(body,'M0 0L-35-5L-24-17L-34-40L-10-33L0-60L13-34L33-40L23-14L36-4Z')+
 P(shade,'M0 0L0-60L13-34L27-36L11-20L22-14L28-9Z')+
 L(c.f,1.2,'M0 0V-49M0-12L-26-33M0-12L27-33M0-5L-20-10M0-5L20-10M-2-29L-8-35M0-27L7-34'),a,k)
}

function bubble(c,color,x,y,r){
 return T(x,y,halo(c,color,0,0,r,.12)+L(color,1.4,'M0 '+(-r)+'a'+r+' '+r+' 0 1 1-.1 0Z')+C(c.w,-r*.36,-r*.45,r*.23))
}

function lunula(c,x,y,k=1,angle=0){
 const half=L(c.t,2.2,'M36-61Q74-90 131-87M48 9Q101 29 70 66')+
 P(c.v,'M10-20L92-78L66-68Z M47 52L61 81L59 96Z')+
 P(c.c,'M94-58L129-76L109-50Z M87-32Q99-28 116-53Q107-26 87-32Z')+
 C(c.f,117,-57,3.8)+C(c.c,92,-17,2.7)+C(c.f,80,-13,2.3)+
 L(c.w,1.9,'M47-24L27-8L66-14M32 22Q43 48 52 54')+C(c.w,55,33,3)
 return T(x,y,half+'<g transform="scale(-1 1)">'+half+'</g>'+C(c.b,37,-81,3.5)+C(c.b,-34,-73,3.5),angle,k)
}

function fins(c,x,y,k=1,a=0){
 return T(x,y,P(c.c,'M-70-13Q-18-62 12-84L70-37Q13-65-70-13Z M-65 12L9 56L-35 60Z')+
 P(c.k,'M-148-77L-78-7Q-115-24-148-77ZM-142 55L-87 11L-111 39Z')+
 L(c.w,2.1,'M-68-15L10-76M-40-26L14-68M-21-35L20-61M-36 53L-41 36M-22 52L-26 41M-90-7L-123-22M-91 4L-123 29')+
 L(c.f,2.6,'M61-34Q42-13 61 19M74 13L99 4')+
 P(c.p,'M11 8Q-15 17-28 4Q-21 25 0 25Z')+L(c.c,1.8,'M-15 10L0 22'),a,k)
}

function web(c,ink,x,y,rx,ry,a=-9){
 const point=(i,r)=>{
  const angle=i*2*Math.PI/12
  return [Math.cos(angle)*rx*r,Math.sin(angle)*ry*r].map(n=>n.toFixed(1)).join(' ')
 }
 const spokes=rep(12,i=>'M0 0L'+point(i,1))
 const rings=rep(5,j=>{
  const r=.17*j+.2
  return 'M'+point(0,r)+rep(12,i=>'Q'+point(i+.5,r*.84)+' '+point(i+1,r))
 })
 return T(x,y,L(ink,1.3,spokes)+L(ink,.8,rings),a)
}

function manta(c,body,shade,rim,x,y,k=1,a=0){
 const wings=P(body,'M-41 0C-51-20-45-49-33-71Q-24-89-5-101Q-14-46 17-17L36-21L29-9L31 5L43 14L21 12C4 27 16 76 8 98Q-1 75-24 59Q-55 31-41 0Z')+
 P(shade,'M-40-8Q-45-66-7-98Q-17-48-4-31L-8-13Z M-34 3Q-24 21-1 33Q17 64 8 98Q4 77-28 55Q-45 38-42 12Z')+
 P(rim,'M-14-8Q-22-29-12-75Q-11-40 16-17Z M18 14Q6 24 11 56Q2 36-32 10Z')+
 P(c.f,'M-40-31Q-36-71-9-95Q-32-53-40-31Z M-39 21Q-20 38-3 61Q-33 36-39 21Z')+
 L(c.c,1.3,'M-36 1L11-5M-31 6L2 4')+
 C(c.f,23,-14,2.4)+C(c.f,24,7,2.3)+L(c.f,2.35,'M-36-20L-18-14M-30 17L-8 30','.4 5')
 const tail=P(body,'M-27-4Q-48-6-88 4C-115 12-135-1-127-28Q-125-39-135-42Q-127-35-131-24C-138-1-118 18-88 8Q-53-1-31 3Z')+
 L(rim,1,'M-130-26C-137 4-110 14-86 6Q-51-3-31 0')
 return T(x,y,tail+wings,a,k)
}

function quartz(c,shade,face,tip,x,y,k=1,angle=0,width=1){
 const silhouette=P(shade,'M-13 0L-15-58L0-85L15-61L12-1Z')
 const facets=P(face,'M-13 0L-15-58L-4-48L-1-2Z')+
 P(tip,'M-15-58L0-85L-4-48Z')+P(c.w,'M0-85L-15-58L-9-56Z M-12-52L-10-49L-9-20Z')+
 P(c.q,'M-1-2L-2-26L12-3Z')+L(c.f,.85,'M-4-48L15-61M-2-39L8-46')
 return T(x,y,transform('scale('+width+' 1)',silhouette+facets),angle,k)
}

module.exports = {
  pines, bird, rock, leaf, sprig, spire, delta, cloud, blade, grass, floret, lilyPad,
  cup, ivy, bubble, lunula, fins, web, manta, quartz
}
