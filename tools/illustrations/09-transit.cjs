'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,r,b,m,center,g,t}=require('./primitives.cjs')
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
    m(2,i=>t(i?89:12,70,d(0,0,20,V)+d(0,0,12.5,W)+d(0,0,4)))+
    l('M12 70L31 41L45 68H12M45 68L27 29M44 67L52 46L84 46L89 70',B,5)+
    v('M20 28H33M51 48L46 21H55',6)+
    d(45,68,8,V)+d(45,68,3,W)+
    p('M49 31H99L92 48H55Z')+
    b(58,8,31,25,3,B)+w('M68 8V23L73.5 20L79 23V8M52 32H99',3)+
    v('M5 98H29M39 98H47M65 98H92',3.3)+d(2,34,4)+d(9,24,2.4,V),-9,.93],
  ['lunar-tram','Lunar tramway','Straßenbahn auf dem Mond',13,
    q('M77 1A15 15 0 1 0 101 18A18 18 0 0 1 77 1Z')+
    l('M24 8H49M36 8L49 17L36 26L23 17Z',V,4)+
    l('M3 99L33 71M45 99L57 76M12 92H48',B,5)+
    p('M7 39Q7 27 18 27H49L85 37Q92 39 92 48V68Q92 74 85 75L51 84H16Q7 84 7 75Z')+
    q('M54 29L85 37Q92 39 92 48V68Q92 74 85 75L54 83Z')+
    b(14,39,33,23,4,W)+w('M25 33H37',3)+
    u('M60 42L70 44V61L60 62ZM76 45L86 47V59L76 60Z')+
    d(19,72,4,W)+d(43,72,4,W)+w('M54 30V81',3),0,.97],
  ['orbital-ferry','Orbital ferry','Orbitalfähre',7,
    t(4,-3,q('M25 35L14 10H33L60 35ZM31 65L21 90H43L70 65Z')+
    b(8,21,24,13,5)+b(12,68,24,13,5)+
    p('M9 31H65Q87 31 104 54Q107 60 97 63L65 69H10Z')+
    b(-2,36,13,26,4,B)+
    u('M69 38Q82 39 93 52H70Z')+m(4,i=>d(20+i*11.4,48,3.8,W))+
    w('M20 59H54L61 64M63 40V52',3)+
    q('M52 104Q88 96 103 73Q101 100 52 104Z')+
    l('M0 26H4M0 74H7',B,4)),-21,.925],
  ['rover-tracks','Creeping rover tracks','Spuren eines Raupenrovers',16,
    t(-5,0,m(2,i=>m(4,j=>{
      const x=(i?75:27)-j*(i?5:7)
      const y=61+j*10
      const width=16+j*2
      return p('M'+x+' '+y+'l'+width+' 4 -5 6 -'+width+' -4Z')
    }))+
    b(23,29,25,33,7,W)+b(70,29,25,33,7,W)+
    b(26,31,19,28,5,B)+b(73,31,19,28,5,B)+
    l('M58 25V6H74',V,4)+b(63,-1,22,13,4)+d(77,5.5,3,W)+
    p('M27 29L38 17H80L91 29L81 49H37Z')+
    w('M35 30H83M46 38H60',3.7)+d(73,39,3,W)+
    m(2,i=>t(30+47*i,49,w('M0 0H10M0 5H10',2.4)))),0,.988],
  ['skip-glider','Glider over the crater lip','Gleiter über dem Kraterrand',16,
    p('M-3 93L11 73L23 68L38 79L57 81L83 67L96 71L105 88L72 98L24 96Z')+
    q('M9 85L21 75L39 84L58 86L84 73L92 78L68 93L35 91Z')+
    w('M21 74L39 83L58 85L84 73',3.3)+
    t(0,-6,g(-14,q('M43 32L10 2L27 3L65 32ZM58 38L34 64L15 63L41 40Z')+
      p('M-2 17H8L20 30H52L68 22H82L105 32Q102 40 77 41H26L9 37Z')+
      u('M64 30L71 25H81L91 30Z')+w('M19 35H43',3),50,34)),0,.945],
  ['switchyard','Switching yard','Rangierbahnhof',3,
    v('M1 90H47M6 76H48M9.5 51.5H38.5M49 46L63 64M59 36L73 54',4.2)+
    l('M4 97L15 42M44 97L33 42M6 87C10 67 37 69 69 34M42 87C39 72 57 61 77 45',B,5)+
    b(2,4,44,40,7)+
    b(8,10,32,14,2,W)+d(12,33,3.8,W)+d(36,33,3.8,W)+
    v('M92 22V83M81 86H103',6)+b(85,69,14,18,3)+
    b(81,4,22,32,9,B)+d(92,13,4.6,W)+d(92,26,3.5,W),0,.945],
  ['transfer-map','Orbital transfer map','Karte der Transferbahnen',1,
    d(25,70,22,V)+d(81,28,14)+v('M10 60C26 9 77 5 88 16Q105 30 88 54',5)+w('M9 65Q15 54 28 54',3)+d(83,24,4,W)+
      q('M44 38L70 48L47 63L50 51Z')]
]]
