/* Aurora · Shared inks and vector primitives for full-width scenes. */
const palettes=[
 ['#7146DA','#1965D4','#151939','#F2F1FF','#FFFFFF','#E7E4FF','#D7D1FF','#B7AAFB','#ACD7FF','#7EB8FA','#413493'],
 ['#BCA6FF','#78B9FF','#F1F1FF','#151936','#FDFBFF','#202045','#31295E','#54438F','#1B3562','#31518E','#ADA5FC']
]
function art(dark){
 const [p,b,n,g,w,a,h,i,j,k,d]=palettes[+dark]
 const u=dark?'#302566':'#FCF8FF',v=dark?'#262357':'#353064',y=dark?'#64E7EC':'#00AAB5'
 const t=(x,y,s,r=0,q=1)=>'<g transform="translate('+x+' '+y+')'+(r?' rotate('+r+')':'')+(q!==1?' scale('+q+')':'')+'">'+s+'</g>'
 const path=(c,z)=>'<path fill="'+c+'" d="'+z+'"/>'
 const l=(c,z,b=2,d='')=>'<path fill="none" stroke="'+(dark&&c===v?'#958FD9':c)+'" stroke-width="'+b+'" stroke-linecap="round" stroke-linejoin="round"'+(d?' stroke-dasharray="'+d+'"':'')+' d="'+z+'"/>'
 const e=(c,x,y,r,s=r)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"/>'
 const o=(c,x,y,r,s=r,b=2)=>'<ellipse fill="none" stroke="'+c+'" stroke-width="'+b+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"/>'
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const sp=(x,y,r=12,c=w)=>t(x,y,path(c,'M0 -20Q2 -2 17 0Q2 2 0 20Q-2 2 -17 0Q-2 -2 0 -20'),0,r/20)
 const ship=(x,y,angle=28,q=.5)=>t(x,y,path(v,'M-41 38L0 -62 41 38 0 14Z')+path(p,'M0 -62L41 38 0 14Z')+path(w,'M-16 7L0 -33 16 7 0 0Z')+path(y,'M-7 24L0 56 7 24 0 20Z'),angle,q)
 const moon=(x,y,r,c=p)=>t(x,y,path(c,'M0 -100A100 100 0 1 0 100 0A86 86 0 0 1 0 -100'),0,r/100)
 const glow=(x,y,r,c=w)=>e(c,x,y,r)+e(c,x,y,r*1.35).replace('<ellipse','<ellipse opacity=".19"')
 const orbit=(x,y,r,angle=-26,tilt=.25,c=d)=>t(x,y,o(c,0,0,r,r*tilt)+e(c,-r,0,5),angle)
 const wheel=(r,x=0,y=0,c=p,count=12,len=11)=>t(x,y,rep(count,m=>t(0,0,l(c,'M0 -'+r+'v'+len,m%3?2:4),360*m/count)))
 const sun=(x,y,r,c=p)=>e(c,x,y,r*.7)+wheel(r,x,y,c,24,r*.18)
 const planet=(x,y,r,c=p,m=i)=>t(x,y,e(c,0,0,100)+path(m,'M-100 0A100 100 0 0 1 60 -80Q-17 -86 -31 -29T-100 0M-37 93Q0 85 12 38T99 -14A100 100 0 0 1 -37 93')+l(w,'M-85 -11Q-78 -17 -67 -42T-29 -80',3),9,r/100)
 const rock=(x,y,r,c=i,z=p)=>t(x,y,path(c,'M-75 -51L0 -100 80 -67 100 26 15 96 -78 67 -100 0Z')+path(z,'M0 -100L26 -24 -78 67 -100 0 -75 -51M26 -24L100 26 15 96Z')+path(w,'M0 -100L-75 -51 -100 0 -57 -36Z'),x+y,r/100)
 const layer=(s,key='subject')=>'<g data-layer="'+key+'">'+s+'</g>'
 return {p,b,n,g,w,a,h,i,j,k,d,u,v,y,t,f:path,l,e,o,rep,sp,ship,moon,glow,orbit,wheel,sun,planet,rock,layer}
}
module.exports={art,palettes}
