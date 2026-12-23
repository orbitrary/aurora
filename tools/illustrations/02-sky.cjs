'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Deep sky','Tiefer Weltraum',[
  ['quasar','Quasar','Quasar',10,
    q('M46 47L37 1L58 43L63 97L42 57Z')+o(50,50,48,15)+d(50,50,23,V)+d(50,50,15,W)+w('M9 49Q45 67 90 49',3)+s(50,50,10,B),29],
  ['corona','Solar corona','Sonnenkorona',17,
    m(12,i=>g(i*30,i%2?l('M50 4V12',B,5):p('M50 0L45 14H55Z')))+d(50,50,31,V)+w('M28 52Q28 33 46 28M72 50Q70 68 54 72',4)+d(36,61,3,W)],
  ['asteroids','Asteroid field','Asteroidenfeld',4,
    p('M14 30L34 12L55 19L63 39L46 58L14 56L6 46Z')+q('M59 66L83 47L96 74L72 92Z')+p('M72 15L86 11L93 22L83 32ZM23 72L37 69L42 87L18 83Z')+d(29,31,8,W)+d(46,43,4,W)+d(72,73,4,W)],
  ['jet','Shooting stars','Sternschnuppen',11,
    p('M6 80L56 22L48 39L73 29Z')+s(78,20,20)+q('M34 94L60 57L68 62Z')+s(72,51,13,V)+s(20,33,10,V)+l('M16 91L33 73M70 87L88 69',B,3)],
  ['binary','Binary system','Doppelstern',18,
    l('M23 77C-14 40 48-5 75 29C113 74 42 100 23 77Z',K,2.5)+d(36,41,26,V)+s(36,41,14,W)+d(71,68,17)+s(71,68,9,W)+d(78,33,5)+d(22,76,5,V)],
  ['supernova','Supernova','Supernova',5,
    m(9,i=>g(i*40,q('M50 1L45 27L55 26Z')))+p('M50 8L57 34L75 24L66 43L92 50L66 57L75 76L57 66L50 92L43 66L25 76L34 57L8 50L34 43L25 24L43 34Z')+s(50,50,15,W),12],
  ['terminator','Dawn on the horizon','Morgen am Horizont',12,
    m(7,i=>g(i*22.5-67.5,l('M50 9V17',B,5),50,55))+p('M20 53A30 30 0 0 1 80 53Z')+q('M3 62Q50 53 97 62Q50 121 3 62')+w('M27 67H52M44 76H67',3)],
  ['celestial','Celestial sphere','Himmelskugel',19,
    d(50,50,40,V)+g(30,o(50,50,22,40,B)+w('M50 11V90M12 50H89M21 27Q50 42 79 27M21 73Q50 58 79 73',3))+r(50,50,42,V,3)+s(73,16,13,K)],
  ['spiral','Spiral galaxy','Spiralgalaxie',6,
    p('M2 57C10-13 104-12 87 49Q70 7 28 37Z')+g(180,q('M2 57C10-13 104-12 87 49Q70 7 28 37Z'))+o(50,50,22,16)+s(50,50,12,W),-27],
  ['eclipse','Lunar eclipse','Mondfinsternis',13,
    d(47,54,38,V)+d(59,42,37,W)+d(60,40,34)+s(73,45,11,W)+d(45,28,3,W)+d(41,49,2,W)+l('M10 28L17 33M6 66L12 63M37 93L39 85',V,4)]
]]
