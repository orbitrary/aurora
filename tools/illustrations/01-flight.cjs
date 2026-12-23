'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    p('M21 88L41 49H54L67 88Z')+l('M51 44L81 14',K)+q('M22 8L88 66Q32 92 22 8Z')+d(81,14,7,V)+b(10,85,70,10,4,B)+w('M35 32Q39 50 53 53',3)]
]]
