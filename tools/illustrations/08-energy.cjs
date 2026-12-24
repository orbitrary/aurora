'use strict'
const {V,B,W,p,q,u,l,w,v,d,b,g,s,m,t,center}=require('./primitives.cjs')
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
    v('M28 94L50 7L73 94M15 31H85M7 56H93M30 90L59 58M70 90L41 58',6)+m(2,i=>t(60*i,0,b(15,34,10,14,2,B)+b(15,59,10,14,2,B)))],
  ['arc-relay','Arc relay','Lichtbogenrelais',0,
    b(2,27,18,46,5)+b(80,27,18,46,5)+v('M17 50H28M72 50H81',9)+q('M55 15L30 53H47L38 85L71 39H53Z')+
      w('M10 34V46M90 53V65',3)+l('M23 18L31 28M77 81L69 72',B,3),-28],
  ['dust-alternator','Electrostatic dust curtain','Elektrostatischer Staubvorhang',15,
    p('M4 20L27 9V76L4 89Z')+q('M73 10L96 23V90L73 77Z')+w('M10 30L20 25M80 27L90 32',3)+
      p('M56 16L37 48H49L43 69L65 38H53Z')+d(34,28,3,V)+d(46,12,4)+d(64,9,3)+d(63,62,4,V)+d(54,73,3)+d(34,63,4)+
      d(38,84,3,V)+d(58,89,4)+d(68,80,3)],
  ['flywheel','Flywheel energy store','Schwungradspeicher',7,
    p('M35 60L12 87H88L66 60Z')+b(7,85,86,8,4,B)+d(50,42,38,V)+d(50,42,28,W)+v('M50 11V73M19 42H81',6)+d(50,42,15)+
      d(50,42,6,W)+w('M21 26L31 16',3)],
  ['geothermal-core','Geothermal wells','Geothermiebohrungen',1,
    b(5,43,90,49,5)+b(5,31,90,12,4,B)+b(15,9,22,24)+b(62,17,24,17)+w('M26 27V81H51V64M74 25V58',5)+
      q('M57 84L68 65L73 76L81 70L90 85Z')+m(3,i=>d(38+9*i,51,3,W))],
  ['ice-cell','Hydrogen ice cell','Zelle mit Wasserstoffeis',12,
    b(34,2,32,14,4,B)+b(16,14,68,82,11)+b(23,24,54,60,6,B)+w('M50 54V31M43 38L50 44L57 38',3)+
      m(5,i=>g(60+60*i,w('M50 54V31M43 38L50 44L57 38',3),50,54))+w('M38 90H62',3)],
  ['radiator-fins','Heat rejection wing','Kühlflügel',4,
    b(9,16,82,68,7)+b(19,5,18,16,3,B)+b(15,23,10,54,4,W)+b(15,33,10,44,3,B)+t(15,0,b(15,23,10,54,4,W)+b(15,33,10,44,3,B))+
      t(30,0,b(15,23,10,54,4,W)+b(15,33,10,44,3,B))+t(45,0,b(15,23,10,54,4,W)+b(15,33,10,44,3,B))+t(60,0,b(15,23,10,54,4,W)+
      b(15,33,10,44,3,B)),-26],
  ['reactor-loop','Closed coolant loop','Geschlossener Kühlkreislauf',18,
    center(81,54.5,1.0795,l('M69 30H52Q44 30 44 42V64Q44 73 53 73H70M90 73H110Q119 73 119 64V41Q119 30 108 30H92',B,5)+
      p('M66 24H95V76L81 85L66 76Z')+u('M71 33H90V66L81 73L71 66Z')+l('M81 38V62M77 57L81 63L85 57',B,2.5)+
      v('M49 52L44 46L38 52M113 53L119 59L124 53',2.2)+d(81,78,2)),0,1.06],
  ['solar-lens','Concentrated sunlight','Gebündeltes Sonnenlicht',16,
    center(74.5,52.5,1.172,d(40,33,12,V)+l('M47 31L82 39L103 65M45 39L78 47L103 65',B,2)+
      p('M82 27Q100 44 80 61Q72 50 82 27Z')+w('M83 32Q89 46 81 55',1.92)+q('M92 67L108 61L121 67L109 74Z')+
      p('M92 67L109 74L121 67L121 76L109 84L92 77Z')+d(105,67,2.5,W))],
  ['sunlight-vault','Rooftop light storage','Lichtspeicher auf dem Dach',5,
    d(25,19,10)+l('M25 4v-5',B,3)+m(7,i=>g(45+45*i,l('M25 4v-5',B,3),25,19))+l('M39 33L55 57M48 33L65 56',B,3)+
      p('M7 60H95L83 88H16Z')+q('M8 53L40 40L47 53ZM64 38L88 28L94 53H75Z')+w('M29 73H65')+d(78,73,4,W)],
  ['tidal-dynamo','Tidal dynamo','Gezeitendynamo',13,
    d(50,36,34,V)+d(50,36,27,W)+q('M49 36Q21 23 43 15L54 37Z')+g(120,q('M49 36Q21 23 43 15L54 37Z'),50,36)+
      g(240,q('M49 36Q21 23 43 15L54 37Z'),50,36)+d(50,36,7)+d(50,36,3,W)+
      v('M5 80Q16 72 27 80T49 80T71 80T93 80M22 91Q33 83 44 91T66 91')]
]]
