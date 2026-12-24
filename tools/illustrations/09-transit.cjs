'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,r,b,m,center}=require('./primitives.cjs')
module.exports=['Transport','Verkehr',[
  ['metro','Metro','U-Bahn',0,
    b(13,5,74,72,17)+b(20,21,60,31,6,W)+v('M50 22V50',5)+d(28,63,5,W)+d(72,63,5,W)+l('M30 79L19 95M70 79L81 95M28 87H72',B,6)+w('M42 13H58')],
  ['scooter','Kick scooter','Tretroller',7,
    r(16,75,11,B,7)+r(85,75,11,B,7)+v('M16 74H54L78 48L85 74M78 48L69 14H52',8)+l('M61 14H76',B,9)],
  ['sail','Sailboat','Segelboot',14,
    p('M9 59L48 4V59ZM52 18L88 59H52Z')+q('M2 64H98L81 83H18Z')+l('M21 91H78',V,5)+w('M33 52H41V38',3)],
  ['bus','City bus','Stadtbus',1,
    b(1,20,98,57,9)+m(4,i=>b(7+i*23,28,18,21,3,W))+m(2,i=>d(22+i*56,75,12)+d(22+i*56,75,5,W))+w('M9 58H90')],
  ['jet','Airplane','Flugzeug',8,
    p('M45 8Q50-3 55 8L59 37L96 55V65L58 55L55 79L68 90V96L50 91L32 96V90L45 79L42 55L4 65V55L41 37Z')+l('M20 70V84M80 70V84',B,5)+w('M50 21V36'),31],
  ['ship','Passenger ferry','Fähre',15,
    b(39,7,22,16,2,B)+b(18,20,64,36,5)+b(25,27,50,13,2,W)+q('M4 58L50 44L96 58L76 83H24Z')+w('M50 55V77')+l('M6 91Q17 84 28 91T50 91T72 91T94 91',V,5)],
  ['cabin','Cable car','Seilbahn',2,
    l('M2 30L98 4M50 17V40',B,6)+b(13,36,74,53,14)+b(20,44,60,25,5,W)+v('M41 44V70M59 44V70',4)+w('M30 78H70',3)],
  ['truck','Delivery truck','Lieferwagen',9,
    b(3,18,53,54)+q('M60 33H81L97 52V72H60Z')+u('M66 40H78L89 53H66Z')+m(2,i=>d(25+i*51,73,11,K)+d(25+i*51,73,4,W))+w('M13 44H44M31 33L44 44L31 55')],
  ['ticket','Travel ticket','Fahrkarte',16,
    p('M3 21H97V41A10 10 0 0 0 97 61V79H3V61A10 10 0 0 0 3 41Z')+w('M15 35H52M15 47H40M15 66H49M64 24V31M64 39V46M64 54V61M64 69V76')+b(73,30,12,39,2,B),-21],
  ['navigation','Directions','Wegweiser',3,
    l('M50 8V96',K,7)+p('M11 12H76L96 26L76 40H11Z')+q('M91 46H24L4 60L24 74H91Z')+w('M26 26H70M32 60H73')],
  ['arrival-beacon','Arrival lane marker','Markierung der Ankunftsspur',12,
    b(24,78,52,11,4,B)+p('M31 78L43 38H57L69 78Z')+d(50,30,18,V)+d(50,30,11,W)+d(50,30,6)+
      l('M22 18Q14 31 22 43M13 10Q1 29 13 51M78 18Q86 31 78 43M87 10Q99 29 87 51',B)+w('M42 67L58 59',3)],
  ['container-crawler','Container crawler','Raupenfahrzeug für Container',6,
    center(79,59,1.1905,p('M39 42H85V62H39Z')+q('M40 45L46 37H83L85 45Z')+w('M50 48V57M60 48V57M70 48V57',1.7)+
      p('M90 49H110L121 60V69H89Z')+u('M96 53H107L114 60H96Z')+q('M44 64H114L120 74L113 81H45L37 73Z')+d(56,73,3.5,W)+
      d(78,73,3.5,W)+d(101,73,3.5,W)),-9],
  ['dock-pontoon','Docking pontoon','Anlegeponton',9,
    p('M6 38H95L77 62H25Z')+q('M27 18H69L79 35H20Z')+m(3,i=>d(39+10*i,27,3,W))+l('M4 73H95M22 59V87M82 59V87',B,6)+
      w('M29 48H57',3)+v('M35 84Q48 78 63 84',3)],
  ['low-gravity-bike','Low-gravity cargo bike','Lastenrad für geringe Schwerkraft',0,
    center(75.25,60.25,1.0984,r(54,68,13,V,4.59)+r(108,65,13,V,4.59)+
      l('M54 68L69 48L87 63L54 68M87 63L101 43L108 65M99 43L111 39M65 47H76',B,3.65)+p('M80 49L93 42L99 48L91 58Z')+
      w('M86 49L94 46',1.89)+l('M40 58L28 62M39 66L31 69',B,2.43)),-13,1.04],
  ['lunar-tram','Lunar tramway','Straßenbahn auf dem Mond',13,
    center(78,49.75,1.2911,l('M40 19L116 39',B,3)+v('M73 40L68 27M73 40L84 31',3)+d(68,27,5,V)+d(84,31,5,V)+
      v('M73 37L74 47',2.4)+p('M52 48L66 42L100 52L111 64L105 79L71 82L48 70Z')+
      q('M50 51L70 60L103 54L111 64L105 79L71 82L48 70Z')+u('M55 54L69 61L68 69L54 64ZM76 60L98 56L104 63L77 69Z')+
      w('M77 75L100 70',1.92))],
  ['orbital-ferry','Orbital ferry','Orbitalfähre',7,
    p('M13 34H68Q89 37 100 59L77 72H11Z')+q('M17 59H99L77 72H11ZM4 37H11V53H1Z')+m(4,i=>d(29+13*i,47,4,W))+
      u('M74 43L83 46L89 54H74Z')+l('M8 78H44M20 86H36',B,3),-17],
  ['rover-tracks','Creeping rover tracks','Spuren eines Raupenrovers',16,
    center(76,56.5,1.0833,p('M52 59L63 42L90 35L114 39L124 49L121 62L110 74L75 80L56 72Z')+
      q('M52 59L74 58L114 45L124 49L121 62L110 74L75 80L56 72Z')+u('M66 47L91 40L110 43L107 48L78 55L63 54Z')+
      p('M72 46L91 42L104 44L103 47L80 52L69 51Z')+p('M57 66L74 63L117 53L122 62L110 74L75 80L59 73Z')+d(70,71,3.8,W)+
      d(87,69,3.8,W)+d(105,64,3.5,W)+d(70,71,1.7)+d(87,69,1.7)+d(105,64,1.7)+v('M93 36L96 26L102 24',1.8)+
      l('M29 82L42 78L59 68M40 89L56 85L70 74',B,2.3)+
      v('M36 78L39 82M44 74L47 78M51 70L55 74M47 85L50 88M54 82L57 86',1.86))],
  ['skip-glider','Glider over the crater lip','Gleiter über dem Kraterrand',16,
    center(77.5,52.25,1.0101,p('M33 52L62 47L93 27L107 31L100 42L127 44L114 54L85 62L62 61Z')+
      q('M33 52L63 52L100 42L127 44L114 54L85 62L62 61Z')+u('M82 45L97 36L102 36L98 41Z')+
      w('M68 57L93 51M100 48L117 46',1.73)+l('M41 57L29 62M56 61L43 67',B,1.8)+l('M49 74Q85 81 121 61',B,3)),-17,1.06],
  ['switchyard','Switching yard','Rangierbahnhof',15,
    v('M23 7V96M48 7V96M48 41L99 72M48 69L88 94',5)+l('M15 68H55M15 81H55M72 65L63 84M87 73L76 93',B,3)+
      b(10,6,51,51,10,B)+b(16,13,39,22,4,W)+d(22,46,4,W)+d(49,46,4,W),-14],
  ['transfer-map','Orbital transfer map','Karte der Transferbahnen',1,
    d(25,70,22,V)+d(81,28,14)+v('M10 60C26 9 77 5 88 16Q105 30 88 54',5)+w('M9 65Q15 54 28 54',3)+d(83,24,4,W)+
      q('M44 38L70 48L47 63L50 51Z')]
]]
