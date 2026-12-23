'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Landscapes','Landschaften',[
  ['waterfall','Waterfall','Wasserfall',10,
    p('M3 19H60L83 47L95 79H4Z')+q('M15 19H55Q72 20 72 39V76H31V43Q31 19 15 19')+w('M37 24Q44 30 44 43V58M58 34V71',4)+b(8,80,85,7,3,B)+b(30,91,47,5,2,B)+d(81,21,10,V)],
  ['cave','Limestone cave','Tropfsteinhöhle',17,
    p('M2 91L12 42L43 9L75 14L94 39L98 91Z')+u('M24 91V55L33 38L39 66L48 25L57 50L63 37L78 62V91Z')+q('M14 91L30 70L39 83L51 58L60 79L71 67L82 91Z')],
  ['mesa','Sandstone mesa','Tafelberg',4,
    p('M3 85L19 61L29 21H70L81 62L96 85Z')+w('M25 35H70M35 44H60M28 66H79')+q('M5 89L56 75L81 83L96 81V91H5Z')+d(83,18,11)],
  ['canyon','Canyon trail','Weg durch die Schlucht',11,
    p('M5 17H28L40 40L30 69L42 91H5ZM95 6H69L58 42L69 66L58 91H95Z')+q('M47 36Q59 55 48 69T64 94H41Q32 82 43 66T47 36')+w('M10 31H24M12 41H29M73 23H89M76 74H92',3)],
  ['wave','Breaking wave','Brandung',18,
    p('M1 83C38 77 17 10 69 14Q93 16 93 47C75 30 54 46 64 61Q71 72 98 72L79 88Z')+q('M1 83C50 85 21 24 72 25C47 40 56 93 96 81Q58 105 1 83')+d(42,9,5)+d(22,25,4,V)+w('M39 64Q41 48 51 39',3)],
  ['ice','Drifting iceberg','Treibender Eisberg',5,
    p('M6 57L29 29L38 41L57 6L68 38L80 26L94 57Z')+q('M8 62L37 91L47 77L66 95L91 62ZM57 6L39 57H67Z')+l('M5 59H95',W,5)+w('M42 67L59 86',3)],
  ['junction','Fork in the road','Weggabelung',12,
    q('M3 47L32 10L63 47ZM41 47L69 19L97 47Z')+p('M33 95L42 68L12 53H29L50 62L71 53H88L58 68L67 95Z')+w('M50 72V77M50 84V90',3)+d(50,13,7,V)],
  ['summit','Mountain peak','Berggipfel',19,
    q('M2 87L29 35L59 87ZM53 87L79 41L99 87Z')+p('M16 87L53 8L88 87Z')+u('M53 22L37 55L50 49L56 57L65 50Z')+d(78,20,10)],
  ['island','Island retreat','Inselidylle',6,
    p('M5 78Q48 42 95 78Z')+v('M54 68Q60 40 39 29',6)+q('M39 29Q9 17 7 47Q19 35 34 35Q17 40 23 61Q25 48 39 36Q47 47 67 45L47 31L74 28Q59 8 41 23Q39 8 17 8Z')+l('M8 85H89M42 94H76',B,5)],
  ['spring','Hot spring','Thermalquelle',13,
    o(50,69,46,22)+o(50,66,34,13,W)+o(50,66,24,7,B)+m(3,i=>t(19*i,0,l('M32 44C13 26 43 24 30 9',i===1?B:V,6)))]
]]
