'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    q('M2 91V43L24 23L46 43V91ZM54 91V43L76 23L98 43V91Z')+w('M12 52H23M77 52H88M12 64H23M77 64H88')+p('M26 91V34L50 8L74 34V91Z')+b(42,64,16,27,3,W)+d(50,37,7,W)]
]]
