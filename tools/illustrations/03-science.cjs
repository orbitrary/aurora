'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Laboratory','Labor',[
  ['helix','Double helix','Doppelhelix',0,
    l('M28 10H72M34 17H66M34 34H66M28 44H72M28 56H72M34 66H66M34 83H66M28 90H72',K,3)+v('M26 2C26 35 74 15 74 50S26 65 26 98',8)+l('M74 2C74 35 26 15 26 50S74 65 74 98',B,8),26],
  ['magnet','Horseshoe magnet','Hufeisenmagnet',7,
    p('M9 12H34V54A16 16 0 1 0 66 54V12H91V54A41 41 0 1 1 9 54Z')+b(9,8,25,22,2,B)+b(66,8,25,22,2,B)+w('M16 19H27M73 19H84M78 14V24',3),35],
  ['pipette','Pipette','Pipette',14,
    g(41,b(38,10,24,64,5)+b(34,24,32,8,4,B)+b(42,0,16,27,8,B)+p('M38 69L50 91L62 69Z')+w('M45 42V65',3))+p('M25 81Q9 99 25 99T25 81',B)],
  ['microscope','Microscope','Mikroskop',1,
    l('M49 34H57A24 24 0 0 1 57 82H39',B,13)+g(25,b(21,8,27,47)+b(18,9,33,9,3,B)+b(27,0,15,62,2,B),34,39)+d(48,34,11,V)+d(48,34,5,W)+b(6,66,46,8)+b(13,86,80,10)],
  ['molecule','Molecule','Molekül',8,
    l('M16 31L48 53L82 26M48 53L29 84M48 53L77 79',K,5)+d(16,31,14)+d(48,53,19,V)+d(82,26,15,V)+d(29,84,10)+d(77,79,12)+d(44,48,5,W)],
  ['rack','Test tube rack','Reagenzglasständer',15,
    m(3,i=>t(i*29,0,b(11,10,19,71,9,i%2?V:B)+b(7,7,27,6,3,i%2?V:B)+b(15,17,11,15+i*8,3,W)))+v('M5 89H95M4 54H96',7)],
  ['flask','Conical flask','Erlenmeyerkolben',2,
    p('M36 8H64V40L92 82Q96 95 83 95H17Q4 95 8 82L36 40Z')+u('M43 14H57V42L68 59Q53 51 30 63L43 42Z')+b(29,5,42,8,4,B)+d(36,77,6,W)+d(51,66,3,W)+d(65,81,4,W),9],
  ['caliper','Measuring scale','Messskala',9,
    b(3,29,94,42,4)+m(9,i=>w('M'+(10+i*10)+' 31v'+(i%2?12:19),3))+b(28,57,38,25,3,B)+w('M36 68H58',3),-35],
  ['elements','Periodic table','Periodensystem',16,
    m(6,i=>m([4,3,2,2,3,4][i],j=>b(4+i*16,70-16*j,12,12,2,i===0||i===4?V:B)))+b(4,6,12,12,2)+b(84,6,12,12,2,B)+d(49,23,12,V)+s(49,23,8,W)],
  ['cell','Cell division','Zellteilung',3,
    p('M50 28C33 10 5 20 5 50S33 90 50 72C67 90 95 80 95 50S67 10 50 28')+o(27,50,15,22,W)+o(73,50,15,22,W)+d(29,51,9)+d(71,49,9)+w('M50 39V61',3),-26]
]]
