'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,r,b,g,s,m,t,center}=require('./primitives.cjs')
module.exports=['Games','Spiele',[
  ['paddle','Table tennis','Tischtennis',0,
    g(-30,d(49,39,34,V)+b(41,63,16,34,6,B)+w('M24 59H74'))+d(83,18,11)],
  ['die','Six-sided die','Spielwürfel',7,
    b(8,8,84,84,14)+m(2,i=>m(3,j=>d(28+i*44,26+j*24,7,W)))+d(50,50,9),17],
  ['maze','Maze','Labyrinth',14,
    v('M5 33V6H94V94H5V53H53V26H73V53H94M5 75H25M22 33V26H37M33 53V35M53 72H74V93',7)+d(6,43,5)+d(38,75,7)],
  ['domino','Domino','Dominostein',1,
    b(26,3,48,94,8)+b(26,52,48,45,7,B)+w('M26 50H74',3)+m(2,i=>m(2,j=>d(39+22*i,16+22*j,5,W)))+d(50,74,7,W),31],
  ['cup','Trophy','Pokal',8,
    l('M27 21H6Q7 49 34 49M73 21H94Q93 49 66 49',B,7)+p('M22 9H78Q78 56 56 60V72L73 83H27L44 72V60Q22 56 22 9')+s(50,30,16,W)+b(20,84,60,8,3,B)],
  ['crown','Crown','Krone',15,
    p('M5 23L30 44L50 12L70 44L95 23L84 74H16Z')+d(6,22,6)+d(94,22,6)+d(50,12,6)+b(15,79,70,10,3,B)+u('M50 39L60 52L50 65L40 52Z')],
  ['rook','Chess rook','Schachturm',2,
    p('M17 7H33V21H43V7H57V21H67V7H83V33L67 45L70 70L82 81H18L30 70L33 45L17 33Z')+w('M30 35H70M36 65H64',4)+b(13,84,74,10,3,B)],
  ['console','Handheld console','Handheld-Konsole',9,
    b(16,3,68,94,12)+b(23,12,54,38,4,B)+b(28,16,44,29,2,W)+w('M27 70H47M37 60V80',6)+d(63,73,6,W)+d(74,61,6,W)+s(50,30,10,V),-14],
  ['joystick','Joystick','Joystick',16,
    l('M50 70L33 22',K,9)+d(32,21,19)+d(27,16,5,W)+p('M17 59H83L97 81V91H3V81Z')+w('M9 80H91',3)+b(67,51,13,9,3,B)],
  ['sword','Adventure','Abenteuer',3,
    p('M50 0L64 17V65H36V17Z')+b(43,66,14,32,5,B)+b(19,61,62,12,5,B)+w('M50 17V56')+d(50,67,6,W),34],
  ['air-hockey','Air hockey in the habitat','Airhockey im Habitat',0,
    b(2,20,96,60,12)+b(8,26,84,48,7,W)+l('M50 28V72',B,2)+r(50,50,12,B,2)+t(23,60,o(0,0,11,7)+b(-5,-11,10,12,3,B))+
      t(77,42,o(0,0,11,7)+b(-5,-11,10,12,3,B))+d(39,37,5,V)+v('M26 39L32 38',2.5),-21],
  ['crater-bocce','Crater bocce','Boccia im Krater',18,
    p('M1 56L20 73L49 80L84 65L99 42L93 70L59 91L22 87Z')+d(20,40,17)+d(15,35,4,W)+d(56,58,14,V)+d(51,53,3.5,W)+
      d(80,19,7)+v('M41 25Q54 11 67 18',3)+l('M75 41L84 29',B,3),-12],
  ['derby-ring','Micro-rover derby','Rennen der Minirover',3,
    o(50,50,50,33)+o(50,50,44,27,W)+o(50,50,17,6,B)+t(51,33,b(-14,-7,28,12,4,B)+b(-9,-12,14,9,3)+d(-8,7,5,V)+
      d(8,7,5,V),0.74)+t(46,66,b(-14,-7,28,12,4,B)+b(-9,-12,14,9,3)+d(-8,7,5,V)+d(8,7,5,V),0.74),-16],
  ['gravity-domino','Falling dominoes on an arc','Fallende Dominosteine im Bogen',7,
    t(19,62,g(-35,b(-13,-24,26,48)+w('M-11 0H11',3)+d(0,-12,3,W)+d(-5,7,3,W)+d(5,16,3,W),0,0))+
      t(52,51,g(-23,b(-13,-24,26,48,4,B)+w('M-11 0H11',3)+d(0,-12,3,W)+d(-5,7,3,W)+d(5,16,3,W),0,0))+
      t(85,40,g(-11,b(-13,-24,26,48)+w('M-11 0H11',3)+d(0,-12,3,W)+d(-5,7,3,W)+d(5,16,3,W),0,0))],
  ['lunar-hopscotch','Hopscotch under low gravity','Hüpfspiel bei geringer Schwerkraft',13,
    center(83.25,55,1.1411,p('M42 76L57 62L72 66L61 83ZM56 60L69 48L85 52L72 65ZM73 66L84 54L98 59L86 74ZM85 53L96 42L111 45L99 58ZM98 60L112 47L124 52L110 66Z')+
      q('M43 76L58 65L68 67L60 79ZM74 66L84 56L95 59L85 70ZM99 59L112 49L121 52L110 62Z')+
      l('M65 58Q67 27 93 29Q106 30 110 43',B,2.1)+d(92,30,3,V)+
      u('M84 58.6Q84.432 60.568 86.4 61Q84.432 61.432 84 63.4Q83.568 61.432 81.6 61Q83.568 60.568 84 58.6Z')),0,1.09],
  ['maze-beads','Two beads in a maze box','Zwei Kugeln im Labyrinth',16,
    center(80,60.5,1.0581,p('M38 55L81 34L123 51L117 67L78 87L37 69Z')+q('M38 55L78 70L123 51L117 67L78 87L37 69Z')+
      u('M45 55L81 42L115 51L78 66Z')+v('M52 55L71 47L87 53L71 59L83 62L101 54M65 56L74 52',1.7)+d(59,55,2.8)+
      d(101,53,2.7,V)+w('M45 64L75 75M84 75L110 61',1.92)),0,1.1],
  ['orbit-knucklebones','Magnetic toss game','Magnetisches Wurfspiel',2,
    p('M4 75L24 48Q40 48 29 62L51 58Q67 54 63 64L88 49Q100 43 97 55L63 88L25 96Z')+w('M41 72L62 65',3.5)+
      t(27,31,g(20,b(-10,-10,20,20,5,B)+d(0,0,4,W),0,0))+t(54,15,g(-18,b(-10,-10,20,20,5,B)+d(0,0,4,W),0,0))+
      t(78,32,g(31,b(-10,-10,20,20,5,B)+d(0,0,4,W),0,0))],
  ['signal-cards','Signal matching cards','Karten mit Signalpaaren',1,
    g(-18,b(10,12,53,68,6)+w('M19 48H27L35 33L42 59L51 45'),38,48)+g(17,b(41,16,51,70,6,W)+b(45,20,43,62,5,B)+
      s(66,51,15,W)+d(53,29,2.4,W)+d(80,73,2.4,W),65,51)],
  ['solar-kite-race','Solar kite race','Rennen mit Sonnendrachen',6,
    center(85,52,1.2442,p('M42 46L64 26L84 43L63 59Z')+q('M42 46L65 43L84 43L63 59Z')+
      w('M65 30L65 43L62 55M46 46L65 43L81 43',1.98)+v('M62 58Q65 70 48 76',1.8)+q('M87 53L109 32L128 47L105 66Z')+
      p('M87 53L109 48L128 47L105 66Z')+w('M110 35L109 48L105 62M92 52L109 48L124 48',1.86)+
      l('M105 66Q102 74 91 77',B,1.75)),-13,1.07],
  ['tether-ball','Tether ball in a rotating bay','Fesselballspiel in einer rotierenden Halle',9,
    center(92.5,53.75,1.4957,v('M75 26L83 77',3.3)+o(83,77,17,6)+l('M75 30Q96 33 105 47',B,2)+d(110,49,9)+d(108,46,2.6,W)+
      w('M74 76H92',1.92)),0,1.06]
]]
