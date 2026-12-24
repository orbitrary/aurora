'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,b,g,s,m,t,center}=require('./primitives.cjs')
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
    l('M50 22V48M15 66V48H85V66M50 48V66',K,5)+b(30,4,40,26,4,B)+m(3,i=>b(2+35*i,64,26,26)+w('M'+(10+i*35)+' 77h10'))],
  ['bookmark-dock','Saved viewport','Gespeicherter Bildausschnitt',0,
    b(5,12,90,73,9)+b(11,28,78,50,5,W)+m(3,i=>d(17+8*i,20,2,W))+p('M28 34H60V91L44 77L28 91Z')+
      q('M34 34H54V73L44 64L34 73Z')+l('M69 40H81M69 51H78',B)],
  ['breakpoint','Responsive viewport breakpoints','Umbruchpunkte für verschiedene Bildschirmbreiten',1,
    center(82.5,57,1.1176,p('M40 43Q40 39 45 38L100 28Q107 27 108 34L110 66Q109 71 104 73L47 81Q42 81 42 76Z')+
      u('M46 44L101 34L103 65L48 74Z')+q('M51 48L73 44L74 58L52 62Z')+v('M78 45L96 42M78 50L94 47M54 67L73 64',1.98)+
      l('M66 77L60 84M64 84L90 79',B,1.75)+q('M92 51L114 47Q121 46 122 54L125 74Q126 80 119 82L98 86Q92 86 92 80Z')+
      u('M98 56L116 52L119 75L98 79Z')+b(100,58,11,6,1.5)+l('M101 68L114 66M101 72L113 70',B,1.66)+d(108,81,1.4,W)),0,1.08],
  ['command-tray','Mission command tray','Befehlsleiste der Mission',4,
    b(3,13,94,69,9)+b(10,30,80,44,4,W)+m(3,i=>d(15+9*i,22,2.4,W))+l('M19 41L32 51L19 62M40 62H54',B,5)+d(80,69,20,W)+
      t(80,69,d(0,0,15)+w('M-8 0L-2 6L9-6'),1.22),-10],
  ['crop-orbit','Viewport focal point','Fokuspunkt im Bildausschnitt',8,
    v('M7 39V13H34M66 13H93V39M7 62V88H34M66 88H93V62',8)+d(50,50,27)+w('M32 50H68M50 32V68')+d(50,50,8,W)+d(50,50,3,V)],
  ['cursor-dock','Cursor docking target','Einrastpunkt für den Mauszeiger',2,
    l('M17 53A28 28 0 1 1 51 59',B,6)+d(34,33,10)+p('M42 42L95 61L72 68L90 88L78 98L60 76L51 94Z')],
  ['layers-fan','Layer visibility fan','Sichtbarkeit aufgefächerter Ebenen',14,
    p('M3 64L49 89L96 64V73L49 98L3 73Z')+q('M3 47L49 72L96 47V56L49 81L3 56Z')+p('M3 31L49 6L96 31L49 57Z')+
      u('M24 31Q49 6 76 31Q49 56 24 31Z')+d(50,31,9)+d(52,28,2.4,W)],
  ['mission-switcher','Mission switcher','Missionsauswahl',9,
    b(12,12,76,23,6,B)+b(4,38,92,25,7)+b(12,66,76,23,6,B)+w('M26 23H63M26 77H56M30 50H58M67 50L73 56L84 45')+d(18,50,5,W)],
  ['queue-progress','Transmission queue','Warteschlange für Übertragungen',13,
    b(6,14,88,19,9)+b(11,19,78,9,4,W)+b(11,19,72,9,4,B)+t(0,27,b(6,14,88,19,9)+b(11,19,78,9,4,W)+b(11,19,46,9,4,B))+
      t(0,54,b(6,14,88,19,9)+b(11,19,78,9,4,W)+b(11,19,19,9,4,B))],
  ['route-stepper','Mission route stepper','Etappen der Missionsroute',17,
    v('M14 75L36 24L63 70L89 19',7)+d(14,75,12,V)+d(14,75,5,W)+d(36,24,12,V)+d(36,24,5,W)+d(89,19,12,V)+d(89,19,5,W)+
      t(63,70,d(0,0,15)+w('M-8 0L-2 6L9-6'),1.3)],
  ['telemetry-card','Telemetry detail card','Detailkarte für Telemetriedaten',16,
    center(82,57,1.2308,b(43,34,63,40,6)+b(48,40,53,28,4,W)+l('M54 59L61 52L66 56L72 44L79 59L86 52L96 49',B,2.5)+
      b(91,49,30,31,5,B)+w('M97 59L104 62L114 55M97 70H113M99 75H108',1.6)+d(95,45,2,V)),0,1.09]
]]
