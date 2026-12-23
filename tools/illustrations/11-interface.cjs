'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Interface','Oberfläche',[
  ['browser','Browser window','Browserfenster',0,
    b(2,13,96,74,7)+b(8,31,84,50,3,W)+m(3,i=>d(12+i*9,22,2.4,W))+b(13,37,27,38,2,B)+v('M48 41H83M48 52H79M48 62H67',5)],
  ['phone','Mobile view','Mobilansicht',7,
    b(20,2,60,96,10)+b(26,12,48,70,4,W)+b(31,18,38,31,3,B)+v('M33 57H67M33 67H55')+w('M43 90H57',3),13],
  ['dashboard','Dashboard','Übersicht',14,
    b(4,8,56,30)+b(65,8,31,50,4,B)+b(4,43,56,49,4,B)+b(65,63,31,29)+w('M15 24H36M14 81V68M25 81V56M36 81V69M48 81V54')+d(80,24,7,W)+w('M73 40H88',3)],
  ['search','Search results','Suchergebnisse',1,
    b(6,7,70,79,6)+w('M17 19H55M17 31H65M17 43H37M17 55H28M17 67H33')+l('M79 76L95 92',B,10)+d(63,59,25)+d(63,59,17,W)+s(63,59,11,V)],
  ['login','Sign in','Anmelden',8,
    b(31,5,58,90,7)+b(39,13,42,74,2,W)+q('M3 44H48V29L70 50L48 71V56H3Z')+d(75,24,3,V)],
  ['share','Share link','Link teilen',15,
    l('M73 20L20 50L73 80',B,9)+m(3,i=>d(i===1?20:73,20+30*i,17,V)+d(i===1?20:73,20+30*i,8,W))],
  ['settings','Settings','Einstellungen',2,
    m(3,i=>t(0,i*29,v('M8 21H92',7)+d([29,72,48][i],21,13)+d([29,72,48][i],21,6,W)))],
  ['plugins','Plug-ins','Erweiterungen',9,
    p('M8 28H33A12 12 0 1 1 49 28H69V48A12 12 0 1 0 69 66V91H8V66A12 12 0 1 0 8 48Z')+g(16,q('M76 22H98V81H76V66A12 12 0 1 1 76 48Z'),88,48)],
  ['sync','Synchronization','Abgleich',16,
    m(2,i=>g(i*180,p('M6 48Q9 9 50 9Q67 9 78 21L90 10V45H55L69 31C47 8 22 25 19 48Z',i?B:V)))+s(50,50,12,V)],
  ['tree','Page hierarchy','Seitenstruktur',3,
    l('M50 22V48M15 66V48H85V66M50 48V66',K,5)+b(30,4,40,26,4,B)+m(3,i=>b(2+35*i,64,26,26)+w('M'+(10+i*35)+' 77h10'))]
]]
