'use strict'
const {V,B,W,p,q,u,l,w,v,d,o,r,b,g,s,m,t,center}=require('./primitives.cjs')
module.exports=['Kitchen','Küche',[
  ['bread','Fresh bread','Frisches Brot',0,
    b(1,22,98,57,27)+m(3,i=>t(i*20,0,w('M21 25L33 48',6)))+l('M14 71Q48 81 86 71',B,6),-21],
  ['coffee','Coffee break','Kaffeepause',7,
    r(75,53,18,B,8)+p('M8 32H73V53Q73 82 41 82Q8 82 8 53Z')+w('M19 48Q19 70 40 70')+b(7,85,79,8,4,B)+m(3,i=>t(15*i,0,l('M25 25Q32 17 24 11L24 6',B,4)))],
  ['citrus','Citrus slice','Zitrusscheibe',14,
    d(48,54,41,V)+d(48,54,34,W)+d(48,54,30)+m(8,i=>g(i*45,w('M48 54V23'),48,54))+p('M58 14Q68 1 98 4Q81 24 58 14')],
  ['cherries','Cherries','Kirschen',1,
    l('M26 70Q48 47 50 6L73 68',B,5)+p('M47 13Q25-1 7 30Q31 34 47 13')+m(2,i=>t(46*i,0,d(27,70,23,V)+w('M13 68Q14 61 20 59')))],
  ['noodles','Bowl of noodles','Nudelschale',8,
    l('M49 58L75 5M55 58L92 14',B,5)+p('M4 45H96Q95 86 50 86Q5 86 4 45')+b(30,84,40,9,3,B)+w('M15 54H85M22 64H77')+m(2,i=>t(i*15,0,v('M27 37Q37 28 27 21Q20 14 29 6',4)))],
  ['maki','Sushi rolls','Sushirollen',15,
    m(3,i=>t([29,4,54][i],[4,46,46][i],b(0,11,43,35,7,i===0?B:V)+o(21,12,22,12,i===0?B:V)+o(21,12,17,8,W)+o(21,12,9,5,i===0?V:B)))],
  ['apple','Apple','Apfel',2,
    p('M48 31C-22 2 17 114 50 91C87 114 116 6 48 31Z')+l('M49 34Q48 19 39 7',B,5)+q('M51 24Q57-1 82 6Q69 27 51 24')+w('M27 61Q25 47 34 43')],
  ['pie','Fruit pie','Obstkuchen',9,
    o(50,59,46,27,B)+o(50,47,46,29)+m(4,i=>t(17*i,0,w('M14 35L33 60M33 35L14 60',3)))+d(50,19,10)+l('M53 15L65 3',B,4)],
  ['carton','Milk carton','Milchpackung',16,
    p('M22 25V91H78V25L63 9H37Z')+q('M60 26L64 10L78 25V91H60Z')+b(34,3,33,8,2,B)+w('M25 27H57M22 79H59')+u('M41 39Q16 68 41 68T41 39')],
  ['spices','Salt and pepper','Salz und Pfeffer',3,
    m(2,i=>t(45*i,i*8,b(8,28,39,58,8,i?B:V)+b(12,10,31,18,8,i?V:B)+m(3,j=>d(19+j*8,18,2,W))+w('M16 43H39M16 69H39',3)+s(28,55,8,W)))],
  ['crumb-trap','Crumb-catching biscuit tray','Kekstablett mit Krümelfang',6,
    o(49,68,45,21,B)+o(49,63,38,15,W)+p('M73 40A29 29 0 1 1 43 11Q43 23 55 23Q53 32 63 32Q65 40 73 40Z')+d(34,32,4,W)+
      d(53,47,5,W)+d(32,52,3,W)+d(64,20,4)+d(80,34,3)+d(75,48,4,V)],
  ['culture-jar','Fermentation jar in the galley','Gärglas in der Bordküche',5,
    center(81,57.5,1.7157,p('M60 40H101L107 49V71Q106 81 82 83Q58 82 55 71V49Z')+
      u('M62 47H100L102 52V69Q100 76 82 77Q64 77 61 69V52Z')+q('M62 61Q79 55 102 61V69Q100 76 82 77Q65 77 62 69Z')+
      b(58,32,46,10,4,B)+w('M65 37H98',1.92)+d(73,57,2.4,V)+d(89,51,2.9,V)+d(90,65,2,W))],
  ['galley-press','Galley sandwich press','Sandwichpresse in der Bordküche',18,
    b(9,66,85,21,8,B)+b(19,50,68,13,6)+l('M23 56H79',B,3)+v('M15 61L14 42L73 11L82 25L23 49',7)+
      q('M22 36L70 10L78 23L26 48Z')+d(15,54,11,V)+d(15,54,4,W)+w('M64 76H81')],
  ['hydroponic-salad','Hydroponic harvest bowl','Schale mit Ernte aus Hydrokultur',2,
    p('M45 51Q32 17 51 3Q70 19 55 53Z')+w('M51 18V42',3)+
    q('M15 57Q-4 49 6 36Q-5 24 11 19Q20 4 29 20Q43 18 40 36L47 53Z')+
    w('M15 26L37 53M24 37L24 25M27 42L14 40',3.3)+
    g(32,o(79,35,17,26)+o(79,35,12,20,W)+o(79,35,8,15,B)+w('M79 26V43',2.4),79,35)+
    d(47,45,13,W)+d(47,45,10,V)+d(68,49,11,W)+d(68,49,8)+
    p('M0 54H100Q94 88 64 92H36Q6 88 0 54Z')+
    b(31,90,38,7,3,B)+b(-1,51,102,8,4,W)+b(1,54,98,8,4,B)+
    w('M17 69Q24 80 37 83',3.5),-4,.91],
  ['orbital-bento','Orbital bento tray','Bentobox in der Umlaufbahn',0,
    b(6,24,87,64,8)+b(12,31,41,49,4,W)+b(58,31,29,49,4,W)+d(72,40,6)+d(72,40,2.4,W)+d(72,55,6)+d(72,55,2.4,W)+d(72,70,6)+
      d(72,70,2.4,W)+d(32,54,16,V)+d(32,54,7,W)+l('M13 17L92 6M13 18L96 17',B,3),-14],
  ['orbital-spoon','Captured drop on a spoon','Tropfen auf einem Löffel',17,
    center(78,58.5,1.3049,p('M37 73L70 57Q73 43 87 39Q106 35 114 47Q118 57 99 66Q85 71 74 63L41 79Z')+
      q('M79 58Q81 47 95 43Q108 41 110 49Q114 58 98 62Q86 67 79 58Z')+
      u('M87 54Q93 50 95 44Q98 48 102 52Q105 57 97 61Q89 62 87 54Z')+w('M42 74L69 60',1.86)+d(117,41,2)),-21,1.1],
  ['ration-tube','Squeeze-tube serving','Mahlzeit aus der Tube',7,
    p('M4 31H54L70 43V58L54 70H4Z')+b(68,42,11,17,2,B)+w('M13 33V68M33 53L45 43')+l('M83 50Q99 49 93 66T102 79',B,5)+
      s(39,51,12,W),-33],
  ['seed-cracker','Seed crackers from the galley','Saatencracker aus der Bordküche',10,
    center(86,56,1.1512,p('M43 59L57 39L79 33L94 47L80 70L61 76Z')+q('M48 61L61 43L78 37L87 48L76 65L61 72Z')+
      p('M67 57L80 36L102 28L119 41L111 61L88 70Z')+q('M70 55L82 40L101 33L114 43L107 58L89 66Z')+
      p('M81 67L103 49L124 48L129 62L115 80L93 84Z')+q('M86 68L105 53L121 52L124 62L113 76L94 80Z')+o(61,54,2.1,3.1,W)+
      o(70,60,2.6,1.7,W)+o(68,48,2.6,1.7,W)+o(95,44,2.2,3.1,W)+o(102,47,2.3,1.6,W)+o(90,54,1.6,2.2,W)+o(106,64,2.4,1.8,W)+
      o(112,59,2.1,2.7,W)+o(109,72,1.9,2.3,W)+w('M94 74L100 72M79 51L83 46',1.73)),0,1.08],
  ['stew-pouch','Warm meal pouch','Warme Mahlzeit im Beutel',8,
    t(0,-4,m(3,i=>t(25+i*14,i%2?0:4,l('M0 22C8 14-7 12 0 2',B,4.2)))+
    g(26,b(73,13,6,45,3)+o(76,11,8,12),76,29)+
    p('M10 31H86L81 48L89 88L78 98H17L7 88L16 48Z')+
    q('M10 31H86L83 43H14ZM8 88H88L78 98H17Z')+
    w('M14 45H81M15 84H82',3)+
    u('M28 61H68Q65 75 55 76H40Q30 74 28 61Z')+
    w('M37 56L39 52M48 56L50 52M59 56L61 52',3.2)),-7,.945],
  ['tea-sphere','Tea brewing in microgravity','Teezubereitung in Schwerelosigkeit',3,
    d(48,57,38,V)+d(48,57,30,W)+l('M58 29L75 8H91',B,6)+q('M20 60Q36 51 47 63T76 59Q72 89 45 84Q24 83 20 60Z')+
      t(45,61,g(39,p('M0 0Q-14-14 3-30Q17-12 0 0Z'),0,0),0.94)+d(35,71,3,W)]
]]
