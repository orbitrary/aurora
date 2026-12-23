'use strict'
const {V,B,K,W,P,p,q,u,l,w,v,d,o,r,b,g,s,m,t}=require('./primitives.cjs')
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
    l('M50 8V96',K,7)+p('M11 12H76L96 26L76 40H11Z')+q('M91 46H24L4 60L24 74H91Z')+w('M26 26H70M32 60H73')]
]]
