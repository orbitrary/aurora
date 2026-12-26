'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,r,b,s,m,t,center,g}=require('./primitives.cjs')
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
    v('M50 35C0 37 15-13 50 35C84-13 99 37 50 35',7)+b(12,50,76,43)+b(5,34,90,18,3,B)+b(43,34,14,59,0,B)+w('M12 52H41M59 52H88',3)],
  ['dispatch-scale','Batch pick-up slots','Abholzeiten für Sammelbestellungen',9,
    t(34,52,p('M-16-9L0-16L16-9V9L0 16L-16 9Z')+q('M0-1L16-9V9L0 16Z')+w('M-15-9L0-1L15-9M0-1V14',2.4),1.9)+d(70,34,26,W)+
      r(70,34,22,B,6)+v('M70 21V34L81 40',5)+b(7,85,80,7,3,B)],
  ['dock-locker','Parcel locker on the concourse','Paketstation in der Halle',0,
    b(5,10,75,80,5)+b(10,14,29,20,2,W)+d(32,24,2.7)+t(34,0,b(10,14,29,20,2,W)+d(32,24,2.7))+t(0,26,b(10,14,29,20,2,W)+
      d(32,24,2.7))+t(34,26,b(10,14,29,20,2,W)+d(32,24,2.7))+t(0,52,b(10,14,29,20,2,W)+d(32,24,2.7))+b(44,66,29,20,2,K)+
      d(81,80,18,W)+t(81,80,p('M-16-9L0-16L16-9V9L0 16L-16 9Z')+q('M0-1L16-9V9L0 16Z')+
      w('M-15-9L0-1L15-9M0-1V14',2.4),1.04)],
  ['food-kiosk','Station market kiosk','Marktstand auf der Station',3,
    v('M12 35V77M88 35V77',7)+
    b(8,66,84,29,4)+b(4,63,92,9,3,B)+w('M18 80V88M82 80V88M32 84H68',3.3)+
    m(3,i=>d(24+i*11,i===1?52:57,5.6,i===1?B:V))+
    b(59,49,20,14,2,B)+w('M65 55H73',3)+
    p('M2 32L15 10H85L98 32Z')+m(5,i=>t(2+19.2*i,31.5,
      p('M0 0H19.2C19.2 15 0 15 0 0Z',i%2?B:V)))+
    q('M21.2 32L29 10H43L40.4 32ZM59.6 32L57 10H71L78.8 32Z')+
    d(50,9,11.5,W)+d(50,9,8.5,V)+s(50,9,6,W),-5,.924],
  ['ledger-loop','Reusable packaging','Mehrwegverpackung',13,
    center(82.5,60.5,1.2469,p('M42 48L65 38L91 47V67L67 80L42 67Z')+q('M42 48L66 59L91 47V67L67 80L42 67Z')+
      w('M49 55L66 63L83 55M66 64V73',1.6)+
      v('M94 44Q114 46 117 61M111 56L118 63L122 55M112 72Q104 80 92 77M97 74L90 77L95 82',2.2)),-15],
  ['parcel-chute','Parcel chute transfer','Paketübergabe per Rutsche',7,
    l('M3 47L19 47L69 89H96',B,7)+v('M16 58V88M16 88H41',5)+t(21,23,p('M-16-9L0-16L16-9V9L0 16L-16 9Z')+
      q('M0-1L16-9V9L0 16Z')+w('M-15-9L0-1L15-9M0-1V14',2.4),1.18)+t(78,66,p('M-16-9L0-16L16-9V9L0 16L-16 9Z')+
      q('M0-1L16-9V9L0 16Z')+w('M-15-9L0-1L15-9M0-1V14',2.4),1.04)+l('M48 22L67 37M46 34L56 42',B,3)],
  ['stock-diagram','Stock reconciliation','Bestandsabgleich',0,
    v('M7 86V12H88V47M9 49H88M9 86H69',5)+t(26,32,b(-13,-12,28,24,2,B)+w('M1-11V-3',5))+t(66,32,b(-13,-12,28,24,2,B)+
      w('M1-11V-3',5))+t(26,69,b(-13,-12,28,24,2,B)+w('M1-11V-3',5))+t(77,74,d(0,0,15)+w('M-8 0L-2 6L9-6'),1.33)],
  ['tap-reader','Contactless berth payment','Kontaktlose Zahlung am Liegeplatz',16,
    t(-4,-2,g(-14,b(2,7,55,33,5)+b(8,15,12,10,2,W)+w('M9 33H25M31 33H42',2.8),29,23))+
    g(9,b(40,42,60,55,7,B)+b(46,47,48,28,3,W)+
      r(70,54,3.8,V,2.7)+v('M70 57V69M63 60H77M57 63Q59 70 70 70Q81 70 83 63',3.2)+
      m(3,i=>b(49+i*15,82,11,7,2,W)),70,69)+
    l('M64 5Q84 7 88 30M65 15Q75 16 78 30M63 25Q66 26 68 31',B,4),-6,.945],
  ['token-exchange','Two-way trade exchange','Warentausch in beide Richtungen',5,
    center(80,54.5,1.2821,o(56,58,15,18)+o(56,58,10,12,B)+w('M52 57L57 52L62 57L58 63Z',1.7)+o(104,52,15,18)+
      o(104,52,10,12,B)+w('M101 52L105 47L110 51L105 57Z',1.7)+
      v('M64 38Q82 27 98 37M94 30L99 37L91 38M95 72Q76 82 64 72M68 79L63 72L71 71',2.4)),-17,1.07],
  ['trade-seal','Seal on a cargo manifest','Siegel auf einer Frachtliste',11,
    p('M14 4H62L84 26V95H14Z')+u('M59 9V30H79Z')+w('M27 27H49M27 39H70M27 51H58M27 63H45',3)+d(72,73,23,W)+
      t(72,73,d(0,0,15)+w('M-8 0L-2 6L9-6'),1.28)],
  ['weight-counter','Freight weighing station','Wiegestation für Fracht',8,
    center(80,55,1.2838,v('M82 27V80M49 38L111 36M58 38L48 60M58 38L66 60M103 37L95 62M103 37L114 62')+
      q('M43 59H70Q68 73 57 73Q46 73 43 59ZM90 61H117Q115 75 104 75Q93 75 90 61Z')+p('M75 80L81 75L94 80L95 85H65L65 82Z')+
      q('M50 51L54 46L61 51V60L55 63L50 59Z')+p('M99 53L105 47L112 52V61L105 64L99 60Z')+w('M49 65H62M96 67H109',1.92)+
      d(82,36,3.3))]
]]
