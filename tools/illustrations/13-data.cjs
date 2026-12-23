'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Data and insights','Daten und Analysen',[
  ['bars','Bar chart','Balkendiagramm',0,
    m(5,i=>b(6+18*i,[60,42,18,34,8][i],14,[24,42,66,50,76][i],2,i===4?B:V))+l('M4 92H96',K,4)],
  ['distribution','Distribution','Verteilung',7,
    p('M44 8A42 42 0 1 0 92 56H44Z')+q('M50 2A48 48 0 0 1 98 50H50Z')+d(48,52,21,W)+w('M46 51L19 79',4)],
  ['scatter','Scatter plot','Streudiagramm',14,
    l('M8 6V92H94',K,4)+v('M18 75L89 17',3)+[[21,61],[30,78],[42,43],[45,65],[60,31],[66,51],[76,12],[88,33]].map(([x,y],i)=>d(x,y,6,i%2?V:B)).join('')],
  ['trend','Trend forecast','Trendprognose',1,
    p('M6 84V63L32 36L55 52L92 14V84Z')+l('M6 51L31 24L54 40L87 7M65 7H87V29',B,5)+w('M19 72H76')],
  ['funnel','Filter by criteria','Nach Kriterien filtern',8,
    p('M4 10H96L62 54V81L38 94V54Z')+w('M17 25H83M30 40H70',4)+b(3,4,94,11,3,B)],
  ['table','Data table','Datentabelle',15,
    b(5,9,90,81,7)+b(5,9,90,21,6,B)+w('M6 29H94M6 50H94M6 70H94M34 30V90M65 30V90',3)+w('M14 19H43')],
  ['sort','Sort by size','Nach Größe sortieren',2,
    m(4,i=>b(5,11+i*22,58-i*12,13,2))+l('M79 9V87M63 70L79 87L95 70',B,8)],
  ['uptime','Uptime','Verfügbarkeit',9,
    r(50,50,39,V,9)+l('M5 53H28L40 30L55 72L67 45L75 53H95',B,6)],
  ['storage','Database','Datenbank',16,
    m(3,i=>t(0,i*23,p('M10 21V39C10 58 90 58 90 39V21Z',i===1?B:V)+o(50,21,40,13,W)+o(50,20,40,10,i===1?B:V)+d(72,40,3,W)))],
  ['matrix','Heat map','Heatmap',3,
    m(5,i=>m(5,j=>b(5+i*18,5+j*18,15,15,2,(i+j)%3===1?V:B)))+w('M13 68L32 35L49 50L83 13',4)]
]]
