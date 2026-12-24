'use strict'
const {V,B,W,p,q,u,l,w,v,d,o,b,g,s,m,t,center}=require('./primitives.cjs')
module.exports=['Architecture','Architektur',[
  ['towers','Twin towers','Zwillingstürme',0,
    b(8,28,37,64,2,B)+p('M49 92V18L87 5V92Z')+m(4,i=>w('M18 '+(38+i*14)+'h16M60 '+(26+i*16)+'h16'))+b(3,90,94,6,2)],
  ['brick','Brickwork','Mauerwerk',7,
    m(4,i=>m(3,j=>b(1+8*(i%2)+30*j,12+20*i,26,16,2,i===j?B:V)))],
  ['mill','Factory','Fabrik',14,
    q('M9 82L14 17H27L31 82Z')+p('M6 90V57L35 38V57L64 38V57L93 38V90Z')+m(6,i=>b(12+i*14,69,8,12,1,W))+l('M20 10Q31 2 40 8T61 8',B,4)],
  ['pavilion','Garden pavilion','Gartenpavillon',1,
    l('M19 48V83M36 48V83M64 48V83M81 48V83',B,6)+p('M50 9Q29 36 4 36L12 50H88L96 36Q71 36 50 9Z')+b(9,81,82,9)+d(50,7,5)],
  ['museum','Museum','Museum',8,
    p('M3 32L50 6L97 32ZM12 78H88L98 92H2Z')+m(4,i=>b(13+i*21,37,11,37,2,B))+d(50,21,5,W)],
  ['skyline','City lights','Lichter der Stadt',15,
    m(5,i=>t(18*i,0,b(4,[47,25,38,17,48][i],16,[43,65,52,73,42][i],2,i%2?B:V)+m([2,4,3,5,2][i],j=>b(9,77-11*j,6,5,1,W))))+d(43,15,12,V)+l('M66 4V24',B,4)],
  ['stair','Steps','Treppenstufen',2,
    p('M7 91V73H24V56H41V39H58V22H75V6H93V91Z')+q('M6 48L31 23H19V12H51V44H40V31L13 56Z')+w('M53 76H78V51')],
  ['observatory','Observatory','Sternwarte',9,
    g(40,b(43,0,14,48,3,B))+p('M10 58A40 40 0 0 1 90 58ZM10 64H90V91H10Z')+w('M36 56Q36 23 53 21M56 56Q56 27 66 26',6)+b(41,70,18,22,6,B)],
  ['arch','Stone arch','Steinbogen',16,
    p('M8 91V52A42 42 0 0 1 92 52V91H68V52A18 18 0 0 0 32 52V91Z')+w('M8 53H31M69 53H92M18 24L33 39M82 24L67 39M50 10V30M9 72H32M68 72H91')+b(3,86,33,8,2,B)+b(64,86,33,8,2,B)],
  ['houses','Neighborhood','Nachbarschaft',3,
    q('M2 91V43L24 23L46 43V91ZM54 91V43L76 23L98 43V91Z')+w('M12 52H23M77 52H88M12 64H23M77 64H88')+p('M26 91V34L50 8L74 34V91Z')+b(42,64,16,27,3,W)+d(50,37,7,W)],
  ['antenna-terrace','Antenna terrace','Antennenterrasse',13,
    center(83.75,48,1.1061,p('M41 68L64 57H88L107 66L119 66V77H99L89 85H50L39 81Z')+
      q('M43 68L65 61L89 61L105 69L95 76H47Z')+p('M64 65V47L69 40L80 41L84 47L91 56V70H69Z')+
      q('M70 46Q81 41 86 47L91 56L87 64H71Z')+p('M66 30Q87 44 109 33Q104 56 85 57Q68 55 66 30Z')+
      q('M66 30Q86 39 109 33Q103 45 89 46Q75 43 66 30Z')+w('M75 36Q88 41 101 37',1.73)+v('M91 36L101 26',1.9)+d(101,26,3.3)+
      w('M52 72H61M74 66H84M82 79H96',1.92)+l('M110 75H128',B,1.79)+l('M100 18Q109 18 109 27M100 12Q115 12 115 27',B,2.4)),0,1.06],
  ['canal-lock','Canal lock','Kanalschleuse',12,
    g(-20,p('M9 10H24V90H9ZM76 10H91V90H76Z')+q('M27 5H73V95H27Z')+w('M24 19L50 31L76 19',9)+v('M21 19L50 31L79 19',5)+
      d(22,19,5,V)+d(78,19,5,V)+t(0,45,w('M24 19L50 31L76 19',9)+v('M21 19L50 31L79 19',5)+d(22,19,5,V)+d(78,19,5,V))+
      w('M40 43H60M46 52H66',3),19,50),0,0.92],
  ['dome-terraces','Habitat terraces','Terrassen eines Habitats',8,
    center(80.5,56.5,1.0225,p('M36 70L82 59L125 69V77L82 88L36 78Z')+q('M45 60L82 50L117 61V70L82 78L45 70Z')+
      p('M59 56V47A22 22 0 0 1 103 47V55Q80 65 59 56Z')+u('M64 52V47A17 17 0 0 1 98 47V52Q80 60 64 52Z')+
      l('M80 31Q71 38 70 52M80 31Q90 38 91 52M64 45H98',B,1.6)+w('M48 65L62 68M100 69L111 66',1.92)),0,1.1],
  ['eclipse-amphitheatre','Eclipse amphitheatre','Amphitheater bei einer Finsternis',2,
    t(48,22,q('M6-14A15 15 0 1 0 15 6A13 13 0 0 1 6-14Z'),1.2)+s(70,13,7,V)+p('M3 42Q50 73 97 42L88 73Q50 106 12 73Z')+
      w('M10 55Q50 83 90 55M11 68Q50 96 89 68',3)+o(50,49,26,6,B)],
  ['ferry-quay','Quay beneath a crater wall','Kai unter einem Kraterwall',16,
    p('M3 40L14 17L31 5L43 17L59 11L95 34L75 31L60 23L28 34Z')+q('M24 53V36H41V27H52V36H70L80 53Z')+
      m(3,i=>d(36+11*i,45,3,W))+p('M6 57H96L79 77H24Z')+w('M19 63H36M72 64H81',3)+
      l('M9 85Q19 81 29 85T49 85T69 85T89 85',B)],
  ['gravity-courtyard','Rotating courtyard','Rotierender Innenhof',5,
    o(50,73,47,19)+o(50,71,38,13,W)+o(50,72,17,5,B)+p('M27 21L50 8L73 21V45L50 57L27 45Z')+q('M50 33L73 21V45L50 57Z')+
      w('M29 22L50 33L71 22M50 34V54',3)+q('M4 54L19 52L15 66Z')],
  ['hangar-atrium','Sunken hangar atrium','Tiefer gelegener Hangarvorhof',11,
    p('M1 69L22 20L40 11H77L98 69L91 79H8Z')+q('M22 20L40 11H77L59 20ZM75 71L59 20L77 11L98 69L91 79Z')+
      u('M11 69L30 28H55L70 69Z')+p('M23 63L35 35H50L60 63Z')+q('M39 59H56L85 90H52Z')+w('M49 66L61 80',3)],
  ['ice-sanctuary','Ice sanctuary','Heiligtum aus Eis',17,
    t(86,16,q('M6-14A15 15 0 1 0 15 6A13 13 0 0 1 6-14Z'),0.7333333)+
      center(81.5,52.5,1.2208,p('M43 74L51 52L70 44L79 21L94 28L102 46L117 54L120 74L87 84Z')+
      q('M43 74L69 58L96 61L117 54L120 74L87 84Z')+u('M75 75V64L85 55L94 61V79Z')+p('M79 77V66L85 61L90 65V79Z')+
      w('M73 46L80 29L90 32L96 48M52 56L63 51M102 63L112 59',1.92))],
  ['night-shutters','Night shutters','Fensterläden bei Nacht',4,
    b(21,8,58,84,6)+b(28,16,44,68,2,W)+t(50,43,q('M6-14A15 15 0 1 0 15 6A13 13 0 0 1 6-14Z'),1.1333333)+s(58,26,5,V)+
      p('M23 15L2 25V91L23 80ZM77 15L98 25V91L77 80Z')+w('M8 34L17 30M83 30L92 34',3)+
      t(0,12,w('M8 34L17 30M83 30L92 34',3))+t(0,24,w('M8 34L17 30M83 30L92 34',3))+t(0,36,w('M8 34L17 30M83 30L92 34',3))+
      b(25,70,50,5,1,B)],
  ['pressurized-street','Pressurised lane','Druckgeschützter Verbindungsgang',0,
    p('M2 37L15 21H32V77H2ZM68 21H86L98 37V77H68Z')+w('M10 39H22M78 39H90M12 72V55H21V72M79 72V55H88V72')+
      b(24,41,52,29,12,B)+w('M39 44Q31 54 39 67',3)+t(11,0,w('M39 44Q31 54 39 67',3))+t(22,0,w('M39 44Q31 54 39 67',3))+
      l('M8 85H92',B)]
]]
