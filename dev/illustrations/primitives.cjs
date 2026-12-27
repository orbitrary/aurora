'use strict'
// 100 × 100 local coordinate system. W cuts holes in the silhouette, P is a tint.
const V='primary',B='accent',K='text-primary',W='background-primary',P='background-secondary'
const colors={[V]:'#7045DA',[B]:'#1664DB',[K]:'#1C1940',[W]:'#FAF9FF',[P]:'#F3F2F9'}
function paint(c,a='fill'){
 const x=colors[c]
 if(!x)throw Error('Missing pigment '+c)
 return a+'="'+x+'" style="'+a+':var(--orb-'+c+',var(--color-'+c+','+x+'))"'
}
const line=(c,n)=>'fill="none" stroke-width="'+n+'" '+paint(c,'stroke')
const p=(a,c=V)=>'<path d="'+a+'" '+paint(c)+'/>',q=a=>p(a,B),u=a=>p(a,W)
const l=(a,c=K,n=4)=>'<path d="'+a+'" '+line(c,n)+'/>',w=(a,n=4)=>l(a,W,n),v=(a,n=4)=>l(a,V,n)
const d=(x,y,n,c=B)=>'<circle cx="'+x+'" cy="'+y+'" r="'+n+'" '+paint(c)+'/>'
const o=(x,y,a,z,c=V)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+z+'" '+paint(c)+'/>'
const r=(x,y,n,c=V,h=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+n+'" '+line(c,h)+'/>'
const b=(x,y,a,z,h=4,c=V)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+z+'" rx="'+h+'" '+paint(c)+'/>'
const g=(a,item,x=50,y=50)=>a?'<g transform="rotate('+a+' '+x+' '+y+')">'+item+'</g>':item
const t=(x,y,item,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+item+'</g>'
// Place a drawing's local focal point at the centre of the 100 × 100 stage.
const center=(x,y,k,item)=>'<g transform="translate(50 50) scale('+k+') translate('+(-x)+' '+(-y)+')">'+item+'</g>'
const soft=(n,h)=>'<g opacity="'+n+'">'+h+'</g>'
const s=(x,y,n,c=B)=>t(x,y,p('M0-10C1-3 3-1 9 0C3 1 1 3 0 10C-1 3-3 1-9 0C-3-1-1-3 0-10Z',c),n/10)
const m=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
module.exports={V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t,center,soft}
