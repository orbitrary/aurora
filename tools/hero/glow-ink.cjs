// Small drawing tools shared by Light and Voyage.
// Each scene owns its sky, edges, shadows, scale and vanishing points.
module.exports=art=>{
 const {p,b,w,n,g,e,f,l,t,sp,layer,rep}=art
 const dark=g.toUpperCase()==='#151936'
 const [deep,slate,violet,indigo,sky,mist,foam,sea,teal,orchid,rose]=dark?
  ['#090F29','#141B42','#352B71','#4E448E','#21366C','#292954','#A6DAF5','#365E96','#68E3EF','#815CD9','#E9B8F4']:
  ['#192249','#322C6D','#5844AE','#8F7BE6','#A5CFF5','#DEDCFF','#F4FFFF','#558EE1','#20B9D2','#AA90F7','#F1C0EB']
 const wash=(amount,s)=>'<g opacity="'+amount+'">'+s+'</g>'
 const skybox=f(g,'M0 0H1200V440H0Z')
 const stage=(...shapes)=>skybox+shapes.join('')
 const glow=(x,y,r,c=w)=>e(c,x,y,r)+wash(.18,e(c,x,y,1.52*r))
 const star=(x,y,size=9,c=w)=>sp(x,y,size,c)+e(c,x,y,size*.14)
 const lights=(...points)=>points.map(([x,y,r,c=w])=>r<5?e(c,x,y,r):star(x,y,r,c)).join('')
 const ground=(c,edge)=>f(c,edge+'V450H-20Z')
 const sail=(x,y,r,k=1)=>t(x,y,(dark?l(foam,'M-27 21L0 -38L27 21L0 9Z',2.8):'')+f(deep,'M-27 21L0 -38L27 21L0 9Z')+f(b,'M0 -38L27 21L0 9Z')+f(w,'M-11 0L0 -22L11 0L0 -4Z')+f(teal,'M-5 18L0 32L5 18L0 15Z'),r,k)
 const glint=(x,y,len,c=w)=>t(x,y,f(c,'M-48 0L-8 -1L52 0L21 2L38 3H-32L-9 1Z'),0,len/100)
 const fir=(x,y,h,c=deep)=>t(x,y,f(c,'M0 -100L-12 -54H-9L-17 -31H-12L-22 -8H-3V0H3V-8H20L12 -31H17L8 -54H13Z'),0,h/100)
 const glowline=(c,path,size=2)=>wash(.13,l(c,path,size*4))+l(c,path,size)
 const scene=(id,title,de,alt,altDE,shapes,action,key)=>[id,title,de,alt,altDE,shapes,action,key]
 return {...art,deep,slate,violet,indigo,sky,mist,foam,sea,teal,orchid,rose,dark,wash,stage,glow,star,lights,ground,sail,glint,fir,glowline,scene}
}
