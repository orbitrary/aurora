'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Outdoors','Unterwegs',[
  ['pack','Backpack','Rucksack',10,
    r(50,17,13,B,6)+b(6,46,88,42,8,B)+b(16,12,68,83,17)+b(25,57,50,27,6,B)+w('M18 37H82M31 65H69M37 32V43M63 32V43',4)],
  ['camera','Camera','Kamera',17,
    b(3,25,94,63,9)+p('M22 28L35 11H65L78 28Z')+d(50,55,25,W)+d(50,55,19)+d(42,49,6,W)+w('M76 37H87')],
  ['path','Trail map','Wanderkarte',4,
    p('M3 16L35 6L65 16L97 6V82L65 94L35 82L3 94Z')+q('M35 6L65 16V94L35 82Z')+w('M17 74C18 40 56 80 50 42Q48 24 83 28')+d(17,74,6,W)+d(83,28,6,W)],
  ['rope','Climbing rope','Kletterseil',11,
    m(3,i=>t(i*9,0,v('M42 8C8 8 8 89 42 89C76 89 76 8 42 8',6)))+b(9,35,81,28,7,B)+w('M15 43H84M16 54H84')+l('M78 54L94 78',B,6),13],
  ['buoy','Life buoy','Rettungsring',18,
    r(50,50,34,V,22)+m(4,i=>g(i*90,p('M37 7L63 7L57 29H43Z',B)))+r(50,50,30,W,2),40],
  ['clip','Carabiner','Karabiner',5,
    v('M77 34A28 28 0 0 0 21 34L32 78A18 18 0 0 0 68 78L77 34Z',11)+g(12,b(63,36,19,35,5,B)+w('M68 43H77M68 63H77',3),72,56),25],
  ['torch','Flashlight','Taschenlampe',12,
    p('M21 27H79V43L66 59V95H34V59L21 43Z')+b(17,20,66,13,5,B)+w('M29 43H71M48 69V79',5)+l('M28 12L23 5M50 11V2M72 12L77 6',B,4),32],
  ['float','Fishing float','Angelschwimmer',19,
    l('M56 18Q82 33 37 81M38 81Q24 93 9 83',K,3)+g(27,p('M50 21Q11 55 50 86Q89 55 50 21')+l('M50 29V6',B,7)+w('M33 44H67M34 57H66',6))+l('M4 63H25M70 63H95',B,5)],
  ['board','Surfboard','Surfbrett',6,
    p('M50 1C13 39 29 85 32 97H68C71 85 87 39 50 1')+q('M50 1C87 39 71 85 68 97H50Z')+w('M32 43L68 62M32 56L68 75M33 71L67 88'),34],
  ['wheel','Ship wheel','Steuerrad',13,
    m(8,i=>g(i*45,l('M50 9V50',B,5)+d(50,6,6,V)))+r(50,50,30,V,9)+d(50,50,12,V)+d(50,50,6,W)]
]]
