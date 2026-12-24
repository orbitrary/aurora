'use strict'
const {V,B,W,p,q,u,l,w,v,d,o,r,b,g,s,m,t,center}=require('./primitives.cjs')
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
    m(4,i=>g(i*90,m(4,j=>l('M'+(26+j*16)+' 4v14',B,6))))+b(14,14,72,72,7)+b(23,23,54,54,3,W)+b(29,29,42,42,4,B)+d(40,39,4,W)],
  ['fibre-splice','Fibre splice enclosure','Spleißbox für Glasfasern',4,
    l('M2 42H99M2 58H99',B,5)+b(19,20,62,60,9)+b(26,27,48,33,4,W)+l('M26 44H74',B,5)+d(50,44,10,V)+s(50,44,6,W)+
      m(3,i=>d(57+8*i,71,2,W)),-22],
  ['inertial-core','Inertial measurement unit','Inertiale Messeinheit',18,
    center(80,53,1.6426,d(80,53,24,V)+d(80,53,18,W)+o(80,53,10,16,B)+v('M58 50Q79 65 101 49',2.2)+o(80,53,5,7)+
      d(81,51,2,W))],
  ['patch-panel','Patch panel loopback','Prüfschleife am Patchfeld',9,
    b(3,13,94,52,6)+b(9,25,16,20,3,W)+d(17,54,3,W)+t(22,0,b(9,25,16,20,3,W)+d(17,54,3,W))+t(44,0,b(9,25,16,20,3,W)+
      d(17,54,3,W))+t(66,0,b(9,25,16,20,3,W)+d(17,54,3,W))+b(12,31,10,19,3,B)+b(78,31,10,19,3,B)+
      l('M17 42V62C17 97 83 97 83 62V42',B,6)],
  ['phased-tile','Phased antenna tile','Antennenmodul mit Phasensteuerung',0,
    center(79.5,51,1.1852,l('M56 35Q82 16 107 34M49 28Q81 5 114 27',B,3)+p('M39 61L79 33L120 55L82 81Z')+
      q('M39 61L82 74L120 55L120 63L82 87L39 69Z')+
      w('M47 60L82 74L113 55M55 56L93 69M65 49L104 61M60 66L94 43M72 71L105 50',1.86)+d(80,60,2.5,W)+d(91,51,2.1,W)+
      d(69,57,1.8,W)+l('M80 59Q80 44 91 39M80 58Q70 46 72 36',B,1.92))],
  ['radiation-board','Radiation-hardened board','Strahlungsfeste Platine',16,
    center(81,56.5,1.1744,p('M42 67L45 53L84 26L110 27L122 42L114 60L79 83L58 85Z')+
      q('M47 66L50 55L87 32L107 33L116 43L109 57L77 78L60 80Z')+p('M65 57L78 43L91 40L104 48L98 59L84 69L71 67Z')+
      u('M72 57L81 47L91 45L98 49L93 57L83 65L75 63Z')+p('M77 56L83 50L91 49L94 51L89 57L83 61L78 60Z')+
      w('M54 61L64 54L70 53M59 69L65 65L72 65M69 73L77 70M84 72L91 66M98 62L107 57L109 51M98 40L105 38L111 42M82 35L83 41',1.98)+
      q('M38 63L46 58L48 65L41 70ZM52 79L57 76L62 82L56 87ZM113 31L118 29L124 34L121 39Z')+d(56,60,2,W)+d(60,69,1.7,W)+
      d(107,56,1.8,W))],
  ['relay-cage','Redundant relay cage','Redundanter Relaiseinschub',18,
    p('M3 31L49 9L96 31V73L50 94L3 73Z')+u('M10 35L49 16L89 35V69L50 87L10 69Z')+l('M49 17V51L12 69M49 51L88 69',B,3)+
      b(27,35,46,26,3,B)+w('M35 42H51M35 50H46',3)+d(64,46,3,W)+v('M8 32L50 70L93 32M50 70V90',5)],
  ['seal-scope','Seal inspection scope','Prüfoptik für Dichtungen',13,
    b(4,64,77,21,5)+w('M12 73H37M49 73H73',3)+l('M63 45L90 14',B,11)+d(49,44,30,W)+r(49,44,25,V,7)+
      q('M31 39H44L49 49L55 39H67V55H31Z')+w('M49 53V58',3)],
  ['sensor-buoy','Modular sensor buoy','Modulare Sensorboje',0,
    center(83,50.5,1.3716,p('M60 47L79 32L100 44L109 64L92 76L67 68Z')+q('M61 47L81 55L100 44L109 64L92 76L67 68Z')+
      u('M72 59L82 63L81 70L73 67ZM92 62L101 58L104 64L94 68Z')+v('M80 34V22M77 21H83',2.2)+
      l('M69 25Q73 17 80 17M91 27Q89 20 85 18',B,1.98)+v('M50 72Q60 68 72 73T94 73T116 72M67 81Q78 77 89 81T110 80',3))],
  ['signal-bridge','Optical downlink bridge','Optische Datenverbindung zur Bodenstation',11,
    b(1,21,26,58)+w('M8 32H20M8 42H20M8 52H20',3)+d(14,69,3,W)+t(72,0,b(1,21,26,58)+w('M8 32H20M8 42H20M8 52H20',3)+
      d(14,69,3,W))+l('M27 49H39L45 33L55 65L63 49H73',B,5),-14],
  ['star-tracker','Star tracker firing pattern','Impulsmuster eines Sternsensors',3,
    p('M10 66L30 41L73 44L93 67L62 87L17 83Z')+o(51,62,27,16,W)+o(51,62,17,11,B)+d(56,60,4,W)+
      l('M35 46L18 21M65 45L83 11',B,3)+s(15,18,11,V)+s(85,10,10)+s(49,24,6)]
]]
