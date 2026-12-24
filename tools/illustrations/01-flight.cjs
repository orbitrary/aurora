'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,o,r,b,g,s,m,center,soft}=require('./primitives.cjs')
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
    p('M21 88L41 49H54L67 88Z')+l('M51 44L81 14',K)+q('M22 8L88 66Q32 92 22 8Z')+d(81,14,7,V)+b(10,85,70,10,4,B)+w('M35 32Q39 50 53 53',3)],
  ['cryogenic-tug','Cryogenic tug','Schlepper für kryogene Fracht',3,
    b(17,21,59,58,14)+b(9,27,17,46,6,B)+b(64,27,16,46,6,B)+v('M74 50H89V34M89 50V66',6)+l('M1 33L10 38M1 66L10 62',B)+
      w('M46 50V31M40 37L46 42L52 37',3)+m(5,i=>g(60+60*i,w('M46 50V31M40 37L46 42L52 37',3),46,50)),-23],
  ['flight-recorder','Recovered flight recorder','Geborgener Flugschreiber',10,
    b(6,23,75,54,10)+b(12,31,13,38,4,B)+b(34,32,34,35,3,W)+l('M37 51H44L49 39L55 60L59 48H66',B,3)+b(76,31,12,39,4,B)+
      l('M88 40H96M88 58H96',B,5)+w('M17 39V61',3),-28],
  ['free-flyer','Free-flying survey camera','Frei fliegende Vermessungskamera',6,
    center(82.5,55,1,p('M55 44L65 28L91 23L107 34L116 50L110 65L93 77L67 80L53 64Z')+
      q('M57 44L72 45L97 37L107 34L116 50L110 65L93 77L67 80L53 64Z')+p('M66 49L88 39L109 47L107 63L91 71L71 67Z')+
      o(89,55,15,11,W)+o(89,55,10,7,B)+d(90,55,5,V)+d(92,52,2.1,W)+
      p('M58 50L45 42L33 48L47 61L55 60ZM108 61L123 59L132 66L119 76L104 73Z')+
      w('M40 48L48 54M117 66L124 66M72 34L89 30',1.98)+l('M77 78L69 86M98 76L102 84',B,2.2)),0,1.06],
  ['ice-driller','Ice field lander','Landefähre auf einem Eisfeld',9,
    center(81.5,58,1.1364,p('M41 54L48 37L68 26L84 29L102 25L116 38L116 56L100 66L55 68Z')+
      q('M41 54L59 48L81 49L104 44L116 38L116 56L100 66L55 68Z')+
      u('M53 43L68 33L80 35L77 44L59 44ZM86 35L100 32L108 38L89 43Z')+
      v('M56 64L39 75L42 82H53M103 64L124 74L121 81H111',3.5)+p('M73 61L93 59L91 74L78 77Z')+
      q('M78 72L90 70L89 85L85 91L79 87Z')+w('M80 76L89 73M80 82L88 79M81 86L87 84M54 56L68 54M96 54L107 50',1.98)+
      l('M69 83L65 87M99 81L103 84',B,1.65)+d(83,54,1.8,W))],
  ['launch-abort','Capsule abort test','Startabbruchtest einer Kapsel',13,
    center(86,49,1.3944,p('M85 41Q91 24 106 16Q116 26 111 44L103 54L89 49Z')+u('M96 31L102 25L109 32L107 37Z')+
      q('M91 47L104 51L90 65L77 59Z')+p('M75 59L90 66Q84 80 50 82Q66 72 75 59Z')+w('M77 66Q71 74 61 77',1.6)+
      l('M88 61L97 73M102 57L112 62',B,2)+
      p('M119 48Q119.54 50.46 122 51Q119.54 51.54 119 54Q118.46 51.54 116 51Q118.46 50.46 119 48Z'))],
  ['magnetic-sail','Magnetic sail','Magnetsegel',15,
    center(78.25,50.25,1.2739,soft(.17,p('M57 32Q99 9 116 25Q119 45 93 71L72 65Z'))+
      v('M57 32Q99 9 116 25Q119 45 93 71Q68 65 57 32Z',2.5)+v('M57 32Q81 34 93 71M116 25Q83 40 72 65',1.54)+
      q('M47 57L63 48L78 62L69 74L51 71Z')+u('M56 59L63 54L69 61L65 65Z')+l('M49 71L40 77M55 74L47 82',B,2)+
      v('M76 61L93 71',1.79)),0,1.03],
  ['micrometeor-shield','Micrometeor shield','Schutzschild gegen Mikrometeoriten',14,
    center(77,49,1.3378,p('M58 29L81 17L112 32L114 54Q110 70 84 81Q59 73 56 59Z')+
      u('M63 34L82 24L105 36L107 53Q105 64 85 74Q64 68 63 56Z')+q('M67 39L84 32L100 41L99 52Q94 63 85 67Q69 61 67 52Z')+
      w('M73 55L79 46L88 43L96 46M88 43V58',1.6)+v('M53 46L43 41M54 52H41M56 59L47 64',1.7))],
  ['relay-kite','Folded relay antenna','Gefaltete Relaisantenne',17,
    p('M7 25L54 5L96 35L58 65L14 56Z')+q('M7 25L52 35L54 5ZM52 35L96 35L58 65Z')+
      w('M53 8L52 35L91 35M11 26L52 35L18 54',3)+l('M51 37L67 72L54 81',B)+d(67,72,6,V)+b(25,75,31,19,6)+d(35,84,4,W),-11],
  ['sample-return','Sample return capsule','Probenrückkehrkapsel',5,
    center(77.5,51,1.2394,v('M48 40L68 73L100 40M63 40L68 73L83 40',1.8)+
      p('M42 43Q47 15 73 17Q97 17 106 40L90 43L80 39L67 44L56 40Z')+soft(.7,w('M58 33Q63 22 73 19Q82 22 90 32',1.79))+
      q('M58 74Q68 58 79 74L83 82Q70 87 54 83Z')+w('M61 77H76',1.8)+d(111,79,2.2,V))],
  ['space-elevator','Orbital lift','Aufzug in die Umlaufbahn',0,
    v('M38 11H62M46 13V85M55 13V85')+b(27,30,47,38,7,B)+b(32,35,37,19,5,W)+m(3,i=>d(40+10*i,61,2.3,W))+
      p('M14 87L37 78H62L84 87V96H14Z')+w('M43 87H57',3),12]
]]
