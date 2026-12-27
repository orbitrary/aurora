'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,r,b,g,m,t,center}=require('./primitives.cjs')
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
    m(8,i=>g(i*45,l('M50 9V50',B,5)+d(50,6,6,V)))+r(50,50,30,V,9)+d(50,50,12,V)+d(50,50,6,W)],
  ['canyon-line','Traverse line over a fissure','Seilquerung über einer Spalte',16,
    p('M1 43L20 16L30 21L26 86L3 78ZM77 33L90 27L99 41L93 82L73 88Z')+l('M18 22L89 33M50 28V46',B)+b(36,43,29,23,5,B)+
      b(40,47,21,10,3,W)+w('M13 46L20 37M80 57L91 47',3)],
  ['ice-axe-anchor','Ice axe in a frozen channel','Eispickel in einer gefrorenen Rinne',19,
    center(81.75,53.5,1.4891,v('M69 77L86 34',5)+p('M64 32Q84 22 107 34L116 44L103 40L86 37L71 42Z')+
      q('M65 32L71 42L86 37L94 38L91 30Z')+l('M68 76Q52 72 49 62Q46 51 76 59',B,2.2)+w('M75 61L81 46',1.98)+d(64,56,2.1,V)),0,1.08],
  ['moondial','Moondial at the bivouac','Monduhr am Biwak',1,
    t(22,20,q('M6-14A15 15 0 1 0 15 6A13 13 0 0 1 6-14Z'),0.9333333)+o(51,67,45,21)+o(51,63,38,16,W)+
      q('M34 68L63 21V67Z')+p('M63 67L88 61L54 74H34Z')+w('M39 78V83M56 79V84M73 76L74 79',2.7)],
  ['rangefinder','Rangefinder over a scree slope','Entfernungsmesser über einem Geröllhang',7,
    p('M4 54L19 21H40L45 33H55L61 21H80L96 54L75 73H22Z')+d(26,59,24,V)+d(26,59,17,W)+d(74,59,24,V)+d(74,59,17,W)+
      d(26,59,12)+d(29,55,3,W)+d(74,59,12)+d(77,55,3,W)+w('M42 41H58'),-13],
  ['ridge-shelter','Ridge shelter at first light','Berghütte im ersten Licht',12,
    d(79,20,12)+p('M2 85L31 66L61 74L81 59L99 77L70 90Z')+p('M18 43L43 25L67 43V71H18Z')+w('M14 47L42 25L71 47',8)+
      l('M10 45L42 21L75 45',B,6)+b(35,47,14,24,1,W)+d(43,38,4,W)],
  ['storm-lamp','Storm lamp at the trail fork','Sturmlaterne an einer Weggabelung',9,
    center(81,52,1.5199,p('M62 44L73 33H90L100 44L98 73L82 83L65 73Z')+u('M68 48L93 47L92 68L82 75L72 68Z')+
      q('M75 63Q81 58 80 53Q89 58 89 66Q84 73 77 68Z')+v('M73 34Q68 23 82 22Q95 22 92 34',2.2)+
      l('M66 43L81 40L96 43M67 75L81 80L94 75',B,1.7))],
  ['tarp-wind','Wind-loaded tarp','Zeltplane im Wind',13,
    l('M-3 93L26 30M42 79L48 92M93 55L105 78',V,3.8)+
    v('M-5 94H3M44 94H52M100 79H108',5)+
    q('M9 73L26 27Q29 51 36 62Z')+
    p('M26 27Q56 38 79 15Q77 45 100 59Q63 56 41 83Q46 51 26 27Z')+
    w('M43 40Q56 48 73 35M77 49Q57 54 51 63',3.3)+
    l('M-2 17H30C45 17 42 1 32 6M2 28H14M60 86H78Q93 86 86 76',B,4),-5,.94],
  ['thermal-mat','Thermal mat unrolled','Ausgerollte Isomatte',13,
    p('M31 28L91 36L67 96L-2 87Z')+
    q('M0 82L66 91L91 36L94 40L70 98L-2 88Z')+
    m(4,i=>w('M'+(26-6*i)+' '+(46+10*i)+'l46 6',3.8))+
    q('M37 9L86 14Q106 17 99 37Q95 47 83 46L29 39Z')+
    o(31,24,17,18,W)+o(31,24,14,15)+
    w('M40 26C41 12 23 12 23 25C23 33 35 35 35 26Q35 21 29 24',3.1)+
    w('M53 19L84 23',3.5),-9,.939],
  ['trail-kern','Cairn on a crater rim','Steinmännchen auf einem Kraterrand',0,
    p('M2 79L10 69L42 62L84 67L99 80L69 94L16 89Z')+q('M18 61L36 45L72 44L87 58L75 71L31 71Z')+
      p('M26 40L38 27L66 25L76 40L63 51L42 49Z')+q('M41 24L61 8L78 14L67 28L44 31Z')+
      w('M18 79L34 75M43 59L66 55M40 39L52 36',3)],
  ['weather-flag','Weather flag on the ridge','Wetterfahne auf dem Grat',3,
    t(-4,-3,p('M-4 93L16 79L25 80L40 63L56 77L66 73L78 84L83 82L103 96L29 99Z')+
    q('M40 63L56 77L66 73L78 84L83 82L103 96L58 89Z')+
    u('M22 89L40 70L50 83L40 79L35 85L32 83Z')+
    v('M40 68V6',5)+d(40,5,5,B)+
    p('M42 13Q54 3 71 12V44Q55 34 42 43Z')+
    q('M74 17Q89 25 103 16L93 34L103 50Q89 59 74 50Z')+
    v('M69 41L75 48',4)+
    l('M2 22H25M9 33H26M16 45H25',B,3.7)),-5,.936]
]]
