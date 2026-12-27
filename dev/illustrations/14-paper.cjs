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
    b(8,4,70,92,6)+b(14,10,58,80,2,W)+
    v('M22 20H44M22 30H62M22 44H60M22 56H53M22 80H42',3.3)+
    l('M54 19L58 23L67 14M19 48L42 39M25 67L32 60L38 67M43 71H56',B,3.8)+
    t(-5,-5,g(35,b(69,16,24,57,4,W)+b(73,19,16,47,3,B)+
      q('M73 64L81 82L89 64Z')+w('M73 28H89M74 66H88',3),81,48)),-6,.968],
  ['return-envelope','Signal postcard','Postkarte mit Funksignal',3,
    b(5,20,90,61,6)+b(11,26,78,49,2,W)+b(70,29,15,16,1,B)+v('M49 32V70M56 54H82M56 64H73',3)+
      p('M13 66L26 47L36 56L42 52V70H13Z')+d(32,39,7),-16],
  ['runbook-tabs','Mission runbook tabs','Register im Missionshandbuch',6,
    m(3,i=>b(72,12+i*25,22,20,4,i===1?V:B))+
    b(9,3,69,94,8)+b(18,76,61,17,5,V)+b(16,81,62,10,4,W)+
    b(70,79,8,13,2)+w('M22 9V72',3.5)+
    g(26,u('M49 13Q63 23 59 50L49 55L39 50Q35 23 49 13Z')+
      u('M39 36L29 52L40 49ZM58 36L69 52L58 49Z')+
      d(49,31,5.5)+u('M43 57L49 68L55 57Z'),49,40)+
    m(3,i=>t(82,22+i*25,w('M0 0H6',2.8))),-8,.885],
  ['specimen-label','Specimen label sheet','Bogen mit Probenetiketten',17,
    b(8,10,56,78,6)+u('M14 22H44L56 32L44 42H14Z')+d(44,32,3,V)+t(0,28,u('M14 22H44L56 32L44 42H14Z')+d(44,32,3,V))+
      g(-22,q('M55 70H83L96 80L83 91H55Z')+d(84,80,3,W),75,80),-16],
  ['stencil-sheet','Stencil test sheet','Testbogen für Schablonen',0,
    b(15,6,70,88,6)+u('M50 18L58 35L78 37L63 51L68 70L50 61L32 70L37 51L22 37L42 35Z')+b(24,78,52,8,4,B)+
      m(3,i=>d(38+12*i,82,2,W)),18],
  ['thermal-ticker','Thermal telemetry printout','Thermoausdruck von Telemetriedaten',10,
    t(0,4,p('M5 26L18 6H82L95 26V56Q95 62 89 62H11Q5 62 5 56Z')+
    q('M5 27H95V56Q95 62 89 62H11Q5 62 5 56Z')+
    w('M27 17H73M16 43H84',4.5)+d(84,34,2.7,W)+
    p('M20 46H80V81L70 96L60 90L50 96L40 90L30 96L20 90Z')+
    u('M25 46H75V81L69 89L60 84L50 90L40 84L31 90L25 86Z')+
    l('M31 65H38L44 53L51 75L59 59L63 65H69',B,3.7)+
    v('M31 78H38M61 78H68M32 50H37',2.8)),-9,.957],
  ['wayfinding-map','Wayfinding map with folds','Gefalteter Orientierungsplan',19,
    center(81,63,1.125,p('M37 61L64 46L90 51L115 39L125 66L100 81L73 77L47 87Z')+
      q('M37 61L64 46L73 77L47 87ZM90 51L115 39L125 66L100 81Z')+w('M53 72L67 62L80 66L100 58L109 51',1.6)+d(53,72,3,W)+
      d(109,51,3,W)+v('M73 76L64 49M100 78L90 54',1.79)+
      q('M111 66.4Q111.468 68.532 113.6 69Q111.468 69.468 111 71.6Q110.532 69.468 108.4 69Q110.532 68.532 111 66.4Z')),-16,1.08]
]]
