'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    b(16,3,68,94,9)+d(50,28,15,W)+d(50,28,10)+d(50,68,22,W)+d(50,68,16)+d(50,68,6,W)]
]]
