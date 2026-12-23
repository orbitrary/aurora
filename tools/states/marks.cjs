// Angular symbols for 50 states. The origin lies at the symbol's visual centre.
const ink='#151939',a='#7146DA',b='#1965D4',p='#FFFFFF',mist='#F2F1FF'
const paint=(fill,stroke,width)=>' fill="'+fill+'"'+(width?' stroke="'+stroke+'" stroke-width="'+width+'"':'')
const path=(d,fill=a,width=3.6,c=ink)=>'<path d="'+d+'"'+paint(fill,c,width)+'/>'
const line=(d,c=ink,w=4)=>path(d,'none',w,c)
const field=(d,c=a)=>path(d,c,0)
const rect=(x,y,w,h,fill=p,r=7,t=3.6,c=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"'+paint(fill,c,t)+'/>'
const dot=(cx,cy,r,fill=b,t=0,c=ink)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+paint(fill,c,t)+'/>'
const place=(x,y,obj,rot=0,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+obj+'</g>'
const star=(x,y,r=8,f=b)=>place(x,y,field('M0-12L3-3L11 0L3 3L0 12L-3 3L-11 0L-3-3Z',f),0,r/12)
const point=(x,y)=>dot(x,y,3)
const l=(d,w=5)=>line(d,p,w)
const notice=(x,y)=>dot(x,y,18,b,3.8,ink)+l('M'+x+' '+(y-10)+'v11',4)+dot(x,y+9,2.4,p)
const check=(x,y)=>place(x,y,dot(0,0,20,b,3.8,ink)+l('M-10 0L-2 8L10-8',5))
const avatar=(x,y,f,scale=1)=>place(x,y,path('M-23 27V19Q-23 4 0 4Q23 4 23 19V27Z',f)+dot(0,-14,14,mist,3.6),0,scale)
const arrow=(x,y,angle,fill=p)=>place(x,y,line('M-14-2L0-17L14-2M0-16V17',fill,6),angle)
const mail=(color=a)=>rect(-48,-34,96,68,color,8)+l('M-39-21L0 9L39-21M-39 23L-18 2M39 23L18 2',4.6)
const cloud=()=>path('M-30 24A22 22 0 0 1-30-20A30 30 0 0 1 27-21A22 22 0 0 1 30 24Z')
const corners=(dx=0)=>place(dx,0,line('M-49-32V-48H-31M49-32V-48H31M49 32V48H31M-49 32V48H-31',b,5))
const marks={
 empty:path('M-35-42H19L35-26V43L0 20L-35 43Z',a)+field('M19-42L35-26H19Z',mist)+l('M-16-18H5M-16-5H17',4.5)+star(40,24,17,b),
 search:place(-7,-8,line('M18 18L48 48',ink,16)+line('M20 20L48 48',a,9)+dot(0,0,35,p,4)+dot(0,0,27,a)+star(-3,0,17,p)) +line('M33-22L50-31M28-31L36-42',b,4),
 filtered:path('M-51-36H51L15 0V34L-13 47V2Z',a)+l('M-27-24H17M0 5V24',5)+place(38,23,dot(0,0,17,b,3.4)+l('M-6-6L6 6M-6 6L6-6',4)),
 locked:line('M-24-10V-27A24 24 0 0 1 24-27V-10',ink,15)+line('M-24-10V-27A24 24 0 0 1 24-27V-10',mist,8)+rect(-40,-14,80,61,a,9)+dot(0,9,10,p)+field('M-4 12H4L8 30H-8Z',p)+star(49,16,12,b),
 offline:place(0,0,line('M-63-4H-40M63-4H42',ink,7)+rect(-46,-18,31,34,a,7)+rect(17,-18,30,34,b,7)+line('M-13-8H-4M-13 6H-4',ink,5)+line('M18-20V18M-15-20V18',ink,7)+line('M-19-33L-27-42M-3-32V-45M15 29L25 40M-2 29V43',a,4),-25),
 maintenance:path('M-42 32L-5-5A28 28 0 0 1 32-43L13-23L29-7L48-27A28 28 0 0 1 11 11L-26 48Z')+dot(-26,31,5,p)+path('M22 30L34 23L47 30V44L34 51L22 44Z',b,3)+dot(34,37,5,p),
 '404':path('M-53 40V-30L-19-42L18-30L53-42V30L18 42L-19 30Z',p)+field('M-18-39L17-27V39L-18 27Z',mist)+line('M-19-42V30M18-30V42',ink,3)+line('M-36 19C-28-14 3 19 29-19',a,5)+dot(-36,19,6,b)+place(30,-19,dot(0,0,16,a,3.5)+l('M-5-5L5 5M-5 5L5-5',4)),
 success:path('M0-50L43-31V2Q38 33 0 52Q-38 33-43 2V-31Z')+l('M-22 0L-6 16L22-16',8)+star(41,32,14),
 loading:[0,1,2,3,4,5,6].map(i=>place(0,0,line('M0-27V-44',i%3===0?b:a,9),i*45)).join('')+star(0,0,15,ink),
 upload:place(0,5,cloud())+arrow(0,-2,0)+line('M-31 45H31',b,6),
 files:path('M-52 37V-36H-7L4-24H49V37Z',p)+path('M-52 37L-41-13H58L47 37Z',a)+l('M-23 1H3',5)+star(38,28,12,p),
 messages:place(0,2,mail(),-8)+dot(39,-34,13,b,3)+star(39,-34,8,p),
 notifications:dot(0,-40,9,b,3)+dot(0,35,12,p,3.6)+path('M-43 30Q-30 14-30-10C-30-52 30-52 30-10Q30 14 43 30Z')+l('M-15-5Q-16-19-4-22',4)+line('M38-34Q47-25 46-13M-38-34Q-47-25-46-13',b,4),
 'server-error':[-42,-13,16].map(y=>rect(-45,y,90,25,a,5)+dot(-32,y+12,4,p)+line('M-19 '+(y+12)+'h23',p,4)).join('')+notice(37,25),
 timeout:path('M-33-41H33C33-15 9-9 9 0C9 9 33 15 33 41H-33C-33 15-9 9-9 0C-9-9-33-15-33-41Z',p)+field('M-22-29H22Q18-17 0-7Q-18-17-22-29ZM-23 34L0 14L23 34Z')+rect(-39,-50,78,11,b,4,3)+rect(-39,38,78,11,b,4,3)+dot(0,6,3,b),
 'sign-in':place(3,0,path('M-8-13H47L60 0L47 13H37L30 5L22 13H-8A29 29 0 1 1-8-13Z',a)+dot(-36,0,9,p)+l('M1-4H39',3.8),-38)+star(31,35,11),
 drafts:rect(-41,-46,70,94,p,8)+line('M-25-26H15M-25-10H4M-25 28H-5',b,4)+place(24,7,path('M-10-44H10V28L0 44L-10 28Z')+l('M-9-29H9M-9 27H9',4),32),
 calendar:rect(-47,-38,94,83,p,9)+rect(-47,-37,94,23,a,6)+line('M-25-47V-28M25-47V-28',ink,7)+[-19,0,19].flatMap(x=>[2,25].map(y=>dot(x,y,x===0&&y===25?8:4,x===0&&y===25?b:a))).join(''),
 update:line('M-42-5A42 42 0 0 1 32-27M42 5A42 42 0 0 1-32 27',a,9)+field('M40-14L9-20L39-46ZM-40 14L-9 20L-39 46Z',a)+arrow(0,0,0,b),
 comments:path('M-37-37H37Q49-37 49-25V17Q49 29 37 29H-7L-29 46V29H-37Q-49 29-49 17V-25Q-49-37-37-37Z')+[-20,0,20].map(x=>dot(x,-4,6,p)).join('')+star(41,-37,13,b),
 download:path('M-35-48H9L36-21V47H-35Z',p)+path('M9-48V-21H36Z',b,3)+arrow(0,3,180,a)+line('M-17 32H17',b,5),
 trash:path('M-33-25H33L28 46H-28Z')+place(1,1,line('M-40-36H40M-13-36V-46H13V-36',ink,7),-6)+l('M-13-9L-10 26M0-9V26M13-9L10 26',4),
 cart:path('M-35-25H54L40 17H-26Z')+line('M-55-41H-39L-24 30H38',ink,5)+dot(-16,43,7,b,3)+dot(32,43,7,b,3)+l('M-15-14H27M-10 1H18',4),
 orders:path('M-47-24L0-48L47-24V26L0 50L-47 26Z',mist)+path('M-47-24L0-1V50L-47 26Z')+path('M0-1L47-24V26L0 50Z',b)+line('M-21-37L25-14V8',ink,5)+l('M-33 1L-14 11',4),
 receipt:path('M-36-46H36V47L18 37L0 47L-18 37L-36 47Z',p)+line('M-23-29H19M-23 17H21',a,6)+line('M-23-11H8M21-11h1M-23 2H3M21 2h1',ink,4)+star(39,7,12),
 favorites:path('M0 46L-40 7C-75-33-23-64 0-30C23-64 75-33 40 7Z')+l('M-34-13Q-31-30-18-24',5)+star(35,21,17,b),
 history:dot(0,0,40,p,4)+line('M-42-8A43 43 0 0 1 36-26',a,8)+field('M-43 7L-57-17L-26-12Z')+line('M1-25V1L18 13',ink,5)+dot(1,1,6,b),
 photos:place(3,0,rect(-49,-39,98,78,a,9)+field('M-39 25L-12-11L1 3L12-5L40 25Z',p)+dot(20,-19,8,mist),-7)+star(-47,-37,12,b),
 videos:rect(-52,-37,104,74,a,10)+field('M-10-16L16 0L-10 16Z',p)+[-24,-12,0,12,24].map(y=>rect(-44,y-3.5,8,7,p,1,0)+rect(36,y-3.5,8,7,p,1,0)).join(''),
 audio:path('M-22 27V-31L38-46V16H26V-19L-10-10V27Z')+dot(-29,30,15,a,4)+dot(19,20,15,b,4)+star(-43,-14,11,b),
 microphone:rect(-18,-49,36,64,a,18)+line('M-34-8V-1A34 34 0 0 0 34-1V-8M0 33V49M-17 49H17',ink,5)+l('M-45-40L45 40',12)+line('M-45-40L45 40',b,6),
 team:avatar(27,0,b,1.05)+avatar(-28,-1,b,1.05)+avatar(0,8,p,1.35)+star(0,-41,10,a),
 invites:place(-4,7,mail(),-5)+dot(34,-31,20,b,3.6)+l('M24-31H44M34-41V-21',5),
 contacts:rect(-37,-46,78,92,p)+path('M42-30H48V-6H42ZM42 0H48V22H42Z',b,3)+avatar(6,0,a,.94)+line('M-47-26H-28M-47 0H-28M-47 26H-28',ink,6),
 profile:corners()+avatar(0,1,a,1.23)+place(35,25,line('M-10 10L10-10',b,11),-5),
 tickets:place(0,0,path('M-52-30H52V-10A11 11 0 0 0 52 12V30H-52V12A11 11 0 0 0-52-10Z')+[-20,-7,7,20].map(y=>dot(19,y,2.7,p)).join('')+star(-15,0,20,p),-18)+star(45,34,11,b),
 expired:place(0,0,line('M-14 19H-32A19 19 0 0 1-32-19H-14M14-19H32A19 19 0 0 1 32 19H14M-32 0H-16M16 0H32',a,10),-35)+line('M-20-42L-11-25M11 25L20 42M-34-29L-25-20M25 20L34 29',b,5),
 verify:mail()+check(34,25),
 blocked:path('M-21-46H21L46-21V21L21 46H-21L-46 21V-21Z')+rect(-27,-5,54,10,p,4,0),
 sync:place(0,8,cloud())+rect(-23,-38,46,46,b,15)+l('M-7-25V-5M7-25V-5',6)+line('M-19 46H19',b,5),
 storage:path('M-52 13L-33-35H33L52 13Z',mist)+rect(-52,7,104,35,a,8)+l('M-36 24H-6')+dot(34,24,5,p)+notice(25,-24),
 corrupt:path('M-36-49H10L35-24V-6L1-16L6-4L-36-2Z',p)+path('M-36 7L15 5L10-5L35 4V46H-36Z')+path('M10-49V-24H35Z',b,3)+l('M-21 25H11',4),
 archive:rect(-42,-16,84,59,a,5)+rect(-51,-39,102,25,mist,5)+rect(-16,-1,32,12,p,4,0)+star(42,27,10,b),
 reports:line('M-49-44V43H52',ink,5)+rect(-35,-1,18,29,b,3,0)+rect(-5,-28,18,56,a,3,0)+rect(25,-12,18,40,b,3,0)+star(39,-36,10,a),
 tasks:rect(-38,-40,76,88,p,7)+rect(-18,-48,36,16,a,4)+line('M-19-13L-14-7L-5-18M-19 8L-14 14L-5 3',b,4)+line('M6-12H22M6 9H22M-19 29H22',a,4),
 location:line('M-18 33H-36L-48 49H48L36 33H18',ink,4)+path('M0 35C-14 13-34 2-34-15A34 34 0 0 1 34-15C34 2 14 13 0 35Z')+dot(0,-15,14,p)+dot(0,-15,6,b),
 weather:place(0,-4,cloud())+line('M-26 31L-34 45M-5 31L-13 45M16 31L8 45',b,5)+star(47,-29,14,b),
 battery:rect(-52,-25,93,50,p,7)+rect(41,-12,10,24,b,3,3)+rect(-44,-16,16,32,a,3,0)+path('M8-37L-11 4H4L-2 37L23-4H7Z',b,3.6),
 language:dot(0,0,45,mist,4)+line('M-44 0H44M0-45Q-39 0 0 45M0-45Q39 0 0 45M-36-26Q0-12 36-26M-36 26Q0 12 36 26',a,4)+place(38,-29,path('M-18-13H19V12H-4L-15 21V12H-18Z',b,3)+l('M-8-1H9',4)),
 'coming-soon':path('M-45 38L-16-45H16L45 38Z')+field('M-22-23H22L28-6H-28ZM-33 10H33L40 26H-40Z',p)+rect(-55,35,110,13,b,5,3)+star(37,-34,12,b)
}
module.exports={marks,ink,a,b,p,mist,paint,path,line,field,rect,dot,place,star}
