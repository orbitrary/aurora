'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Commerce','Handel',[
  ['bag','Shopping bag','Einkaufstasche',10,
    l('M30 37V24A20 20 0 0 1 70 24V37',B,7)+p('M16 29H84L94 93H6Z')+d(30,40,4,W)+d(70,40,4,W)+s(50,61,17,W),-9],
  ['payment','Payment card','Zahlungskarte',17,
    b(2,18,96,65,7)+b(2,30,96,15,0,B)+b(11,53,17,13,2,W)+w('M12 73H54M71 73H88',4),-14],
  ['coins','Coin stack','Münzstapel',4,
    m(4,i=>t(0,-i*14,b(5,68,57,17,3)+o(33,84,28,8)+o(33,68,28,9,W)+o(33,68,27,6)))+d(69,62,28)+r(69,62,21,W,3)+s(69,62,15,W)],
  ['store','Storefront','Ladenfront',11,
    b(11,29,78,62)+b(21,54,22,37,2,W)+b(51,54,29,25,2,W)+m(5,i=>t(i*18,0,p('M9 10H23V35Q14 49 5 35Z',i%2?V:B)))+b(9,8,86,8,3,B)],
  ['package','Parcel','Paket',18,
    p('M4 27L50 5L96 27V73L50 96L4 73Z')+q('M50 50L96 27V73L50 96Z')+w('M5 28L50 50L95 28M50 50V94M27 17L72 39V58',4)+w('M16 56L31 63',5)],
  ['tag','Price tag','Preisschild',5,
    p('M5 40L38 7H92V61L58 95Z')+d(74,25,9,W)+l('M75 26L96 4',B,5)+w('M30 45L61 76M43 32L57 46',4)],
  ['cart','Shopping cart','Warenkorb',12,
    v('M4 12H16L29 69H82',7)+q('M19 24H98L86 59H27Z')+w('M36 33L40 50M56 33V50M76 33L72 50',3)+d(36,84,9)+d(76,84,9)],
  ['barcode','Barcode','Strichcode',19,
    m(10,i=>b(7+i*9,21,[6,3,4,7,3,4,3,6,3,4][i],i%3?43:53,0,i%3?V:B))+l('M9 83H90',K,3)],
  ['receipt','Receipt','Kassenbon',6,
    p('M16 6H84V94L72 85L61 94L50 85L39 94L28 85L16 94Z')+b(23,14,54,11,2,B)+m(3,i=>t(0,i*12,w('M26 37H48M63 37H73',3)))+w('M26 74H74'),13],
  ['gift','Gift box','Geschenkbox',13,
    v('M50 35C0 37 15-13 50 35C84-13 99 37 50 35',7)+b(12,50,76,43)+b(5,34,90,18,3,B)+b(43,34,14,59,0,B)+w('M12 52H41M59 52H88',3)]
]]
