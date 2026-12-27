'use strict'
const {V,B,W,p,q,u,l,w,v,d,r,b,g,s,m,t,soft}=require('./primitives.cjs')
module.exports=['Graphic arts','Gestaltung',[
  ['nib','Fountain pen','Füllfederhalter',0,
    p('M50 2L83 52L68 78H32L17 52Z')+w('M50 6V48',4)+d(50,49,9,W)+b(27,81,46,15,3,B),-35],
  ['picture','Picture frame','Bilderrahmen',7,
    b(2,12,96,76,4)+b(9,19,82,62,2,W)+d(69,35,10)+p('M14 76L36 42L55 61L67 51L86 76Z'),-9],
  ['crop','Crop area','Bildausschnitt',14,
    b(29,29,42,42,3,B)+v('M20 3V80H97M3 20H80V97',9)+w('M34 59L46 44L54 54L62 47',3)],
  ['grid','Page grid','Seitenraster',1,
    b(6,5,88,90,4)+b(14,13,72,74,2,W)+b(21,20,58,14,1,B)+m(3,i=>b(21+i*20,40,17,39,1,i===2?B:V))],
  ['vector','Bézier curve','Bézierkurve',8,
    v('M11 80C11 4 89 4 89 80',7)+l('M11 23H89',B,4)+m(2,i=>t(78*i,0,d(11,23,7)+b(3,72,16,16,2,B)))+b(42,15,16,16,2)],
  ['colors','Paint palette','Farbpalette',15,
    p('M48 9C-12 9-9 96 53 91C87 87 44 59 79 58C116 57 88 8 48 9')+[[22,43],[39,27],[63,28],[78,43]].map(([x,y])=>d(x,y,7,W)).join('')+d(31,66,8)],
  ['swatch','Color swatches','Farbfächer',2,
    m(3,i=>g([57,25,-8][i],b(22,4,27,90,4,i===1?B:V)+w('M24 28H47M24 51H47',3),35,79))+d(35,79,6,W)],
  ['easel','Painting easel','Staffelei',9,
    l('M50 7V82M33 59L17 94M66 59L82 94',B,6)+b(13,16,74,53)+b(19,22,62,41,2,W)+q('M20 61L39 41L52 50L66 30L80 61Z')+d(39,31,6,V)+b(6,69,88,7)],
  ['paintbrush','Paintbrush','Pinsel',16,
    p('M40 56C45 47 39 1 50 1C61 1 55 47 60 56Z')+b(37,49,26,12,2,B)+q('M38 65H62C76 88 50 103 20 94Q35 91 38 65')+w('M52 72Q55 82 43 88',3),39],
  ['projector','Slide projector','Diaprojektor',3,
    b(3,20,94,58,9)+m(2,i=>b(14+i*58,78,13,8,2,B))+d(66,49,22,W)+d(66,49,16)+s(66,49,9,W)+w('M13 44H32M13 54H32M13 64H32',3)+d(17,31,4,W)],
  ['aperture-wheel','Studio aperture wheel','Blendenrad im Studio',3,
    d(50,50,45,V)+d(50,50,38,W)+d(50,50,34)+p('M50 16A34 34 0 0 1 79 33H40Z')+w('M40 33H79',2.4)+
      m(5,i=>g(60+60*i,p('M50 16A34 34 0 0 1 79 33H40Z')+w('M40 33H79',2.4)))+u('M40 33H60L70 50L60 67H40L30 50Z')],
  ['gel-frame','Coloured light gels','Farbfilterfolien',1,
    b(8,10,57,65,6)+b(15,17,43,51,2,W)+g(32,b(38,26,52,61,6,B)+b(45,33,38,47,2,W),64,56)+
      p('M33 53L46 31L58 38V68H49L33 59Z')+w('M47 40L42 49',3),-20],
  ['halftone-disc','Halftone study of a moon','Rasterstudie eines Mondes',7,
    d(50,50,43,V)+q('M71 13Q30 49 71 87Q113 50 71 13Z')+d(18,37,5.9,W)+d(18,50,5.9,W)+d(18,63,5.9,W)+d(33,24,4.25,W)+
      d(33,37,4.25,W)+d(33,50,4.25,W)+d(33,63,4.25,W)+d(33,76,4.25,W)+d(48,24,2.6,W)+d(48,37,2.6,W)+d(48,50,2.6,W)+
      d(48,63,2.6,W)+d(48,76,2.6,W)],
  ['lens-shift','Lens shift study','Studie zur Objektivverschiebung',9,
    b(31,13,62,47,7)+b(36,20,51,29,4,W)+b(19,31,55,43,7,B)+d(36,60,31,W)+d(36,60,28,V)+d(36,60,20,W)+d(36,60,16)+
      d(41,54,5,W)+w('M52 39H67',3),-15],
  ['nebula-pigment','Wet-on-wet nebula wash','Nass in nass gemalter Nebel',16,
    soft(.88,p('M12 80C-5 72-1 48 13 43C7 17 42 13 51 24Q77 12 82 43Q110 70 72 83C59 101 26 97 12 80Z'))+
    soft(.79,q('M4 55C20 73 38 59 43 41C50 26 67 31 73 42C41 43 71 74 35 81Q10 85 4 55Z'))+
    s(24,43,12,W)+s(44,72,8,W)+d(34,54,2.2,W)+d(19,68,2,W)+
    g(39,b(65,-9,16,56,7,W)+b(68,-6,10,51,5)+b(66,30,14,14,3,B)+
      u('M64 43Q73 37 82 43L82 57Q78 69 60 69Q67 64 64 43Z')+
      q('M68 45H78C86 61 74 64 64 66Q70 58 68 45Z'),73,31)+
    d(6,23,4,B)+d(88,86,3.5,V),0,.933],
  ['orbit-ink','Orbit drawn in wet ink','Umlaufbahn in nasser Tusche',4,
    t(-3,4,d(40,56,27,V)+s(36,48,9,W)+
    w('M14 59Q37 68 65 51',7)+
    q('M15 45C-10 55 5 72 50 58Q55 56 60 54Q64 63 24 72C-6 75-9 54 15 45Z')+
    g(33,b(67,-7,22,32,5)+b(63,17,30,10,3,B)+
      w('M65 30H91L96 44L78 69L60 44Z',7)+
      p('M65 30H91L96 44L78 69L60 44Z')+
      d(78,43,5,W)+w('M78 43V65',3.5),78,35)+
    d(18,89,5)+d(4,79,2.8)+d(75,76,3,V)),-9,.955],
  ['perspective-rig','Perspective drawing rig','Zeichengerät für Perspektiven',0,
    v('M9 29L51 7L92 26V72L50 94L9 72ZM9 29L50 51L92 26M50 51V94',6)+l('M9 72L50 54L92 72M50 54V7',B,3)+d(50,52,8)+
      d(50,52,3,W)],
  ['registration-marks','Two-colour registration proof','Zweifarbiger Passerabzug',12,
    b(12,9,64,67,3)+b(28,24,63,66,3,B)+b(28,24,48,52,2,W)+r(52,50,15,V,4)+l('M52 30V70M32 50H72',B,3),-16],
  ['relief-print','Relief print of a crater edge','Hochdruck eines Kraterrands',17,
    p('M5 27H75V92H5Z')+u('M13 68L29 46L49 53L64 42V78H13Z')+q('M17 70L32 56L47 63L64 51V78H17Z')+
      p('M41 74L59 53L65 61Z')+l('M60 58L78 36',B,7)+g(43,b(68,1,20,39,7),78,36)+w('M25 86H48',3),-9],
  ['storyboard-flight','Orbital flight storyboard','Storyboard eines Orbitalflugs',8,
    b(2,22,96,57,5)+t(7,30,b(0,0,26,41,3,W)+g(-30,q('M3 20L21 13L16 24H11L6 27Z')+d(20,33,3,V),13,20))+
      t(37,30,b(0,0,26,41,3,W)+g(-30,q('M3 20L21 13L16 24H11L6 27Z')+d(20,22,3,V),13,20))+t(67,30,b(0,0,26,41,3,W)+
      g(-30,q('M3 20L21 13L16 24H11L6 27Z')+d(20,11,3,V),13,20)),-14]
]]
