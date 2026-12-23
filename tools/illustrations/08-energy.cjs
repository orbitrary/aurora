'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
module.exports=['Energy','Energie',[
  ['turbine','Wind turbine','Windkraftanlage',10,
    q('M43 94L48 39H52L58 94Z')+m(3,i=>g(i*120,p('M48 40L46 14L55 0L53 41Z'),50,40))+d(50,40,9)+d(50,40,4,W)+b(12,91,76,6)],
  ['solar','Solar array','Solaranlage',17,
    l('M50 72V93M24 93H76',B,6)+m(8,i=>g(45*i,l('M28 0V6',V,3),28,22))+d(28,22,11)+p('M18 37H82L98 77H2Z')+w('M39 37L33 77M61 37L67 77M12 56H88',3)],
  ['hydro','Reservoir','Stausee',4,
    m(3,i=>t(0,i*11,l('M3 62Q14 53 24 62T46 62T68 62T92 62',B,6)))+p('M14 48L4 13H96L86 48Z')+w('M32 17V41M50 17V41M68 17V41')],
  ['cycle','Material cycle','Wertstoffkreislauf',11,
    m(3,i=>g(i*120,p('M7 56L31 16Q40 3 57 13L67 27L76 23L73 46L50 40L58 35L46 18L23 65Z',i===1?B:V),50,55))+s(50,55,10)],
  ['battery','Charge level','Ladezustand',18,
    b(5,24,80,54,9)+b(87,37,9,28,4,B)+b(13,31,64,40,4,W)+b(18,36,32,30,3,B)+p('M63 27L38 53H51L43 76L69 47H56Z'),-19],
  ['plug','Power plug','Netzstecker',5,
    v('M50 67V99',9)+l('M34 6V39M66 6V39',B,9)+p('M16 31H84V45A34 34 0 0 1 16 45Z')+w('M28 46H72M39 57H61'),34],
  ['lamp','Bright idea','Idee',12,
    p('M33 72C33 62 15 56 15 36A35 35 0 0 1 85 36C85 56 67 62 67 72Z')+w('M41 69V50L31 40M59 69V50L69 40M37 45H63')+l('M36 80H64M42 90H58',B,6)],
  ['bolt','Lightning','Blitz',19,
    p('M42 3H77L56 40H84L26 99L41 58H15Z')+l('M16 16L22 23M4 35L13 38M73 80L80 87M84 67L96 71',B,5)],
  ['heat','Geothermal energy','Geothermie',6,
    p('M43 1C74 18 61 36 79 25Q101 71 50 72C24 71 4 52 27 23Q29 36 39 37Q48 31 43 1')+u('M51 34Q28 60 51 64Q72 59 51 34')+l('M9 81H91M24 93H76',B,6)],
  ['line','Power lines','Stromleitungen',13,
    v('M28 94L50 7L73 94M15 31H85M7 56H93M30 90L59 58M70 90L41 58',6)+m(2,i=>t(60*i,0,b(15,34,10,14,2,B)+b(15,59,10,14,2,B)))]
]]
