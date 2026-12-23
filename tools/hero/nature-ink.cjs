// Flat ink, paper and optical accents. Each plate owns its entire composition.
module.exports=art=>{
 const {p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,layer}=art
 const dark=g==='#151936'
 const [ink,shade,ridge,blue,ice,light,iris]=dark ?
   ['#090D28','#1B2253','#45498B','#317ACE','#5ED5ED','#DFEAFF','#7C5DD4'] :
   ['#18183E','#373479','#6864BE','#295AC5','#6BE1E9','#FCFAFF','#8051E2']
 const paper=f(g,'M0 0H1200V440H0Z')
 const slope=(c,edge)=>f(c,edge+'V440H0Z')
 const fleck=(c,x,z,width)=>t(x,z,f(c,'M-49 0L45 -1L22 1H5L20 3L-29 4L-15 2Z'),0,width/100)
 const stars=(...points)=>points.map(([x,z,r,c=r>4?b:p])=>r>4?sp(x,z,r,c):e(c,x,z,r)).join('')
 const pine=(c,x,z,q)=>t(x,z,f(c,'M-4 0V-21L-30 -18L-12 -54L-23 -50L-9 -87L-15 -85L0 -133L15 -86L10 -89L23 -53L13 -55L33 -24L5 -25V0Z'),0,q)
 const leaf=(c,x,z,ang,q=1,vein=light)=>t(x,z,f(c,'M0 0Q-50 -40 0 -107Q55 -32 0 0Z')+f(vein,'M0 0L-3 -18L0 -84L2 -24Z'),ang,q)
 const trail=(c,x,z,ang,q)=>t(x,z,f(c,'M0 0Q-2 0 -2 -2L0 -137L2 -2Q2 0 0 0Z')+sp(0,0,9,c),ang,q)
 const plate=(slug,title,de,enAlt,deAlt,drawing,anim,key)=>[slug,title,de,enAlt,deAlt,paper+drawing,anim,key]
 return {...art,ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer}
}
