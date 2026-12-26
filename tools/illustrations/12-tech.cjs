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
    t(0,-6,p('M2 42H98L89 89L80 96H20L11 89Z')+
    q('M3 42H97L86 82H14Z')+
    w('M13 83H87M46 88H54',3.3)+
    m(2,j=>m(4,i=>t(18+i*21+j*(3-i*2),52+j*19,
      b(-7,-6,14,12,2,W)+d(0,0,3,V))))+
    m(3,i=>t(21*i,-3*i,
      l('M24 35L34 24',B,4)+p('M39 18L36 31L26 23Z')))+
    v('M28 12Q42 2 63 3',3.3)),-10,.985],
  ['radiation-board','Radiation-hardened board','Strahlungsfeste Platine',16,
    t(3,-3,b(4,17,82,76,8)+
    m(5,i=>b(16+13*i,84,7,9,1.3,B))+
    d(13,25,3,W)+d(77,25,3,W)+
    w('M5 41H14L20 47M5 66H14L20 60M32 77V72M78 77V64',3.7)+
    d(20,47,3,W)+d(20,60,3,W)+
    p('M26 32L54 22L79 32V48Q79 67 54 78Q26 67 26 48Z',W)+
    q('M31 36L54 27L74 36V48Q74 63 54 73Q31 63 31 48Z')+
    b(42,40,22,22,3,W)+b(47,45,12,12,2)+
    l('M82 12L91 3M91 22L101 19M69 10L71 1',B,3.7)),-9,.953],
  ['relay-cage','Redundant relay cage','Redundanter Relaiseinschub',18,
    p('M3 31L49 9L96 31V73L50 94L3 73Z')+u('M10 35L49 16L89 35V69L50 87L10 69Z')+l('M49 17V51L12 69M49 51L88 69',B,3)+
      b(27,35,46,26,3,B)+w('M35 42H51M35 50H46',3)+d(64,46,3,W)+v('M8 32L50 70L93 32M50 70V90',5)],
  ['seal-scope','Seal inspection scope','Prüfoptik für Dichtungen',13,
    b(4,64,77,21,5)+w('M12 73H37M49 73H73',3)+l('M63 45L90 14',B,11)+d(49,44,30,W)+r(49,44,25,V,7)+
      q('M31 39H44L49 49L55 39H67V55H31Z')+w('M49 53V58',3)],
  ['sensor-buoy','Modular sensor buoy','Modulare Sensorboje',0,
    t(0,-4,v('M50 12V39M31 64L39 26H61L69 64M37 44H63',5)+
    d(50,9,7)+l('M37 3Q32 9 37 15M63 3Q68 9 63 15',B,3.4)+
    b(29,23,42,13,4,B)+b(28,41,44,13,4)+
    w('M39 29H48M50 47H62',3.5)+d(57,29,2.4,W)+d(40,47,2.4,W)+
    p('M10 58H90L85 73Q74 76 63 72Q52 67 45 71Q33 78 24 74L14 71Z')+
    u('M28 62H37L39 70H30ZM63 62H72L70 69H61Z')+
    l('M1 82Q12 76 25 82T50 82T75 82T100 82M18 94Q28 99 40 94T66 94T87 94',B,4.2)),4,1],
  ['signal-bridge','Optical downlink bridge','Optische Datenverbindung zur Bodenstation',11,
    b(1,21,26,58)+w('M8 32H20M8 42H20M8 52H20',3)+d(14,69,3,W)+t(72,0,b(1,21,26,58)+w('M8 32H20M8 42H20M8 52H20',3)+
      d(14,69,3,W))+l('M27 49H39L45 33L55 65L63 49H73',B,5),-14],
  ['star-tracker','Star tracker firing pattern','Impulsmuster eines Sternsensors',3,
    t(0,-6,v('M20 20L38 44M50 20V42M79 24L62 44',3.4)+
    s(12,11,11)+s(50,6,9,V)+s(89,14,13)+
    p('M18 47L26 84Q50 98 74 84L82 47Z')+
    b(7,61,86,36,6,W)+b(11,65,78,28,4,B)+
    w('M17 84H26V73H33V84H47V77H53V84H67V70H74V84H83',3.3)+
    o(50,47,32,14)+o(50,47,24,9,W)+o(50,47,17,6,B)+o(43,45,4,2,W)),-6,.988]
]]
