'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,b,g,s,m,t,center}=require('./primitives.cjs')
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
    p('M50 28C33 10 5 20 5 50S33 90 50 72C67 90 95 80 95 50S67 10 50 28')+o(27,50,15,22,W)+o(73,50,15,22,W)+d(29,51,9)+d(71,49,9)+w('M50 39V61',3),-26],
  ['bubble-trap','Bubble trap','Blasenfalle',14,
    center(87,49.5,1.2564,v('M50 72V40Q50 29 61 29H72M101 66H113V51Q113 44 124 44')+b(66,22,40,52,7)+b(72,28,28,39,5,W)+
      q('M72 58Q81 52 100 47V62Q100 67 95 67H77Q72 67 72 62Z')+d(81,46,4)+d(90,38,5)+d(81,35,1.5,V)+d(90,36,1.2,W)+
      v('M59 76H109',2)),0,1.08],
  ['centrifuge','Microgravity centrifuge','Zentrifuge für Schwerelosigkeit',6,
    center(80,54.75,1.3971,p('M46 51L58 40H101L114 55L110 73Q80 87 49 74Z')+o(80,47,34,18,B)+o(80,47,25,12,W)+
      o(80,47,9,5)+v('M59 44L72 46M87 47L99 44M80 50L81 56',3)+d(60,44,3)+d(99,43,3)+d(81,56,3)+w('M61 71H74',2)+
      d(100,70,2.6))],
  ['cryostat','Cryostat cross section','Querschnitt eines Kryostaten',3,
    center(88,53.5,1.3,p('M54 37L62 25L96 22L109 31L110 71Q106 81 80 85Q55 82 53 71Z')+o(81,31,26,9,B)+o(81,31,19,5.6,W)+
      o(81,31,12,3.2)+q('M54 37Q64 44 81 42L81 85Q57 82 53 71Z')+u('M83 44Q94 43 104 39V71Q103 77 83 80Z')+
      p('M87 50L101 46V69Q98 74 87 77Z')+l('M91 51V68M96 50V67',B,1.7)+w('M58 57Q65 62 75 62M58 65Q65 70 74 71',1.79)+
      b(58,47,13,9,2.5)+w('M61 52H68',1.79)+v('M110 54L120 49L122 41',2))],
  ['laser-target','Reflector experiment','Reflektorversuch',12,
    p('M3 63L22 48L42 58L21 78Z')+l('M30 56L66 25L91 78',B)+p('M54 4L78 15V55L54 44Z')+s(66,27,13,W)+
      q('M74 80L92 70L99 80L80 90Z')+d(24,62,4,W),-13,1.06],
  ['petri-growth','Culture in orbit','Zellkultur in der Umlaufbahn',0,
    center(81,53,1.2162,o(81,57,37,23)+o(81,48,37,22,B)+o(81,48,31,17,W)+
      p('M59 47Q55 40 62 38Q68 34 71 41Q81 41 78 48Q73 53 67 49Q61 53 59 47ZM85 53Q83 47 90 45Q97 44 98 49Q106 51 102 56Q96 60 92 55Z')+
      d(85,39,2.8)+d(73,56,2.1)+d(100,40,1.9,V)+w('M58 66Q81 76 104 66',1.92)),0,1.08],
  ['pressure-gauge','Airlock pressure test','Druckprüfung der Luftschleuse',5,
    center(90,50.75,1.2436,l('M88 65V76H111Q123 76 123 63V52',B,5)+d(76,48,25,V)+d(76,48,18,W)+
      l('M65 51A11 11 0 1 1 87 51',B,2.5)+v('M76 50L83 41',2.4)+d(76,50,3,V)+v('M69 58H83',1.79)+b(117,45,12,9,2)+
      v('M61 49H64',1.8)+m(4,i=>g(45+45*i,v('M61 49H64',1.8),76,49))),0,1.06],
  ['radiation-badge','Crew dosimeter','Dosimeter der Besatzung',8,
    b(18,12,64,83,9)+b(35,3,30,18,5,B)+d(50,52,25,W)+q('M43 47L33 41Q25 54 34 63L43 57Z')+
      g(120,q('M43 47L33 41Q25 54 34 63L43 57Z'),50,52)+g(240,q('M43 47L33 41Q25 54 34 63L43 57Z'),50,52)+d(50,52,5,V)+
      w('M34 86H66'),12],
  ['sample-corral','Lunar sample tray','Schale mit Mondproben',18,
    p('M3 57L37 45L95 55V76L59 93L3 79Z')+u('M10 60L37 51L85 59L57 73Z')+
      q('M17 59L29 51L43 61L34 64ZM47 64L59 57L73 61L57 68Z')+l('M43 30L86 6L94 10L63 33',B,5)+
      p('M18 22L37 20L65 32L49 45L21 38Z')+w('M34 27L50 34M13 71L45 80',3)],
  ['soil-column','Regolith test column','Testsäule mit Regolith',15,
    center(78,49.5,1.4499,p('M60 22H96V73Q96 80 78 81Q60 80 60 73Z')+u('M65 29H91V71Q91 76 78 76Q66 76 65 71Z')+
      q('M66 56Q76 51 91 56V70Q88 76 78 74Q68 75 66 70Z')+p('M66 62Q79 58 91 63V70Q78 74 66 69Z')+
      l('M71 34H78M71 39H75M71 44H78M71 49H75',B,2)+o(78,23,20,5,B)+o(78,23,13,1.9,W)+d(82,55,2)+
      w('M66 61Q78 57 90 62M66 67L90 69',1.92))],
  ['spectral-slit','Slit spectrometry','Spaltspektrometrie',1,
    l('M2 50H34M37 50L87 18M37 50H87M37 50L87 82',B)+p('M21 19L44 25V81L21 75Z')+w('M33 36V65')+b(87,9,10,83)+d(6,50,6,V),-14]
]]
