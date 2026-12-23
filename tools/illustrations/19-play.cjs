'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    p('M50 0L64 17V65H36V17Z')+b(43,66,14,32,5,B)+b(19,61,62,12,5,B)+w('M50 17V56')+d(50,67,6,W),34]
]]
