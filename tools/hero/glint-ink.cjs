// The glint scenes use a 600 × 220 drawing grid inside the full panorama.
// Keep the scale on the stage so the animation group has no fixed transform.
module.exports=art=>{
 const {dark,g,f,t,layer}=art
 const [slate,teal,lilac,spark,ink,shade,steel,violet,orchid]=dark?
  ['#29275D','#74E0E2','#8563D9','#FDFBFF','#0F122D','#55458F','#A4B5EF','#463690','#CA8DF7']:
  ['#302A63','#26B8CA','#AC95F8','#5545AF','#171634','#524197','#5D66A5','#5545AF','#C7A0F1']
 const paper=f(g,'M0 0H1200V440H0Z')
 const star=(c,x,y,size=1)=>t(x,y,f(c,'M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10Z'),0,size)
 const glass=(opacity,shape)=>'<g opacity="'+opacity+'">'+shape+'</g>'
 const glints=shapes=>layer(shapes,'glints')
 const scene=(id,title,de,alt,altDE,seconds,shapes,action='glints')=>[
  id,title,de,alt,altDE,paper+'<g transform="scale(2)">'+shapes+'</g>',action,'glints',seconds
 ]
 return {...art,slate,teal,lilac,spark,ink,shade,steel,violet,orchid,star,glass,glints,scene}
}
