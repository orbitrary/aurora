'use strict'
const {V,B,K,W,p,q,l,w,v,d,o,r,b,s,m,t,center}=require('./primitives.cjs')
module.exports=['Data and insights','Daten und Analysen',[
  ['bars','Bar chart','Balkendiagramm',0,
    m(5,i=>b(6+18*i,[60,42,18,34,8][i],14,[24,42,66,50,76][i],2,i===4?B:V))+l('M4 92H96',K,4)],
  ['distribution','Distribution','Verteilung',7,
    p('M44 8A42 42 0 1 0 92 56H44Z')+q('M50 2A48 48 0 0 1 98 50H50Z')+d(48,52,21,W)+w('M46 51L19 79',4)],
  ['scatter','Scatter plot','Streudiagramm',14,
    l('M8 6V92H94',K,4)+v('M18 75L89 17',3)+[[21,61],[30,78],[42,43],[45,65],[60,31],[66,51],[76,12],[88,33]].map(([x,y],i)=>d(x,y,6,i%2?V:B)).join('')],
  ['trend','Trend forecast','Trendprognose',1,
    p('M6 84V63L32 36L55 52L92 14V84Z')+l('M6 51L31 24L54 40L87 7M65 7H87V29',B,5)+w('M19 72H76')],
  ['funnel','Filter by criteria','Nach Kriterien filtern',8,
    p('M4 10H96L62 54V81L38 94V54Z')+w('M17 25H83M30 40H70',4)+b(3,4,94,11,3,B)],
  ['table','Data table','Datentabelle',15,
    b(5,9,90,81,7)+b(5,9,90,21,6,B)+w('M6 29H94M6 50H94M6 70H94M34 30V90M65 30V90',3)+w('M14 19H43')],
  ['sort','Sort by size','Nach Größe sortieren',2,
    m(4,i=>b(5,11+i*22,58-i*12,13,2))+l('M79 9V87M63 70L79 87L95 70',B,8)],
  ['uptime','Uptime','Verfügbarkeit',9,
    r(50,50,39,V,9)+l('M5 53H28L40 30L55 72L67 45L75 53H95',B,6)],
  ['storage','Database','Datenbank',16,
    m(3,i=>t(0,i*23,p('M10 21V39C10 58 90 58 90 39V21Z',i===1?B:V)+o(50,21,40,13,W)+o(50,20,40,10,i===1?B:V)+d(72,40,3,W)))],
  ['matrix','Heat map','Heatmap',3,
    m(5,i=>m(5,j=>b(5+i*18,5+j*18,15,15,2,(i+j)%3===1?V:B)))+w('M13 68L32 35L49 50L83 13',4)],
  ['coverage-mosaic','Survey coverage mosaic','Mosaik der erfassten Gebiete',9,
    b(7,7,26,26,5)+b(37,7,26,26,5)+b(67,7,26,26,5,B)+b(7,37,26,26,5)+b(37,37,26,26,5,B)+b(67,37,26,26,5,B)+
      m(3,i=>b(7+30*i,67,26,26,5))+s(50,50,10,W)+d(80,20,4,W),-18,0.91],
  ['flow-fork','Branching material flow','Verzweigter Materialfluss',14,
    center(79.5,54,1.2857,b(41,45,12,22,3)+b(106,29,12,20,3)+b(106,61,12,18,3)+
      l('M56 53H72Q79 53 82 44Q84 39 91 39H103',B,6)+l('M57 61H71Q78 61 83 67Q88 72 102 70',B,3.5)+
      w('M45 53H49M110 35H114M110 67H114',1.7)+d(70,53,2.2,V)),-14,1.07],
  ['histogram-fan','Particle count distribution','Verteilung der Teilchenzahlen',2,
    b(8,67,13,17,3)+b(25,48,13,36,3)+b(42,28,13,56,3,B)+b(59,48,13,36,3)+b(76,67,13,17,3)+
      l('M4 58C25 58 26 13 49 13S74 58 96 58',B)],
  ['occultation-curve','Light curve during a transit','Lichtkurve eines Transits',18,
    d(51,26,17,V)+d(57,30,7,W)+l('M4 55H27C36 55 34 83 45 83H55C66 83 64 55 73 55H96',B,5)+d(15,55,6,V)+d(85,55,6,V)+
      d(50,83,6,V),0,1.08],
  ['packet-loss','Missing telemetry intervals','Lücken in den Telemetriedaten',0,
    v('M6 23H92M6 51H28M73 51H92M6 79H92')+b(9,14,17,18)+b(41,14,17,18,4,B)+b(73,14,17,18)+b(9,42,17,18,4,B)+
      b(73,42,17,18,4,B)+b(9,70,17,18)+b(41,70,17,18,4,B)+b(73,70,17,18)+l('M43 44L57 58M57 44L43 58',B,5),-18],
  ['radar-sector','Radar sector return','Radarecho eines Sektors',6,
    center(80,52,1.492,d(80,52,29,V)+d(80,52,24,W)+q('M80 52L72 29A24 24 0 0 1 101 41Z')+r(80,52,15,V,1.66)+
      r(80,52,7,V,1.6)+v('M80 52L100 37',1.9)+d(65,55,3)+d(86,66,2.7)+d(85,37,2.6,W))],
  ['range-band','Range uncertainty band','Unsicherheitsband einer Entfernungsmessung',13,
    p('M8 59L32 29L58 42L92 5V54L58 75L32 68L8 86Z')+w('M8 74L32 49L58 59L92 28',5)+d(9,74,7)+d(32,49,7)+d(58,59,7)+
      d(92,28,7)+l('M12 94H92',B)],
  ['resonance-stack','Orbital resonance stack','Gestaffelte Bahnresonanzen',8,
    v('M9 22H91',3)+d(10,22,8,V)+d(90,22,8,V)+t(0,28,l('M9 22H91',B,3)+m(3,i=>d(10+40*i,22,8)))+t(0,56,v('M9 22H91',3)+
      d(10,22,8,V)+d(36.6666667,22,8,V)+d(63.3333333,22,8,V)+d(90,22,8,V))+d(10,22,3,W)+d(50,50,3,W)+d(90,78,3,W)],
  ['spectral-lines','Spectrum with absorption lines','Spektrum mit Absorptionslinien',19,
    p('M4 23H74L96 42V77H4Z')+q('M54 23H80L96 42V77H54Z')+w('M16 23V77M35 23V77M43 23V77M69 23V77M86 34V77')+
      w('M23 23V77M74 23V77',2),-23],
  ['time-ladder','Observation timeline','Zeitachse der Beobachtungen',11,
    v('M9 24V80',5)+d(9,24,7,V)+b(21,15,40,18,8)+d(31,24,3,W)+t(0,26,d(9,24,7,V)+b(45,15,52,18,8,B)+d(55,24,3,W))+
      t(0,52,d(9,24,7,V)+b(29,15,42,18,8)+d(39,24,3,W)),0,1.04]
]]
