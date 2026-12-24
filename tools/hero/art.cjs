/* Aurora · Shared inks and vector primitives for full-width scenes. */
const palettes=[
 ['#7146DA','#1965D4','#151939','#F2F1FF','#FFFFFF','#E7E4FF','#D7D1FF','#B7AAFB','#ACD7FF','#7EB8FA'],
 ['#BCA6FF','#78B9FF','#F1F1FF','#151936','#FDFBFF','#202045','#31295E','#54438F','#1B3562','#31518E']
]
function art(dark){
 const [p,b,n,g,w,a,h,i,j,k]=palettes[+dark]
 const t=(x,y,s,r=0,q=1)=>'<g transform="translate('+x+' '+y+')'+(r?' rotate('+r+')':'')+(q!==1?' scale('+q+')':'')+'">'+s+'</g>'
 const path=(c,z)=>'<path fill="'+c+'" d="'+z+'"/>'
 const rounded=' stroke-linecap="round" stroke-linejoin="round"'
 const l=(c,z,b=2,d='')=>'<path fill="none" stroke="'+c+'" stroke-width="'+b+'"'+rounded+(d?' stroke-dasharray="'+d+'"':'')+' d="'+z+'"/>'
 const e=(c,x,y,r,s=r)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"/>'
 const o=(c,x,y,r,s=r,b=2,round=false)=>'<ellipse fill="none" stroke="'+c+'" stroke-width="'+b+'"'+(round?rounded:'')+' cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"/>'
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const sp=(x,y,r=12,c=w)=>t(x,y,path(c,'M0 -20Q2 -2 17 0Q2 2 0 20Q-2 2 -17 0Q-2 -2 0 -20'),0,r/20)
 const moon=(x,y,r,c=p)=>t(x,y,path(c,'M0 -100A100 100 0 1 0 100 0A86 86 0 0 1 0 -100'),0,r/100)
 const wheel=(r,x=0,y=0,c=p,count=12,len=11)=>t(x,y,rep(count,m=>t(0,0,l(c,'M0 -'+r+'v'+len,m%3?2:4),360*m/count)))
 const planet=(x,y,r,c=p,m=i)=>t(x,y,e(c,0,0,100)+path(m,'M-100 0A100 100 0 0 1 60 -80Q-17 -86 -31 -29T-100 0M-37 93Q0 85 12 38T99 -14A100 100 0 0 1 -37 93')+l(w,'M-85 -11Q-78 -17 -67 -42T-29 -80',3),9,r/100)
 const rock=(x,y,r,c=i,z=p)=>t(x,y,path(c,'M-75 -51L0 -100 80 -67 100 26 15 96 -78 67 -100 0Z')+path(z,'M0 -100L26 -24 -78 67 -100 0 -75 -51M26 -24L100 26 15 96Z')+path(w,'M0 -100L-75 -51 -100 0 -57 -36Z'),x+y,r/100)
 const layer=(s,key='subject')=>'<g data-layer="'+key+'">'+s+'</g>'
 return {dark,p,b,n,g,w,a,h,i,j,k,t,f:path,l,e,o,rep,sp,moon,wheel,planet,rock,layer}
}
module.exports={art,palettes}
