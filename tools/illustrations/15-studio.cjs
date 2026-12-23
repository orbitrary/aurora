'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Graphic arts','Gestaltung',[
  ['nib','Fountain pen','Füllfederhalter',0,
    p('M50 2L83 52L68 78H32L17 52Z')+w('M50 6V48',4)+d(50,49,9,W)+b(27,81,46,15,3,B),-35],
  ['picture','Picture frame','Bilderrahmen',7,
    b(2,12,96,76,4)+b(9,19,82,62,2,W)+d(69,35,10)+p('M14 76L36 42L55 61L67 51L86 76Z'),-9],
  ['crop','Crop area','Bildausschnitt',14,
    b(29,29,42,42,3,B)+v('M20 3V80H97M3 20H80V97',9)+w('M34 59L46 44L54 54L62 47',3)],
  ['grid','Page grid','Seitenraster',1,
    b(6,5,88,90,4)+b(14,13,72,74,2,W)+b(21,20,58,14,1,B)+m(3,i=>b(21+i*20,40,17,39,1,i===2?B:V))],
  ['vector','Bézier curve','Bézierkurve',8,
    v('M11 80C11 4 89 4 89 80',7)+l('M11 23H89',B,4)+m(2,i=>t(78*i,0,d(11,23,7)+b(3,72,16,16,2,B)))+b(42,15,16,16,2)],
  ['colors','Paint palette','Farbpalette',15,
    p('M48 9C-12 9-9 96 53 91C87 87 44 59 79 58C116 57 88 8 48 9')+[[22,43],[39,27],[63,28],[78,43]].map(([x,y])=>d(x,y,7,W)).join('')+d(31,66,8)],
  ['swatch','Color swatches','Farbfächer',2,
    m(3,i=>g([57,25,-8][i],b(22,4,27,90,4,i===1?B:V)+w('M24 28H47M24 51H47',3),35,79))+d(35,79,6,W)],
  ['easel','Painting easel','Staffelei',9,
    l('M50 7V82M33 59L17 94M66 59L82 94',B,6)+b(13,16,74,53)+b(19,22,62,41,2,W)+q('M20 61L39 41L52 50L66 30L80 61Z')+d(39,31,6,V)+b(6,69,88,7)],
  ['paintbrush','Paintbrush','Pinsel',16,
    p('M40 56C45 47 39 1 50 1C61 1 55 47 60 56Z')+b(37,49,26,12,2,B)+q('M38 65H62C76 88 50 103 20 94Q35 91 38 65')+w('M52 72Q55 82 43 88',3),39],
  ['projector','Slide projector','Diaprojektor',3,
    b(3,20,94,58,9)+m(2,i=>b(14+i*58,78,13,8,2,B))+d(66,49,22,W)+d(66,49,16)+s(66,49,9,W)+w('M13 44H32M13 54H32M13 64H32',3)+d(17,31,4,W)]
]]
