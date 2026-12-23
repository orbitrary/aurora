'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Hardware','Hardware',[
  ['servers','Server stack','Serverstapel',10,
    m(3,i=>t(0,i*30,b(8,7,84,25,5,i===1?B:V)+d(21,19,5,W)+w('M52 19H80',5)))],
  ['memory','Memory module','Speichermodul',17,
    p('M3 19H97V70H3Z')+m(4,i=>b(10+i*21,30,17,29,2,W))+m(10,i=>b(5+i*9,70,6,12,1,B)),-26],
  ['backup','Backup cartridge','Sicherungskassette',4,
    b(3,13,94,74,7)+b(12,21,76,15,2,W)+b(12,45,76,34,17,B)+m(2,i=>d(31+i*38,62,12,W)+d(31+i*38,62,5,V))+w('M31 51H69M31 73H69',2)],
  ['save','Save','Speichern',11,
    p('M10 6H69L90 27V94H10Z')+b(23,6,43,29,2,W)+b(46,8,11,23,1,B)+b(24,49,52,45,3,B)+w('M34 61H66M34 72H61')],
  ['signal','Wireless signal','Funksignal',18,
    m(3,i=>t(0,0,l(['M6 38Q50-1 94 38','M18 53Q50 25 82 53','M31 67Q50 50 69 67'][i],i===1?B:V,10)))+d(50,81,8)],
  ['robot','Robotic arm','Roboterarm',5,
    v('M28 79L16 40L52 16L84 41',14)+d(16,40,13)+d(52,16,13)+d(16,40,5,W)+d(52,16,5,W)+l('M84 41L67 54V65M84 41L96 54V65',B,6)+p('M12 72H43L56 93H1Z')+b(73,69,18,18,2,B)],
  ['terminal','Command line','Befehlszeile',12,
    b(4,13,92,74,6)+b(10,33,80,48,3,B)+w('M20 45L33 57L20 69M44 69H66',6)+m(3,i=>d(15+i*11,23,3,W))],
  ['port','USB drive','USB-Stick',19,
    b(31,1,38,38,3,B)+b(22,28,56,70,9)+m(2,i=>b(38+16*i,9,7,10,1,W))+d(50,79,6,W)+w('M50 72V43M50 61L39 53V47M50 69L61 61V53',3),32],
  ['mouse','Computer mouse','Computermaus',6,
    b(18,3,64,94,32)+w('M18 43H82M50 4V42',4)+b(44,14,12,20,6,B)+w('M31 59Q31 75 43 82',3),-19],
  ['chip','Microchip','Mikrochip',13,
    m(4,i=>g(i*90,m(4,j=>l('M'+(26+j*16)+' 4v14',B,6))))+b(14,14,72,72,7)+b(23,23,54,54,3,W)+b(29,29,42,42,4,B)+d(40,39,4,W)]
]]
