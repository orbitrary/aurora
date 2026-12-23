'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Workshop','Werkstatt',[
  ['saw','Hand saw','Handsäge',10,
    p('M3 38L72 25L80 63L71 67L67 59L59 67L55 59L47 67L43 59L35 67L31 59L23 67L19 59L11 67L3 59Z')+q('M65 19H95V76H82L65 50Z')+u('M75 30H88V57L75 46Z')+d(14,47,3,W),-27],
  ['hammer','Claw hammer','Klauenhammer',17,
    b(38,25,18,73,6,B)+p('M4 8H61Q87 8 96 39Q79 23 62 30L60 42H32L28 32H21V39H4Z')+w('M46 49V86',3),35],
  ['driver','Screwdriver','Schraubendreher',4,
    q('M47 58V23L43 15L46 2H54L57 15L53 23V58Z')+b(33,45,34,54,14)+b(30,41,40,9)+w('M44 56V84M56 56V84'),41],
  ['wrench','Wrench','Schraubenschlüssel',11,
    p('M33 8Q16 31 39 48V84A11 11 0 0 0 61 84V48Q84 31 67 8L61 29H39Z')+d(50,82,6,W)+w('M50 46V66',3)+g(33,r(80,51,10,B,7)),38],
  ['plane','Wood plane','Handhobel',18,
    q('M2 61H97L87 79H13Z')+p('M13 57L21 36H31L41 49H68Q82 42 73 18H86Q97 32 86 57ZM31 16L55 44H70L47 16Z')+d(19,31,9)+v('M7 86Q31 92 64 87T94 90',3)],
  ['vise','Bench vise','Schraubstock',5,
    l('M14 54H90M14 34V76',K,7)+p('M19 18H38V43H62V18H81V68L60 75L68 88H36L43 75L19 68Z')+b(14,10,26,12,2,B)+b(60,10,26,12,2,B)+b(25,84,54,10,3,B)+w('M28 53H70')],
  ['bolt','Threaded bolt','Gewindebolzen',12,
    p('M31 3H69L79 17L70 30H30L21 17Z')+b(35,34,30,61,5,B)+m(5,i=>t(0,i*11,w('M33 47L67 37',3)))+w('M38 16H62'),30],
  ['helmet','Hard hat','Schutzhelm',19,
    p('M10 69C10 1 90 1 90 69Z')+b(4,70,92,12,4,B)+b(39,9,22,51,8,B)+w('M20 57Q20 38 32 30M80 57Q80 38 68 30')],
  ['barrow','Wheelbarrow','Schubkarre',6,
    p('M3 29H76L64 63H23Z')+l('M20 75L67 64L81 18H97M48 69L59 85L65 69',B,5)+d(18,76,13,V)+d(18,76,6,W)+w('M17 38H62')],
  ['trowel','Trowel','Maurerkelle',13,
    p('M50 39L84 91H16Z')+l('M50 68V37',B,6)+b(40,2,20,37,8,B)+w('M30 83H69',3),35]
]]
