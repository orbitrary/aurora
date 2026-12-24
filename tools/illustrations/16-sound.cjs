'use strict'
const {V,B,W,p,q,l,w,v,d,o,b,g,m,t,center}=require('./primitives.cjs')
module.exports=['Music and audio','Musik und Audio',[
  ['brass','Trumpet','Trompete',10,
    v('M5 44H75M29 44Q14 71 42 71H60Q76 71 65 44',8)+q('M58 44Q77 39 92 14V74Q77 49 58 44Z')+m(3,i=>t(i*11,0,l('M32 28V54M29 28H35',B,5)))+b(1,36,7,18),-17],
  ['harp','Harp','Harfe',17,
    p('M10 15Q37 33 63 13Q75 6 91 6V89H76V23Q40 47 10 27Z')+l('M16 24Q8 75 82 88',B,12)+m(4,i=>t(i*11,0,v('M30 31V'+(58+i*6),3))),-9],
  ['keys','Keyboard','Klaviatur',4,
    b(1,17,98,67)+m(7,i=>b(4+i*13.4,22,11,57,1,W))+[0,1,3,4,5].map(i=>b(12+i*13.4,21,8,35,1,B)).join(''),-14],
  ['drum','Snare drum','Kleine Trommel',11,
    b(8,41,84,47,5)+w('M11 78L23 53L37 78L51 53L65 78L79 53L90 78',3)+o(50,42,42,11,B)+l('M12 6L53 38M92 3L60 23',B,5)+d(53,38,5,W)+d(60,23,5,V)],
  ['mixer','Audio mixer','Mischpult',18,
    b(8,8,84,84,8)+m(4,i=>t(i*18,0,w('M23 19V67',4)+b(15,[28,44,21,53][i],16,11,2,B)+d(23,78,4,W)))],
  ['phones','Headphones','Kopfhörer',5,
    v('M11 68V47A39 39 0 0 1 89 47V68',9)+m(2,i=>t(i*59,0,b(7,50,27,40,12,B)+b(i?5:28,46,9,48,4))),8],
  ['volume','Volume control','Lautstärkeregler',12,
    m(13,i=>g(-135+i*22.5,l('M50 4V10',i<9?V:B,4)))+d(50,50,33,V)+d(50,50,25)+w('M52 47L67 31',5)+d(50,50,5,W)],
  ['wave','Sound wave','Schallwelle',19,
    m(12,i=>t(8*i,0,g(0,b(3,[43,34,19,36,8,22,41,27,12,24,39,45][i],6,[14,32,62,28,84,56,18,46,76,52,22,10][i],3,i%3?V:B))))],
  ['note','Eighth notes','Achtelnoten',6,
    p('M25 25L83 8V72H74V34L34 46V84H25Z')+o(21,82,13,11,B)+o(70,71,13,11,B)+w('M34 31L74 20',3)],
  ['speaker','Loudspeaker','Lautsprecher',13,
    b(16,3,68,94,9)+d(50,28,15,W)+d(50,28,10)+d(50,68,22,W)+d(50,68,16)+d(50,68,6,W)],
  ['bowed-glass','Bowed glass resonator','Glasresonator mit Streichbogen',9,
    p('M18 29H74Q72 71 46 71Q18 71 18 29Z')+o(46,27,28,8)+o(46,27,20,4,W)+v('M46 69V88M27 89H65',6)+
      q('M2 32L87 3L97 7L4 39Z')+w('M28 42Q28 52 38 59',3)+l('M77 26Q83 29 82 37M85 21Q94 26 91 40',B,3)],
  ['cable-coil','Balanced cable coil','Aufgerolltes symmetrisches Kabel',3,
    v('M18 76C86 98 102 35 65 19C31 5 1 36 22 63C42 88 95 52 67 31C37 10 5 54 38 63C54 68 70 52 61 43',5)+
      l('M62 43L80 35L89 40M21 77L10 67',B,5)+b(81,31,17,16,4,B)+b(2,54,15,19,4,B)+w('M88 36V41M7 60H13',3),-13],
  ['contact-pickup','Seismic contact pickup','Seismischer Kontaktaufnehmer',14,
    center(78.75,54.5,1.0695,p('M32 68L48 53L67 49L85 55L98 52L123 61L113 76L84 85L55 82Z')+
      q('M32 68L50 64L70 68L91 63L123 61L113 76L84 85L55 82Z')+w('M42 69L54 68L69 73L86 70M88 77L109 70',1.98)+
      p('M62 59Q61 48 73 44Q94 39 102 49L102 57Q93 69 75 69Z')+
      q('M62 56Q65 47 76 45Q92 42 100 48Q94 57 77 61Q65 62 62 56Z')+o(79,53,6.4,4.1,W)+o(79,53,3.5,2.1)+
      v('M81 51Q88 34 100 28Q110 23 119 27Q129 33 120 40',2.5)+w('M73 65L88 62L97 58',1.79)),0,1.08],
  ['hydrophone','Hydrophone beneath the ice','Hydrofon unter dem Eis',16,
    p('M2 15L31 9L63 19L92 12L97 27L62 32L34 26L5 33Z')+l('M45 6Q64 18 54 33L50 51',B)+b(37,47,26,38,10)+
      w('M44 58H56M44 67H56',3)+l('M28 53Q18 64 28 76M19 46Q3 64 19 83M72 53Q82 64 72 76M81 46Q97 64 81 83',B)],
  ['listening-cup','Listening horn at the bulkhead','Hörtrichter am Schott',5,
    b(7,22,10,57,4,B)+p('M15 38Q53 39 69 12V89Q45 57 15 62Z')+o(69,50,21,39)+o(70,50,14,30,W)+o(66,50,9,20,B)+
      w('M26 46Q39 47 48 40',3),-22],
  ['reel-archive','Reel from the mission archive','Tonbandspule aus dem Missionsarchiv',0,
    v('M43 81C71 81 60 97 93 86',5)+d(46,44,40,V)+d(46,44,30,W)+d(46,44,25)+d(46,27,6,W)+
      m(4,i=>g(72+72*i,d(46,27,6,W),46,44))+d(46,44,7,V)+d(46,44,3,W)],
  ['room-mic','Microphone in a dome','Mikrofon in einer Kuppel',8,
    center(81,54.25,1.6667,b(72,34,19,29,8)+w('M77 42H86M77 47H86M77 52H86',1.6)+
      l('M66 52V57Q66 69 81 69Q96 69 96 56V52M81 69V79M67 79H96',B,2.5)+v('M61 49A20 20 0 0 1 101 49',1.8)),0,1.09],
  ['signal-meter','Peak hold meter','Pegelanzeige mit Spitzenwertspeicher',9,
    b(3,14,94,72,8)+b(9,20,82,47,5,W)+b(15,51,9,9,2)+b(27,39,9,21,2)+b(39,34,9,26,2)+b(51,42,9,18,2)+b(63,27,9,33,2,B)+
      b(75,36,9,24,2,B)+m(3,i=>d(64+10*i,76,2.4,W))+w('M16 76H31',3),-12],
  ['sound-diffuser','Acoustic diffuser wall','Akustische Diffusorwand',17,
    p('M3 19H97V81H3Z')+b(7,24,11,52,1,W)+b(7,24,11,22,1,B)+t(15,0,b(7,24,11,52,1,W)+b(7,24,11,40,1,B))+
      t(30,0,b(7,24,11,52,1,W)+b(7,24,11,11,1,B))+t(45,0,b(7,24,11,52,1,W)+b(7,24,11,31,1,B))+t(60,0,b(7,24,11,52,1,W)+
      b(7,24,11,18,1,B))+t(75,0,b(7,24,11,52,1,W)+b(7,24,11,38,1,B))+
      l('M14 11Q29 4 44 11T74 9M24 89Q39 82 54 89T84 87',B,3),-12],
  ['waveguide','Acoustic waveguide horn','Akustischer Trichterwellenleiter',1,
    center(96,48,1.1042,p('M48 55L69 49L111 30L123 44L119 66L70 67L50 67Z')+q('M48 55L70 55L111 39L119 66L70 67L50 67Z')+
      o(113,48,13,20)+o(113,48,8,14,W)+v('M112 39L116 45L112 54',1.79)+l('M130 40L140 35M132 49H143M130 58L139 63',B,1.7)+
      w('M54 60L68 59',1.7)),-28,1.08]
]]
