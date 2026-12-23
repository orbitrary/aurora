'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Writing and publishing','Schreiben und Publizieren',[
  ['draft','Draft pages','Entwurfsseiten',10,
    g(-11,b(12,9,65,81,4,B))+g(8,b(24,7,65,81,4)+w('M35 21H69M35 36H79M35 47H71M35 58H74M35 71H56'))],
  ['stamp','Rubber stamp','Stempel',17,
    p('M42 59C42 37 31 37 31 23A19 19 0 1 1 69 23C69 37 58 37 58 59Z')+b(13,54,74,20,7)+b(12,73,76,9,2,B)+l('M14 92H86',B,5),17],
  ['type','Typography','Typografie',4,
    p('M1 80L25 10H39L64 80H50L45 64H20L15 80Z')+u('M24 52H41L32 26Z')+q('M58 42Q62 33 77 33Q96 33 96 50V80H86V76Q81 81 73 81C52 81 53 53 74 53H85Q84 39 66 48Z')+u('M84 61H75C67 61 67 72 75 72Q84 72 84 61')+l('M5 89H96',K,3)],
  ['bookmark','Reading list','Leseliste',11,
    b(11,7,77,87,9)+b(21,73,69,14,7,W)+w('M23 17V63M35 25H48M35 37H49',3)+q('M56 2H78V55L67 45L56 55Z')],
  ['shelf','Library shelf','Bibliothek',18,
    m(3,i=>t(i*18,0,b(5,[18,6,24][i],15,[63,75,57][i],2,i===1?B:V)+w('M8 67H17M8 73H17',2)))+g(-17,b(62,11,17,70,2,B)+w('M65 19H76M65 26H76',2),70,38)+b(1,85,98,8)],
  ['archive','File archive','Aktenarchiv',5,
    b(10,9,80,82)+m(2,i=>t(0,i*38,b(16,16,68,31,3,W)+b(31,20,38,12,2,B)+v('M41 39H59')))],
  ['book','Open book','Offenes Buch',12,
    p('M2 16Q27 10 48 24V89Q27 74 2 80Z')+q('M98 16Q73 10 52 24V89Q73 74 98 80Z')+m(4,i=>t(0,i*12,w('M12 30Q29 28 40 35M88 30Q71 28 60 35',3)))],
  ['certificate','Certificate','Urkunde',19,
    b(4,10,92,65,5)+b(11,17,78,51,3,W)+v('M29 29H71M19 41H78M19 51H52M19 59H37',3)+q('M64 65L56 95L70 87L83 95L77 65Z')+d(70,62,18)+s(70,62,12,W),-9],
  ['discussion','Conversation','Gespräch',6,
    q('M28 34H97V80H86V96L65 80H28Z')+p('M2 6H78V59H35L16 76V59H2Z')+m(3,i=>d(21+i*18,33,5,W))],
  ['letter','Correspondence','Briefwechsel',13,
    q('M3 42L50 5L97 42V89H3Z')+b(19,15,62,63,3,W)+v('M32 29H63M32 41H69M32 53H46')+p('M3 42L50 71L97 42V92H3Z')+w('M8 87L34 65M92 87L66 65',3)]
]]
