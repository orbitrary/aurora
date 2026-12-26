'use strict'
const {art}=require('../art.cjs')
const {f:P,t:T,rep,l,layer}=art(false)
const L=(c,width,d,dash)=>l(c,d,width,dash)
const R=(f,x,y,w,h,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
const C=(f,x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const E=(f,x,y,a,b)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'
const transform=(value,s)=>'<g transform="'+value+'">'+s+'</g>'
const G=(name,s)=>layer(s,name)
const star=(f,x,y,k=5)=>T(x,y,P(f,'M0 -20Q2 -2 17 0Q2 2 0 20Q-2 2 -17 0Q-2 -2 0 -20Z'),0,k/20)
const pine=(f,x,y,k)=>T(x,y,P(f,'M0-100L-12-54H-9L-17-31H-12L-22-8H-3V0H3V-8H20L12-31H17L8-54H13Z'),0,k/100)
const fleck=(f,x,y,width)=>T(x,y,P(f,'M-49 0L45-1L22 1H5L20 3L-29 4L-15 2Z'),0,width/100)
module.exports={P,L,C,E,R,T,G,rep,star,pine,fleck,transform}
