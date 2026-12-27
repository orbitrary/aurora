'use strict'
const {V,B,W,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    p('M54 19H85V33H103L94 45H85V66L72 79L77 88H36L43 72L55 60Z')+
    b(29,84,59,9,3,B)+b(54,11,32,12,2,B)+
    p('M9 20H39V45H63V67H22Q9 66 9 54Z')+
    b(8,11,31,12,2,B)+
    w('M15 27H33M61 27H78M39 42V59H72M24 49H31',3.5)+
    l('M-3 55H19M45 50H70',B,7)+
    w('M51 47L48 53M61 47L58 53',2.4)+
    g(-17,v('M1 34V76',4)+d(1,33,5)+d(1,77,5),1,55),-4,.886],
  ['bolt','Threaded bolt','Gewindebolzen',12,
    p('M31 3H69L79 17L70 30H30L21 17Z')+b(35,34,30,61,5,B)+m(5,i=>t(0,i*11,w('M33 47L67 37',3)))+w('M38 16H62'),30],
  ['helmet','Hard hat','Schutzhelm',19,
    p('M10 69C10 1 90 1 90 69Z')+b(4,70,92,12,4,B)+b(39,9,22,51,8,B)+w('M20 57Q20 38 32 30M80 57Q80 38 68 30')],
  ['barrow','Wheelbarrow','Schubkarre',6,
    p('M3 29H76L64 63H23Z')+l('M20 75L67 64L81 18H97M48 69L59 85L65 69',B,5)+d(18,76,13,V)+d(18,76,6,W)+w('M17 38H62')],
  ['trowel','Trowel','Maurerkelle',13,
    p('M50 39L84 91H16Z')+l('M50 68V37',B,6)+b(40,2,20,37,8,B)+w('M30 83H69',3),35],
  ['alignment-clamp','Alignment clamp on the bench','Justierklemme an der Werkbank',19,
    p('M77 3V18H34V80H77V95H26Q15 94 15 83V14Q15 3 26 3Z')+b(38,59,57,20,2,B)+v('M64 6V48M46 9H83',6)+b(51,47,26,8,3)+
      w('M47 68H73',3),21],
  ['diamond-cut','Grinder cutting a basalt core','Trennschleifer an einem Basaltkern',0,
    b(4,63,93,26,4,B)+w('M53 62L49 81M15 71H36',3)+d(53,39,29,V)+d(53,39,19,W)+d(53,39,9)+v('M37 26L11 12',10)+
      l('M29 56A29 29 0 0 1 77 22',B,7)+s(51,65,10,W)+l('M82 54L92 46M81 43L85 35',B,3),-12],
  ['inspection-mirror','Inspection around a corner','Inspektion um die Ecke',17,
    p('M8 5H90V72H74V22H8Z')+w('M20 13H46')+l('M15 88L52 52',B,12)+d(52,47,24,V)+d(52,47,17,W)+
      l('M41 49L52 38M49 55L60 44',B)+d(82,59,4,W)],
  ['print-head','Ceramic extrusion head','Extrusionskopf für Keramik',4,
    b(17,5,66,21)+q('M22 30H78L66 48H34Z')+p('M38 48H62L54 61H46Z')+b(6,81,88,12)+l('M50 62V74H27Q20 78 39 78H76',B,3)+
      m(3,i=>d(34+8*i,15,3,W))],
  ['rivet-gun','Riveting the hull seam','Vernieten einer Rumpfnaht',13,
    p('M4 12H76V33L45 38L29 68H8L23 34L4 29Z')+b(63,32,18,20,4,B)+v('M72 48V71',6)+l('M9 82H94M22 94H94',B,6)+
      b(63,69,18,10)+m(3,i=>d(25+13*i,82,2,W))+w('M16 21H46M28 42L19 59',3),-16],
  ['solder-jig','Soldering a sensor fin','Löten einer Sensorlamelle',5,
    p('M1 72L34 52L91 65V79L58 96L2 84Z')+w('M12 72L35 76L47 67M61 85L76 77',3)+l('M49 65L70 36',B,7)+
      g(36,b(65,1,19,43,6)+b(60,34,29,7,3,B),74,31)+s(47,67,10,W)+l('M36 58L29 47M48 54L46 44',B,3)],
  ['tension-spool','Tensioned spool','Spule unter Spannung',6,
    o(65,44,20,36,B)+b(24,16,43,56,4)+o(63,44,16,28)+
    m(3,i=>t(i*8,0,w('M41 19C59 29 59 59 41 69',2.8)))+
    o(23,44,23.5,39,W)+o(23,44,20,36,B)+o(23,44,11,21,W)+o(23,44,6,13)+
    l('M48 70L82 94A12.2 12.2 0 0 0 100.5 88L112 57',V,4)+
    d(89,84,7.5)+d(89,84,3,W),-12,.951],
  ['thread-gauge','Thread pitch gauge','Gewindelehre',12,
    b(2,20,96,20,7)+p('M32 36H93L83 52L73 40L63 52L53 40L43 52Z')+d(15,30,6,W)+
      q('M16 78V57H32L42 69L52 57L62 69L72 57L82 69L92 57V78Z')+w('M40 28H81',3),-28],
  ['torque-collar','Torque collar in the assembly jig','Drehmomentring in der Montagevorrichtung',1,
    b(24,39,73,23,9,B)+p('M15 21H44L59 36V64L45 79H15L1 64V36Z')+u('M13 50L21 33H39L48 50L39 66H21Z')+
      w('M68 43V58M76 43V54M84 43V58',3),-29],
  ['vacuum-gripper','Vacuum gripper lifting a tile','Vakuumgreifer hebt eine Platte',10,
    v('M9 29L44 11L63 32V48',9)+d(44,11,10)+d(44,11,4,W)+d(9,29,8)+d(9,29,3,W)+q('M54 43H72L87 57H39Z')+
      p('M10 70L44 58H88L97 73L56 90L11 82Z')+w('M15 72L57 80L90 69',3)]
]]
