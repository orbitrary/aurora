'use strict'
const {V,B,K,W,p,q,u,l,w,v,d,r,b,g,s,m,t,center}=require('./primitives.cjs')
module.exports=['Writing and publishing','Schreiben und Publizieren',[
  ['draft','Draft pages','Entwurfsseiten',10,
    g(-11,b(12,9,65,81,4,B))+g(8,b(24,7,65,81,4)+w('M35 21H69M35 36H79M35 47H71M35 58H74M35 71H56'))],
  ['stamp','Rubber stamp','Stempel',17,
    p('M42 59C42 37 31 37 31 23A19 19 0 1 1 69 23C69 37 58 37 58 59Z')+b(13,54,74,20,7)+b(12,73,76,9,2,B)+l('M14 92H86',B,5),17],
  ['type','Typography','Typografie',4,
    p('M1 80L25 10H39L64 80H50L45 64H20L15 80Z')+u('M24 52H41L32 26Z')+q('M58 42Q62 33 77 33Q96 33 96 50V80H86V76Q81 81 73 81C52 81 53 53 74 53H85Q84 39 66 48Z')+u('M84 61H75C67 61 67 72 75 72Q84 72 84 61')+l('M5 89H96',K,3)],
  ['bookmark','Reading list','Leseliste',11,
    b(11,7,77,87,9)+b(21,73,69,14,7,W)+w('M23 17V63M35 25H48M35 37H49',3)+q('M56 2H78V55L67 45L56 55Z')],
  ['shelf','Library shelf','Bibliothek',18,
    m(3,i=>t(i*18,0,b(5,[18,6,24][i],15,[63,75,57][i],2,i===1?B:V)+w('M8 67H17M8 73H17',2)))+g(-17,b(62,11,17,70,2,B)+w('M65 19H76M65 26H76',2),70,38)+b(1,85,98,8)],
  ['archive','File archive','Aktenarchiv',5,
    b(10,9,80,82)+m(2,i=>t(0,i*38,b(16,16,68,31,3,W)+b(31,20,38,12,2,B)+v('M41 39H59')))],
  ['book','Open book','Offenes Buch',12,
    p('M2 16Q27 10 48 24V89Q27 74 2 80Z')+q('M98 16Q73 10 52 24V89Q73 74 98 80Z')+m(4,i=>t(0,i*12,w('M12 30Q29 28 40 35M88 30Q71 28 60 35',3)))],
  ['certificate','Certificate','Urkunde',19,
    b(4,10,92,65,5)+b(11,17,78,51,3,W)+v('M29 29H71M19 41H78M19 51H52M19 59H37',3)+q('M64 65L56 95L70 87L83 95L77 65Z')+d(70,62,18)+s(70,62,12,W),-9],
  ['discussion','Conversation','Gespräch',6,
    q('M28 34H97V80H86V96L65 80H28Z')+p('M2 6H78V59H35L16 76V59H2Z')+m(3,i=>d(21+i*18,33,5,W))],
  ['letter','Correspondence','Briefwechsel',13,
    q('M3 42L50 5L97 42V89H3Z')+b(19,15,62,63,3,W)+v('M32 29H63M32 41H69M32 53H46')+p('M3 42L50 71L97 42V92H3Z')+w('M8 87L34 65M92 87L66 65',3)],
  ['field-foldout','Lunar field guide foldout','Ausklappkarte eines Mondführers',12,
    p('M4 22L36 12L66 23L95 14V78L66 86L36 76L4 88Z')+u('M10 29L36 19L65 30L89 23V66L65 73L34 62L10 75Z')+
      q('M10 61L32 34L55 59L72 45L89 62V69L66 77L36 67L10 79Z')+d(54,39,7,V)+w('M36 17V73M66 28V82',3),-8],
  ['index-wheel','Rotating reference index','Drehbares Nachschlageregister',4,
    b(56,24,40,47,4,B)+w('M74 34H88M74 44H86M74 54H88',3)+d(41,49,39,W)+r(41,49,35,V,8)+q('M42 22A27 27 0 0 1 69 49H42Z')+
      d(41,49,9,V)+d(41,49,4,W)+v('M41 73V78')+g(90,v('M41 73V78'),41,49)+g(180,v('M41 73V78'),41,49),-20],
  ['press-board','Mission press board','Klemmbrett der Missionspressestelle',8,
    b(14,11,72,83,7)+b(21,19,57,67,3,W)+p('M33 8H67V31H33Z')+d(50,11,9,V)+d(50,10,4,W)+b(28,18,44,10,3,B)+
      l('M31 43H68M31 55H55M31 68H51',B)+t(74,74,d(0,0,15)+w('M-8 0L-2 6L9-6')),-11],
  ['proof-galley','Proof galley with corrections','Korrekturfahne mit Anmerkungen',1,
    center(82,57,1.2,p('M47 38L90 28L111 48L104 81L58 86L42 65Z')+u('M53 42L89 34L104 49L98 75L60 80L49 64Z')+
      v('M57 49L85 44M56 55L92 49M57 61L91 56M59 67L89 62',1.65)+l('M75 50L79 54L86 45M72 68L89 65',B,2.2)+
      q('M95 62L117 40L122 46L100 67L94 68Z')),0,1.07],
  ['return-envelope','Signal postcard','Postkarte mit Funksignal',3,
    b(5,20,90,61,6)+b(11,26,78,49,2,W)+b(70,29,15,16,1,B)+v('M49 32V70M56 54H82M56 64H73',3)+
      p('M13 66L26 47L36 56L42 52V70H13Z')+d(32,39,7),-16],
  ['runbook-tabs','Mission runbook tabs','Register im Missionshandbuch',6,
    center(87.5,54.5,1.2055,p('M53 26L84 23L108 34L112 78L81 86L51 74Z')+q('M53 26L81 38L108 34L112 78L81 86L51 74Z')+
      u('M57 33L77 42L77 79L56 70ZM86 43L103 39L107 75L85 81Z')+
      v('M60 47L73 52M60 54L71 58M89 51L100 48M89 57L101 54M89 63L101 60M90 69L98 67',1.6)+
      p('M106 43L120 38L121 45L108 51ZM107 56L121 51L122 58L109 64ZM109 69L123 65L124 72L110 77Z'))],
  ['specimen-label','Specimen label sheet','Bogen mit Probenetiketten',17,
    b(8,10,56,78,6)+u('M14 22H44L56 32L44 42H14Z')+d(44,32,3,V)+t(0,28,u('M14 22H44L56 32L44 42H14Z')+d(44,32,3,V))+
      g(-22,q('M55 70H83L96 80L83 91H55Z')+d(84,80,3,W),75,80),-16],
  ['stencil-sheet','Stencil test sheet','Testbogen für Schablonen',0,
    b(15,6,70,88,6)+u('M50 18L58 35L78 37L63 51L68 70L50 61L32 70L37 51L22 37L42 35Z')+b(24,78,52,8,4,B)+
      m(3,i=>d(38+12*i,82,2,W)),18],
  ['thermal-ticker','Thermal telemetry printout','Thermoausdruck von Telemetriedaten',10,
    center(80,56,1.2763,p('M43 43L55 30L101 25L118 34L116 52L105 61L53 70L42 61Z')+
      q('M43 43L55 47L118 34L116 52L105 61L53 70L42 61Z')+u('M50 42L59 35L101 30L111 35L54 44Z')+
      p('M57 50L103 41L109 45L105 50L58 60Z')+u('M60 52L99 44L92 58Q88 67 95 72L103 77L67 87L53 78Q51 72 56 65Z')+
      l('M60 65L69 59L75 63L82 54L88 55M57 71L85 64M58 76L89 69M64 80L91 74',B,1.98)+w('M107 55L112 50M47 54L53 56',1.92)+
      d(106,54,1.6,W))],
  ['wayfinding-map','Wayfinding map with folds','Gefalteter Orientierungsplan',19,
    center(81,63,1.125,p('M37 61L64 46L90 51L115 39L125 66L100 81L73 77L47 87Z')+
      q('M37 61L64 46L73 77L47 87ZM90 51L115 39L125 66L100 81Z')+w('M53 72L67 62L80 66L100 58L109 51',1.6)+d(53,72,3,W)+
      d(109,51,3,W)+v('M73 76L64 49M100 78L90 54',1.79)+
      q('M111 66.4Q111.468 68.532 113.6 69Q111.468 69.468 111 71.6Q110.532 69.468 108.4 69Q110.532 68.532 111 66.4Z')),-16,1.08]
]]
