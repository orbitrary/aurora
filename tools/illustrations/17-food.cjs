'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Kitchen','Küche',[
  ['bread','Fresh bread','Frisches Brot',0,
    b(1,22,98,57,27)+m(3,i=>t(i*20,0,w('M21 25L33 48',6)))+l('M14 71Q48 81 86 71',B,6),-21],
  ['coffee','Coffee break','Kaffeepause',7,
    r(75,53,18,B,8)+p('M8 32H73V53Q73 82 41 82Q8 82 8 53Z')+w('M19 48Q19 70 40 70')+b(7,85,79,8,4,B)+m(3,i=>t(15*i,0,l('M25 25Q32 17 24 11L24 6',B,4)))],
  ['citrus','Citrus slice','Zitrusscheibe',14,
    d(48,54,41,V)+d(48,54,34,W)+d(48,54,30)+m(8,i=>g(i*45,w('M48 54V23'),48,54))+p('M58 14Q68 1 98 4Q81 24 58 14')],
  ['cherries','Cherries','Kirschen',1,
    l('M26 70Q48 47 50 6L73 68',B,5)+p('M47 13Q25-1 7 30Q31 34 47 13')+m(2,i=>t(46*i,0,d(27,70,23,V)+w('M13 68Q14 61 20 59')))],
  ['noodles','Bowl of noodles','Nudelschale',8,
    l('M49 58L75 5M55 58L92 14',B,5)+p('M4 45H96Q95 86 50 86Q5 86 4 45')+b(30,84,40,9,3,B)+w('M15 54H85M22 64H77')+m(2,i=>t(i*15,0,v('M27 37Q37 28 27 21Q20 14 29 6',4)))],
  ['maki','Sushi rolls','Sushirollen',15,
    m(3,i=>t([29,4,54][i],[4,46,46][i],b(0,11,43,35,7,i===0?B:V)+o(21,12,22,12,i===0?B:V)+o(21,12,17,8,W)+o(21,12,9,5,i===0?V:B)))],
  ['apple','Apple','Apfel',2,
    p('M48 31C-22 2 17 114 50 91C87 114 116 6 48 31Z')+l('M49 34Q48 19 39 7',B,5)+q('M51 24Q57-1 82 6Q69 27 51 24')+w('M27 61Q25 47 34 43')],
  ['pie','Fruit pie','Obstkuchen',9,
    o(50,59,46,27,B)+o(50,47,46,29)+m(4,i=>t(17*i,0,w('M14 35L33 60M33 35L14 60',3)))+d(50,19,10)+l('M53 15L65 3',B,4)],
  ['carton','Milk carton','Milchpackung',16,
    p('M22 25V91H78V25L63 9H37Z')+q('M60 26L64 10L78 25V91H60Z')+b(34,3,33,8,2,B)+w('M25 27H57M22 79H59')+u('M41 39Q16 68 41 68T41 39')],
  ['spices','Salt and pepper','Salz und Pfeffer',3,
    m(2,i=>t(45*i,i*8,b(8,28,39,58,8,i?B:V)+b(12,10,31,18,8,i?V:B)+m(3,j=>d(19+j*8,18,2,W))+w('M16 43H39M16 69H39',3)+s(28,55,8,W)))]
]]
