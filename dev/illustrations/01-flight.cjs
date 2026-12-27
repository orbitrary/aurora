'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,r,b,g,s,m,center,soft,t}=require('./primitives.cjs')
module.exports=['Spaceflight','Raumfahrt',[
  ['shuttlecraft','Shuttle','Raumfähre',0,
    q('M37 36L4 79L38 71ZM63 36L96 79L62 71Z')+p('M50 2Q70 20 64 79L50 71L36 79Q30 20 50 2')+u('M40 38Q50 27 60 38L58 43Q50 38 42 43Z')+q('M42 81L50 97L58 81L50 78Z'),26],
  ['probe','Interstellar probe','Interstellare Sonde',7,
    l('M5 57H95M50 54V11',K,5)+b(30,34,40,45,7)+m(2,i=>b(2+i*73,43,23,29,2,B)+w('M'+(13+i*73)+' 48V67',3))+p('M26 7Q50 55 74 7Z')+d(50,5,4)+d(50,56,11,W)+d(50,56,6)+q('M41 83H59L65 95H35Z'),16],
  ['thruster','Jet engine','Strahltriebwerk',14,
    b(31,4,38,53,6,B)+p('M19 11H81L72 45H28ZM29 50H71L84 71H16Z')+w('M32 22H68M32 32H68')+m(5,i=>l('M'+(24+13*i)+' 79v'+[5,10,16,10,5][i],B,6)),-16],
  ['gantry','Launch tower','Startrampe',1,
    v('M12 88V15H57V32M13 44H40M13 66H34',7)+l('M14 37L33 17M14 64L32 46M14 85L31 69',B)+q('M47 64L38 79H87L77 64V41Q77 23 62 8Q47 23 47 41Z')+d(62,41,7,W)+w('M51 58H73')+b(4,86,92,9)],
  ['glove','Space glove','Raumanzughandschuh',8,
    p('M29 70L8 45Q7 34 19 37L27 44V20A6 6 0 0 1 39 20V37H43V11A6 6 0 0 1 55 11V37H59V17A6 6 0 0 1 71 17V40H75V28A6 6 0 0 1 87 28V54L76 70Z')+b(24,74,57,20,5,B)+w('M42 49H69M42 58H57')+d(67,84,4,W),-15],
  ['docking','Docking module','Andockmodul',15,
    l('M4 50H96M50 6V94',K,10)+b(10,26,80,48,9)+b(34,12,32,76,6,B)+r(50,50,12,W,5)+w('M19 40V60M81 40V60',5)+p('M39 2H61V8H39ZM39 92H61V98H39Z'),32],
  ['air','Air supply','Luftvorrat',2,
    l('M29 31V6H71V31',K,6)+d(50,10,9)+m(2,i=>b(11+i*41,20,37,74,15,i?B:V)+w('M'+(19+i*41)+' 43h21m-21 10h21',5)),12],
  ['walk','Spacewalk','Weltraumspaziergang',9,
    l('M53 51Q76 76 90 55T86 25',B)+v('M32 47L13 30M64 46L83 29M40 68L29 90M57 68L69 89',14)+b(26,35,45,40,9)+d(48,26,24,W)+r(48,26,22,V,6)+b(32,18,32,17,7,B)+w('M41 59H56'),16],
  ['porthole','Planet through a porthole','Planet im Bullauge',16,
    d(50,50,46,V)+d(50,50,35,W)+m(8,i=>g(45*i,d(50,9,2,W)))+p('M21 57Q41 58 67 25A31 31 0 1 1 21 57Z',B)+s(38,38,11,V)+w('M42 69Q55 64 65 52',3)],
  ['tracking','Tracking dish','Peilantenne',3,
    t(-2,-3,p('M45 52H66L82 89H30Z')+b(20,86,72,9,4,B)+
    w('M50 80H62',3.5)+d(56,58,10)+
    g(-34,w('M13 37C16 60 41 74 64 66Q85 59 91 37',6)+
      p('M13 37C16 60 41 74 64 66Q85 59 91 37Z')+
      o(52,37,39,13,W)+o(52,36,38,10,B)+
      w('M27 36L52 9L77 36',8)+l('M27 36L52 9L77 36',V,3.8)+
      d(52,10,7,V)+w('M63 59Q72 56 77 51',3.3),52,37)+
    s(18,6,9)),0,1.01],
  ['cryogenic-tug','Cryogenic tug','Schlepper für kryogene Fracht',3,
    b(17,21,59,58,14)+b(9,27,17,46,6,B)+b(64,27,16,46,6,B)+v('M74 50H89V34M89 50V66',6)+l('M1 33L10 38M1 66L10 62',B)+
      w('M46 50V31M40 37L46 42L52 37',3)+m(5,i=>g(60+60*i,w('M46 50V31M40 37L46 42L52 37',3),46,50)),-23],
  ['flight-recorder','Recovered flight recorder','Geborgener Flugschreiber',10,
    b(6,23,75,54,10)+b(12,31,13,38,4,B)+b(34,32,34,35,3,W)+l('M37 51H44L49 39L55 60L59 48H66',B,3)+b(76,31,12,39,4,B)+
      l('M88 40H96M88 58H96',B,5)+w('M17 39V61',3),-28],
  ['free-flyer','Free-flying survey camera','Frei fliegende Vermessungskamera',4,
    l('M7 43H94M49 32V7',V,5)+d(49,6,4.3)+
    m(2,i=>t(i?85:-5,25,b(0,0,20,36,2,B)+w('M10 3V33M2 12H18M2 24H18',2.5)))+
    p('M19 32L31 19H68L81 32V62Q81 78 69 85Q50 102 31 85Q19 78 19 62Z')+
    w('M37 27H55',3.5)+d(65,27,2,W)+
    d(50,62,27.5,W)+d(50,62,24)+d(50,62,17,W)+d(50,62,13,V)+
    w('M42 61Q44 55 49 55',3.5)+
    l('M9 75V90H22M78 90H91V75',B,4),12,.965],
  ['ice-driller','Ice field lander','Landefähre auf einem Eisfeld',9,
    t(0,-5,q('M-6 69L-1 48L7 43L14 56L9 65ZM84 56L93 34L100 44L107 68L91 66Z')+
    p('M-2 77L23 69L83 68L104 78L79 88L34 89Z')+
    q('M0 81L32 92L55 91L45 99L22 96ZM61 92L80 91L101 83L94 93L65 99L55 97Z')+
    l('M32 46L12 69H24M68 46L88 69H76M36 55L29 78H18M64 55L71 78H82',W,8)+
    v('M32 46L12 69H24M68 46L88 69H76M36 55L29 78H18M64 55L71 78H82',4)+
    l('M54 21V2H66',V,3.5)+d(66,2,4)+
    p('M21 36L34 11H66L79 36V52H21Z')+
    q('M21 39H79V54H21ZM44 57H56L59 63H41Z')+
    u('M29 34L38 20H48V34ZM52 34V20H62L71 34Z')+w('M34 46H46M54 46H66',3)),0,.94],
  ['launch-abort','Capsule abort test','Startabbruchtest einer Kapsel',13,
    p('M3 85H39V101H3ZM8 70H34L39 81H3Z')+
    w('M11 91V97M21 91V97M31 91V97',3)+
    l('M-5 60L2 64M12 52V60M52 82L58 79',B,3.5)+
    g(31,b(63,-6,9,23,4,B)+p('M61 6H74L85 22H50Z')+
      l('M62 20V32M74 20V32',V,4)+
      p('M55 27H80L91 54H44Z')+b(43,57,49,8,3,B)+
      u('M59 34H76L79 43H56Z')+
      q('M47 22Q25 37 25 73Q34 43 50 30ZM88 22Q110 37 110 73Q101 43 85 30Z')+
      l('M42 46L34 68M93 46L101 68',B,3),67,37),0,.98],
  ['magnetic-sail','Magnetic sail','Magnetsegel',15,
    center(78.25,50.25,1.2739,soft(.17,p('M57 32Q99 9 116 25Q119 45 93 71L72 65Z'))+
      v('M57 32Q99 9 116 25Q119 45 93 71Q68 65 57 32Z',2.5)+v('M57 32Q81 34 93 71M116 25Q83 40 72 65',1.54)+
      q('M47 57L63 48L78 62L69 74L51 71Z')+u('M56 59L63 54L69 61L65 65Z')+l('M49 71L40 77M55 74L47 82',B,2)+
      v('M76 61L93 71',1.79)),0,1.03],
  ['micrometeor-shield','Micrometeor shield','Schutzschild gegen Mikrometeoriten',14,
    p('M61 3Q40 48 69 98L53 92Q22 54 45 12Z')+
    q('M68 8Q50 49 75 91L90 81Q70 46 86 14Z')+
    s(23,48,10,V)+l('M-1 35L14 40M3 48L10 50M19 11L29 24M20 86L27 70',B,4)+
    p('M-3 15L5 12L14 20L9 28L0 25ZM0 66L10 59L16 68L11 77L1 74Z')+
    d(30,7,3,V)+d(30,93,3)+
    w('M74 25Q70 48 78 63',3.5),-12,1.02],
  ['relay-kite','Folded relay antenna','Gefaltete Relaisantenne',17,
    t(1,5,l('M29 70L57 62L69 81',V,6)+b(9,65,41,23,6)+
    b(16,71,16,11,3,W)+d(41,76,3,W)+
    p('M6 17L31 7L52 55L40 58ZM35 8L61 13L56 55ZM65 15L84 34L60 57Z')+
    q('M10 26L37 60L17 53ZM85 39L94 56L64 61Z')+
    d(56,63,12,W)+d(56,63,8)+d(56,63,3,W)+
    l('M69 4Q86 7 94 22M74-6Q94-1 103 16',B,4)+
    b(60,79,20,10,3,B)),-7,.97],
  ['sample-return','Sample return capsule','Probenrückkehrkapsel',5,
    l('M6 36L35 73M32 34L43 70M68 34L57 70M94 36L65 73',V,3.2)+
    p('M3 42C3-12 97-12 97 42Q81 32 67 42Q50 30 33 42Q19 32 3 42Z')+
    q('M33 40Q34 8 50 2Q66 8 67 40Q50 30 33 40Z')+
    w('M32 40Q32 17 42 8M68 40Q68 17 58 8',3)+
    p('M19 92Q27 61 39 61H61Q73 61 81 92Z')+
    b(17,92,66,8,4,B)+
    w('M44 69H56M46 74V82Q50 88 54 82V74',3.5),-8,.956],
  ['space-elevator','Orbital lift','Aufzug in die Umlaufbahn',0,
    v('M38 11H62M46 13V85M55 13V85')+b(27,30,47,38,7,B)+b(32,35,37,19,5,W)+m(3,i=>d(40+10*i,61,2.3,W))+
      p('M14 87L37 78H62L84 87V96H14Z')+w('M43 87H57',3),12]
]]
