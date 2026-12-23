// Constellations, instruments and waveforms. The geometry of each diagram
// determines its surroundings. These asterisms are imaginary, not a sky map.
const ink=require('./glow-ink.cjs')
module.exports=art=>{
 const {deep,slate,violet,indigo,sky,mist,foam,sea,teal,orchid,rose,dark,wash,stage,glow,star,lights,ground,sail,glint,fir,glowline,
   p,b,w,n,g,e,f,t,l,sp,o,layer,rep,scene,wheel,orbit,moon,planet}=ink(art)
 const charts=[],field=[],waves=[]
 // Individual knots shine along one or several paths. Optional colour runs
 // separate the crossings where two strands meet.
 const knots=(...points)=>points.map(([x,y,r=5,c=w])=>glow(x,y,r,c)+(r>7?star(x,y,r*3.1,dark?w:indigo)+star(x,y,r*2.5,w):'')).join('')
 const stroke=(c,path)=>glowline(c,path,2.4)
 charts.push(scene('ship','Sailing the Milky Way','Auf der Milchstraße',
  'The bow of a ship made of stars ploughs a bright furrow through a violet nebula.',
  'Der Bug eines Schiffs aus Sternen zieht eine helle Furche durch einen violetten Nebel.',
  stage(
   ground(mist,'M0 398C402 357 539 414 700 254C863 75 1067 332 1200 39'),
   ground(sky,'M0 395Q328 424 633 331C792 277 805 167 877 142Q973 90 1033 162T1200 114'),
   f(indigo,'M464 397C797 329 762 110 922 116Q1092 144 1146 73Q1089 197 953 181C847 173 805 353 464 397Z'),
   ground(violet,'M0 437Q449 436 701 332C817 296 829 126 962 139C1099 155 1087 269 1200 179'),
   f(b,'M909 272L911 92L1058 236Q955 216 909 272Z')+f(p,'M763 263L888 131L891 252Q831 233 763 263Z'),
   stroke(w,'M754 280L1098 256L1021 319L837 333ZM910 269V79L1058 236L911 243M889 128L761 266L889 253Z'),
   layer(knots([754,280,8],[1098,256,7],[1021,319,5],[837,333],[910,269],[910,79,9,p],[1058,236],[889,128,4,w],[761,266,3]),'mast'),
   lights([695,194,5,b],[714,136,2,b],[1068,89,6,b],[1092,51,2,p],[1135,239,3]),
   ground(sea,'M0 402Q350 434 651 334T1026 304Q1130 300 1200 207'),
   f(foam,'M576 361Q713 298 894 314Q1072 337 1110 269Q1079 352 884 329Q671 306 576 361Z'),
   ground(slate,'M0 424C550 436 614 322 846 353S1093 355 1200 290'),
   ground(deep,'M0 410Q499 379 758 416T1200 367')
  ),'pulse','mast'))
 charts.push(scene('crown','Crown of the ridge','Krone des Grats',
  'Three rays rise from a pointed ridge and meet the stars that tip a crown.',
  'Drei Strahlen steigen über einem Grat bis zu den Sternen an den Zacken einer Krone.',
  stage(
    e(mist,941,236,190)+e(sky,941,236,158)+e(indigo,941,236,109),
    f(orchid,'M686 133L809 301L1075 266L1146 91L1031 184L918 47L823 206Z'),
    f(violet,'M714 175L820 308L1066 276L1120 129L1014 241L921 90L821 251Z'),
    f(foam,'M699 144L842 317L817 322Z M918 47L918 294L942 313Z M1146 91L1040 296L1011 312Z'),
    stroke(n,'M686 133L823 206L918 47L1031 184L1146 91L1075 266L809 301Z'),
    layer(knots([686,133,8,p],[823,206,5],[918,47,10,b],[1031,184,5],[1146,91,9,b],[1075,266],[809,301]),'jewels'),
    lights([778,76,3,p],[1114,223,6,b],[658,265,2,p]),
    ground(sea,'M0 412L524 352L740 328L870 242L999 310L1097 210L1200 306'),
    ground(slate,'M0 374L401 390L621 335L784 375L868 277L930 236L1041 350L1200 258'),
    f(foam,'M868 277L930 236L980 294L933 266L907 306L920 266Z'),
    ground(deep,'M0 436L414 399L780 418L931 279L1090 380L1200 355')
  ),'wink','jewels'))
 charts.push(scene('dove','Carried by light','Lichtflug',
  'A long ribbon of stardust curls away from the rising wing of a dove.',
  'Vom aufsteigenden Flügel einer Taube kringelt sich ein langes Band aus Sternenstaub.',
  stage(
   ground(mist,'M0 366C411 442 559 312 759 342C955 373 1007 76 1200 103'),
   f(sky,'M412 377C659 322 811 456 1002 223Q1097 88 1200 132V221Q1108 166 1009 264C811 480 681 345 412 377Z'),
   f(indigo,'M638 363Q781 396 841 270Q894 227 763 89C918 85 959 177 1025 140Q1087 102 1158 144Q1054 166 1021 221Q880 405 638 363Z'),
   f(p,'M664 349L823 251L701 158L862 200L765 74Q938 111 972 199L1067 128L1143 152L1082 167L970 278L889 289Z'),
   f(b,'M823 251L931 223L862 200L767 75L1025 215L970 278L885 289Z'),
   stroke(w,'M700 330L823 251L701 158L862 200L765 74L972 199L1067 128L1143 152L1082 167L970 278L889 289L700 330L829 291M862 200L970 278'),
   layer(knots([700,330,4,p],[823,251],[701,158,6,p],[862,200],[765,74,8,b],[972,199,7],[1067,128,7,b],[1143,152,4,p],[1082,167],[970,278],[889,289]),'feathers'),
   lights([960,95,5,p],[801,227,3,b],[1116,316,5,p],[671,228,2,p]),
   ground(sea,'M0 394Q455 387 633 402Q1025 443 1200 169'),
   ground(slate,'M0 423Q468 400 747 426Q1166 465 1200 243')
  ),'pulse','feathers'))
 charts.push(scene('key','The hidden stair','Die verborgene Treppe',
  'A glowing key marks the lock of a blue archway. Pale steps disappear inside.',
  'Ein leuchtender Schlüssel weist zum Schloss eines blauen Tors. Helle Stufen verschwinden dahinter.',
  stage(
   ground(mist,'M0 402L486 344L622 325Q809 175 981 55Q1071 0 1200 18'),
   f(indigo,'M815 422V196A192 192 0 0 1 1199 196V440H815Z'),
   f(violet,'M858 426V191A147 147 0 0 1 1152 191V440H858Z'),
   f(deep,'M901 425V194A104 104 0 0 1 1109 194V440H901Z'),
   f(w,'M988 251L1002 177H1014L1027 251Z')+e(w,1008,159,27),
   f(orchid,'M992 278H1046L1110 440H643Z'),
   f(foam,'M998 278H1046L1076 440H722Z'),
   l(slate,'M802 394H1067M862 359H1062M903 337H1057M930 318H1054M954 304H1051M970 293H1048',3),
   ground(slate,'M0 394L588 345L785 360L979 280L706 438L698 440L1121 440L1046 280L1200 361'),
   t(728,233,stroke(b,'M-63 7L-42 -47L16 -65L60 -22L42 34L-18 50ZM53 -1H294V44H261V19H232V41H204V0')+
    layer(knots([-63,7,5,p],[-42,-47,7,p],[16,-65,8,p],[60,-22,5,b],[42,34,6,p],[-18,50,5,p],[53,-1,6,p],[294,0,9,w],[294,44],[261,44],[232,41]),'lock'),-14),
   lights([653,128,4,b],[771,79,7,p],[1087,93,4],[1145,240,7]),
   ground(deep,'M0 406L561 386L730 421L613 440L1174 440L1200 411')
  ),'pulse','lock'))
 charts.push(scene('cup','A cup of stars','Sternenkelch',
  'A blue stream of stars spills from the Milky Way into a chalice on a rocky ledge.',
  'Ein blauer Strom aus Sternen fließt aus der Milchstraße in einen Kelch auf einem Felsvorsprung.',
  stage(
   f(mist,'M652 0Q701 94 922 91Q1040 83 969 187Q1170 140 1192 0Z'),
   f(indigo,'M708 0C767 109 921 28 980 120Q1056 78 1200 73V0Z'),
   f(b,'M837 0C932 44 1171 0 1018 93Q950 125 966 226Q872 145 968 82T837 0Z'),
   f(foam,'M1085 0Q1087 52 1004 92Q929 135 960 207Q904 124 995 69Q1030 50 1085 0Z'),
   f(p,'M792 173Q817 253 916 261Q1029 280 1092 151Q938 128 792 173Z'),
   f(violet,'M813 191Q947 147 1062 174Q1010 236 918 244Z'),
   l(n,'M765 139L828 230L931 274L1046 220L1100 137ZM931 274V351M863 351H997',3),
   layer(knots([765,139,8,p],[828,230,5,b],[931,274,9,p],[1046,220,4,b],[1100,137,8,p],[931,351,7,b],[863,351,5,p],[997,351,5,p],[903,187],[976,144,6],[916,101,8]),'vessel'),
   lights([747,256,5,b],[706,90,3,p],[1086,279,7,b]),
   ground(sky,'M0 397Q633 307 847 382Q1027 418 1200 256'),
   ground(slate,'M0 415L702 397L751 371L835 351L1017 351L1122 321L1200 329'),
   ground(deep,'M0 427L533 415L804 392L997 369L1200 425')
  ),'wink','vessel'))
charts.push(scene('peak','Winter triangle','Winterdreieck',
  'Stars extend three snow summits into the sky. A stream picks up the line of the highest ridge.',
  'Sterne verlängern drei schneebedeckte Gipfel in den Himmel. Ein Bach nimmt die Linie des höchsten Grats auf.',
  stage(
   ground(mist,'M0 390Q447 363 701 230Q859 150 928 41Q1008 160 1200 194'),
   ground(sky,'M0 401Q570 379 791 227Q921 140 1200 153'),
   ground(indigo,'M0 362Q563 439 762 325Q1006 175 1200 248'),
   f(slate,'M551 393L704 184L799 249L928 58L1042 202L1102 155L1200 362Z'),
   f(violet,'M704 184L743 301L818 304L799 249Z M928 58L951 319L1042 202Z M1102 155L1102 328L1200 362Z'),
   f(foam,'M655 253L704 184L761 223L711 204L684 244L692 219Z M831 202L928 58L1003 153L953 120L932 156L918 126L894 161L901 133Z M1070 181L1102 155L1133 223L1101 178Z'),
   stroke(b,'M616 287L704 155L791 214L928 33L1042 175L1102 126L1179 239M791 214L1042 175'),
   layer(knots([616,287,4],[704,155,8,p],[791,214],[928,33,10,b],[1042,175],[1102,126,7,p],[1179,239]),'ridge'),
   ground(sea,'M0 353L614 375L829 312L927 301L1014 274L1200 307'),
   ground(slate,'M0 439L482 367L790 334L886 349L1200 246'),
   f(foam,'M924 307L898 298L878 305L919 316L814 335L874 350L691 375L765 388L495 440H735L852 390L773 377L932 350L858 333Z'),
   ground(deep,'M0 391L521 419L685 373L514 440L773 440L1053 346L1200 356')
  ),'pulse','ridge'))
 charts.push(scene('hare','Leap at moonrise','Sprung im Mondlicht',
  'A starry hare jumps the bright gap between two clouds. Its tail traces a loop in the dust.',
  'Ein Hase aus Sternen springt zwischen zwei Wolken hindurch. Sein Schwanz zieht eine Schleife im Staub.',
  stage(
   e(mist,937,201,178)+e(indigo,937,201,136)+e(violet,937,201,113),
   f(orchid,'M768 197L875 158L970 169L893 52L1008 127L986 33L1060 131L1129 168L1074 201L1066 276L969 232L866 261L736 274L819 221Z'),
   f(p,'M821 222L873 159L971 169L937 218L844 243L766 267Z M985 171L1129 169L1067 203Z'),
   stroke(b,'M754 280L846 207L810 194L873 159L971 169L893 52L1008 127L986 33L1060 131L1129 168L1074 201L1066 276L969 232L866 261ZM846 207L969 232L971 169'),
   layer(knots([754,280,6,p],[846,207],[810,194,9],[873,159],[971,169],[893,52,5,p],[1008,127],[986,33,7,p],[1060,131],[1129,168,8,b],[1074,201],[1066,276,4,p],[969,232],[866,261]),'hare'),
   l(p,'M541 369C682 330 764 240 711 221C641 195 673 309 810 194',1.8,'2 8'),
   ground(sky,'M0 377Q392 443 639 335Q811 257 909 340Q1002 398 1200 272'),
   ground(sea,'M0 408Q431 388 650 356T917 389Q1006 386 1200 214'),
   ground(slate,'M0 422Q677 317 894 409Q1056 428 1200 283')
  ),'pulse','hare'))
 charts.push(scene('harp','The singing valley','Das singende Tal',
  'The strings of a lyre become narrow waterfalls that meet in a blue pool.',
  'Die Saiten der Leier verwandeln sich in schmale Wasserfälle und fließen in einem blauen Becken zusammen.',
  stage(
   ground(mist,'M0 433C672 308 713 334 795 180Q918 -13 1200 218'),
   ground(indigo,'M0 398L511 379L682 279L715 189L920 300L1099 191L1200 66'),
   ground(violet,'M0 412L624 345L767 207L899 216L982 222L1098 168L1200 302'),
   ground(slate,'M0 430L629 306L771 239L921 334L1053 222L1200 188'),
   f(sea,'M801 134L1024 134L982 313H821Z')+e(sea,923,331,180,43),
   rep(7,k=>l(k%2?w:foam,'M'+(815+k*31)+' 133V'+(241+9*k)+'Q'+(815+k*31)+' 292 908 335',k%2?3:6)),
   stroke(b,'M745 63L807 133L1019 133L1084 62L1040 220L910 322L779 220Z'),
   layer(knots([745,63,8,p],[807,133,7,b],[1019,133,7,b],[1084,62,8,p],[1040,220],[910,322,10],[779,220]),'lyre'),
   lights([694,137,5,b],[1092,182,4,p],[841,68,3,b]),
   glint(920,342,132,w)+glint(885,359,97,teal),
   f(p,'M784 353Q673 399 291 440H630L895 368Z'),
   ground(deep,'M0 406L630 337L824 342L650 374L428 440L678 440L1032 349L1097 227L1200 149')
  ),'wink','lyre'))
 charts.push(scene('kite','Kite in a solar wind','Drachen im Sonnenwind',
  'A diamond of stars pulls a line taut above a dune. Blue ribbons stream back over the crest.',
  'Ein Drachen aus Sternen spannt seine Leine über einer Düne. Blaue Bänder streichen über den Kamm.',
  stage(
   f(mist,'M398 366C699 360 755 215 913 147Q1041 109 1169 23Q1083 167 916 192C712 258 794 388 398 366Z'),
   f(sky,'M657 339Q693 247 922 182Q1061 158 1200 89Q1123 190 978 207Q800 210 657 339Z'),
   f(indigo,'M881 124L1004 42L1094 157L930 261Z')+f(p,'M881 124L1004 42L976 138L1094 157L930 261L976 138Z'),
   stroke(b,'M881 124L1004 42L1094 157L930 261L881 124L1094 157M1004 42L930 261'),
   l(n,'M976 138Q926 333 716 365',1.6)+
   f(sea,'M928 251C825 183 757 366 620 302C770 403 810 220 928 251Z'),
   layer(knots([881,124,8,b],[1004,42,10,p],[1094,157,8,b],[930,261,8,p],[976,139,7],[816,263,4,b],[690,338,5,p]),'kite'),
   ground(mist,'M0 395Q501 407 795 332Q1032 277 1200 322'),
   ground(indigo,'M0 350Q342 423 721 353T1200 399'),
   ground(violet,'M0 400Q567 449 721 359Q901 435 1200 319'),
   f(foam,'M677 376L721 359Q829 419 1027 372Q882 431 731 366Z'),
   ground(deep,'M0 418Q392 381 608 428T1200 387')
  ),'pulse','kite'))
 charts.push(scene('tent','Canvas of stars','Ein Zelt aus Sternen',
  'A small campfire glows just outside a tent of stars in the mouth of a valley.',
  'Ein Sternenzelt überspannt den Talausgang. Davor glimmt ein kleines Lagerfeuer.',
  stage(
   ground(mist,'M0 375Q531 421 724 248C920 112 980 176 1200 123'),
   f(indigo,'M680 315L808 101H1005L1142 315Z'),
   f(violet,'M680 315L808 101H1005L879 315Z')+f(slate,'M879 315L1005 101L1142 315Z'),
   f(sky,'M976 311L1009 163L1078 316Z')+f(p,'M1009 163L1091 276L1095 315L1076 315Z'),
   stroke(b,'M680 315L808 101H1005L1142 315H680L1005 101L879 315'),
   layer(knots([680,315,7],[808,101,9,p],[1005,101,9,p],[1142,315,8,b],[879,315,6],[739,212,4],[1074,208]),'canopy'),
   lights([673,173,5,b],[705,86,3,p],[975,48,2,b],[1129,132,5,p]),
   ground(indigo,'M0 365L518 346L680 315H1142L1200 338'),
   ground(slate,'M0 411L570 332L929 333L1074 308L1200 329'),
   e(orchid,888,367,67,13)+e(w,888,367,31,6)+
   f(rose,'M866 363Q857 347 871 325L879 338L888 293Q930 338 906 362Z')+f(w,'M880 365L885 332L898 365Z'),
   fir(1127,400,159)+fir(1184,374,223)+fir(666,380,114),
   ground(deep,'M0 384L622 362L903 401L1200 342')
  ),'pulse','canopy'))

// Instruments. Each scale measures a particular feature in its surroundings.
 field.push(scene('compass','The northern cape','Das Nordkap',
  'A compass rose rises out of a blue inlet. Its needle continues as the route to a single star.',
  'Eine Windrose erhebt sich über einer blauen Bucht. Die Nadel weist den Weg zu einem einzelnen Stern.',
  stage(
   ground(mist,'M0 366Q620 410 787 211Q944 31 1200 39'),
   f(sky,'M582 344Q825 269 898 154Q967 48 1165 43Q1045 85 948 216L795 340Z'),
   e(indigo,877,241,129)+e(violet,877,241,109),
   o(p,877,241,132,132,3)+wheel(121,877,241,foam,36,10),
   rep(4,i=>t(877,241,f(foam,'M0 -90L9 -10L0 0L-8 -10Z'),i*90)),
   t(877,241,f(p,'M-27 0L0 -155L26 0L0 133Z')+f(b,'M0 -155L26 0L0 133Z')+f(w,'M-27 0L0 -155V0Z'),43)+
    e(w,877,241,11)+e(slate,877,241,5),
   l(b,'M987 123L1062 42',2,'3 6'),
   layer(star(1062,42,27,p)+star(1062,42,11,w)+lights([1000,68,4,b],[1156,115,3,b],[723,156,6,p]),'north'),
   ground(sea,'M0 373L526 333L666 308L766 325L919 314L1200 315'),
   f(foam,'M869 314H928L844 324L900 326L779 338L841 343L692 376L752 355L691 352L794 330L781 323Z'),
   ground(slate,'M0 389L414 364L655 311L752 330L576 377L810 412L1076 255L1200 244'),
   ground(deep,'M0 387L512 377L784 440H876L1147 301L1200 314')
  ),'pulse','north'))
 field.push(scene('radar','The returning echo','Das Echo',
  'A scan from a station on the coast catches a small craft between two meteor trails.',
  'Der Suchstrahl einer Küstenstation erfasst ein Schiff zwischen zwei Meteorspuren.',
  stage(
   ground(mist,'M0 370Q486 411 826 257Q1119 174 1200 73'),
   e(indigo,906,200,163)+e(violet,906,200,128)+
    rep(4,q=>o(w,906,200,41+40*q,41+40*q,1.3)),
   l(foam,'M739 200H1073M906 33V367',1.8,'3 5'),
   f(sea,'M906 200L908 38A162 162 0 0 1 1065 174Z'),
   f(b,'M906 200L1029 94A162 162 0 0 1 1065 174Z'),
   stroke(w,'M906 200L1065 174'),
   layer(glow(983,136,9,w)+glow(1039,123,4,teal)+glow(808,178,4,p),'echo'),
   sail(985,139,59,.49)+
    f(foam,'M1094 55L958 176L1040 94ZM979 165L1160 107L1034 156Z'),
   lights([690,140,5,p],[750,90,3,b],[1090,242,7,b],[1153,188,3,p]),
   ground(sky,'M0 407Q512 342 721 350Q960 360 1200 302'),
   ground(sea,'M0 375Q655 425 829 353Q965 324 1200 326'),
   ground(slate,'M0 429L664 369L763 329L859 307L934 307L987 357L1200 381'),
   f(deep,'M865 314L904 221L949 314Z')+e(w,906,200,9)+e(slate,906,200,4),
   f(orchid,'M849 172Q872 275 958 226Z')+l(b,'M849 172L958 226',5),
   ground(deep,'M0 417L648 378L928 421L1200 352')
  ),'wink','echo'))
 field.push(scene('sextant','Horizon sight','Höhenwinkel',
  'A sextant measures the angle between a star and the far edge of the sea.',
  'Ein Sextant misst den Winkel zwischen einem Stern und dem fernen Horizont.',
  stage(
   ground(mist,'M0 366Q611 414 914 206Q1055 98 1200 62'),
   ground(indigo,'M0 401Q676 354 992 208Q1098 159 1200 153'),
   f(orchid,'M821 281L1128 69L1200 281Z'),
   ground(sky,'M0 371L633 311L827 281H1200'),
   ground(sea,'M0 373L811 294H1200'),
   glint(1098,315,176,foam)+glint(1022,345,113,w)+glint(1010,364,71,foam),
   l(b,'M1128 69L821 281H1200',2)+l(w,'M1001 281A180 180 0 0 0 969 178',4),
   layer(star(1128,69,32,p)+star(1128,69,11,w)+lights([982,119,4,p],[1044,91,2,b],[715,145,5,b]),'guide'),
   t(821,281,
    l(dark?indigo:slate,'M-135 -80L0 0L116 -104A156 156 0 0 0 -135 -80Z',12)+
    rep(15,q=>t(0,0,l(foam,'M0 -158V-146',2),q*7.45-59))+
    l(dark?p:violet,'M-84 -61L83 -73M0 0L-49 -166',10)+
    l(dark?sea:slate,'M-19 31H-132M-73 31L-73 14',13)+
    e(p,0,0,19)+e(w,0,0,7)+l(slate,'M0 10L0 98',13)+l(b,'M-66 -159L-34 -169',11))+
    f(deep,'M697 339L831 293L857 361L775 388Z'),
   ground(slate,'M0 357L543 370L766 318L875 329L1080 440H1200'),
   ground(deep,'M0 391L518 423L732 356L1001 440H1200')
  ),'pulse','guide'))
 field.push(scene('lens','A grain of light','Ein Lichtkorn',
  'A tiny bend in a dust lane opens into a luminous spiral inside a magnifying glass.',
  'Eine kleine Biegung im Staubband wird unter einer Lupe zur leuchtenden Spirale.',
  stage(
   ground(mist,'M0 385Q561 399 756 219T1200 118'),
   f(sky,'M430 371C708 406 774 118 920 158S1131 186 1200 38V118Q1182 218 970 211Q813 152 733 271Q623 407 430 371'),
   f(orchid,'M572 354Q757 289 900 196Q1141 226 1200 94Q1128 286 921 230Q749 314 572 354'),
   l(p,'M565 357Q734 286 937 205Q1152 248 1200 121',2,'1 8'),
   e(slate,891,187,125)+o(p,891,187,131,131,12),
   t(891,187,rep(2,q=>t(0,0,
    f(indigo,'M0 0C-66 16 -45 -75 33 -72Q99 -75 107 29Q70 -47 12 -23Q47 11 0 0Z')+
    f(b,'M0 0Q-39 -22 5 -51Q63 -76 100 8Q28 -56 0 0Z')+
    f(foam,'M0 0Q-38 0 -13 -34Q14 -59 63 -33Q0 -52 0 0Z'),180*q)),-27),
   layer(star(891,187,32,w)+lights([845,224,6],[916,101,5],[795,163,3],[904,269,3],[970,150,6]),'core'),
   lights([733,113,6,p],[684,192,3,b],[1024,44,5,b],[1107,241,4,p]),
   l(slate,'M982 286L1135 412',26)+l(violet,'M1000 301L1141 417',33)+l(foam,'M1008 300L1111 384',3),
   ground(sea,'M0 386Q444 433 719 351Q852 315 1147 427L1200 379'),
   ground(deep,'M0 409Q313 382 698 424Q1126 482 1200 343')
  ),'pulse','core'))
 field.push(scene('dial','The speed of light','Lichtgeschwindigkeit',
  'An arc of light tapers to a streak above the horizon. The needle of a vast dial points to its leading edge.',
  'Ein Lichtbogen läuft in einer Spur über dem Horizont aus. Der Zeiger einer riesigen Skala weist auf die Spitze.',
  stage(
   ground(mist,'M0 360Q481 446 771 217Q958 68 1200 84'),
   f(sky,'M524 369Q694 308 853 201T1197 40Q989 178 868 231T524 369Z'),
   f(indigo,'M699 314A224 224 0 0 1 1147 314Z'),
   f(violet,'M744 314A179 179 0 0 1 1102 314Z'),
   rep(25,q=>t(923,314,l(q>19?p:w,q%3?'M0 -216V-198':'M0 -216V-182',q%3?2.5:6),q*7.5-90)),
   f(b,'M1044 192Q930 138 697 217Q914 119 1044 192Z'),
   f(foam,'M1044 192Q915 157 740 205Q917 149 1044 192Z'),
   f(slate,'M902 314L1044 192L939 329Z')+e(slate,923,314,26)+e(foam,923,314,9),
   layer(star(1044,192,28)+glow(1044,192,8),'spark'),
   lights([680,128,6,b],[751,68,3,p],[1124,88,2,p]),
   ground(sea,'M0 403Q484 339 696 309L874 307L934 341L1173 302L1200 265'),
   ground(violet,'M0 379Q563 438 965 357L1200 348'),
   f(foam,'M1200 351Q995 334 881 390L830 440H754Q792 345 1200 351Z'),
   ground(slate,'M0 404L719 389L771 440L913 440L1200 362')
  ),'pulse','spark'))

field.push(scene('chronograph','Split time','Zwischenzeit',
  'Two luminous hands trace the paths of shooting stars that crossed the same patch of sky.',
  'Zwei helle Zeiger weisen auf die Bahnen von Sternschnuppen, die denselben Himmelsausschnitt durchquert haben.',
  stage(
   ground(mist,'M0 396Q490 429 882 115Q1050 3 1200 35'),
   f(sky,'M594 389Q836 178 1200 120Q896 224 735 440Z'),
   e(indigo,927,215,156)+e(violet,927,215,138)+o(p,927,215,153,153,6),
   wheel(143,927,215,w,60,8)+wheel(143,927,215,w,12,17),
   l(n,'M927 62V40M907 37H946M1033 101L1051 80M1042 71L1062 90',9),
   f(foam,'M900 227L750 328L528 394L728 316Z M739 79L955 210L682 58Z'),
   f(b,'M928 209L686 60L934 224L659 345Z')+
    l(w,'M735 91L927 215L659 345',3),
   layer(star(735,91,16,p)+star(659,345,18,w)+star(927,215,14,w),'split'),
   lights([663,219,6,b],[794,26,2,p],[1099,173,4,b],[1156,122,4,p]),
   ground(indigo,'M0 406L524 372L619 398L883 329L1200 227'),
   ground(slate,'M0 439L533 392L676 383L838 364L1034 335L1200 272'),
   ground(deep,'M0 379Q296 394 705 422Q864 415 1200 333')
  ),'wink','split'))
 field.push(scene('gyroscope','The axis','Die Achse',
  'A suspended gyroscope connects a star to its reflection in the lake below.',
  'Ein schwebender Kreisel verbindet einen Stern mit seinem Spiegelbild im See.',
  stage(
   ground(mist,'M0 362Q646 421 736 283T962 91Q1064 87 1200 289'),
   e(indigo,903,198,116)+e(violet,903,198,98),
   l(n,'M903 24V376',1.8,'4 7'),
   t(903,198,o(b,0,0,221,61,6),-20)+t(903,198,o(p,0,0,144,48,7),59),
   t(903,198,o(foam,0,0,62,107,3),29)+
    e(foam,903,198,37)+e(slate,903,198,28),
   layer(star(903,198,21,w)+star(903,29,17,b)+e(foam,903,29,4),'polaris'),
   lights([670,188,5,p],[1075,72,5,b],[1014,128,3,p],[1124,294,3,p]),
   ground(sky,'M0 383Q673 312 831 334H1200'),
   ground(sea,'M0 410Q451 351 854 341L1200 346'),
   f(foam,'M885 337L934 337L889 346L966 351L895 362L944 368L828 386L872 373L853 365L910 354L869 351Z'),
   f(p,'M979 351L937 358L847 354L917 359Z'),
   glint(913,397,153,w)+glint(889,412,86,w),
   ground(slate,'M0 374L522 387L728 280L797 327L576 377L740 393L789 440H1043L1091 340L1200 251'),
   ground(deep,'M0 396L641 392L864 440L1011 440L1200 348')
  ),'pulse','polaris'))
 field.push(scene('balance','The libration point','Librationspunkt',
  'Two planets hang from a scale on a basalt needle. Their orbits touch above the pivot.',
  'Zwei Planeten hängen an einer Waage auf einer Basaltnadel. Ihre Bahnen berühren sich über dem Drehpunkt.',
  stage(
   ground(mist,'M0 381Q428 452 677 246Q796 118 921 228T1200 76'),
   f(sky,'M568 370Q656 295 810 292Q974 371 1136 144L1200 200Q1020 396 786 327Z'),
   l(indigo,'M638 180C637 -15 898 21 920 120C1016 -76 1193 64 1176 209',3,'4 7'),
   f(slate,'M818 403L920 109L1000 403Z')+f(violet,'M920 109L952 340L1004 418H938Z'),
   l(n,'M752 105H1088',8)+l(b,'M752 106L668 253H836ZM1088 106L997 253H1179Z',3),
   planet(752,207,43,p,violet)+planet(1088,202,50,b,sea),
   f(violet,'M668 253Q752 354 836 253Z M997 253Q1088 354 1179 253Z'),
   f(p,'M669 253Q749 281 835 253Z M998 253Q1087 282 1177 253Z'),
   layer(star(920,105,24,teal)+star(920,105,12,w)+glow(752,105,6,b)+glow(1088,105,6,b),'fulcrum'),
   lights([714,49,5,p],[988,64,5,b],[1140,79,3,b]),
   ground(indigo,'M0 410L582 343L725 383L840 339L1200 356'),
   ground(slate,'M0 389L656 367L809 399L946 317L1200 404'),
   ground(deep,'M0 404L464 395L903 433L1200 382')
  ),'pulse','fulcrum'))
 field.push(scene('clock','A minute of stardust','Eine Minute Sternenstaub',
  'An hourglass pinches a river of stardust to a single thread before it spreads into dunes.',
  'Eine Sanduhr verengt einen Strom aus Sternenstaub zu einem Faden. Darunter häuft er sich zu Dünen.',
  stage(
   f(mist,'M616 0Q680 134 899 103Q1101 88 1200 26V0Z'),
   f(sky,'M674 0Q713 44 913 75Q1111 92 1166 0Z'),
   f(indigo,'M743 56H1104Q1102 165 922 219Q743 171 743 56Z'),
   f(orchid,'M812 105Q972 65 1057 103Q1035 172 924 214Q853 190 812 105Z'),
   f(p,'M823 117Q945 92 1034 123Q1004 178 923 218Q847 176 823 117Z'),
   f(foam,'M756 59L784 59Q797 149 865 180Q778 143 756 59Z'),
   l(n,'M732 52H1118',9)+
    l(dark?indigo:slate,'M743 58Q743 137 910 217Q920 226 897 234Q763 274 744 368M1102 58Q1109 139 940 215Q929 225 945 235Q1081 275 1105 368',5),
   layer(l(b,'M923 212V313',5,'2 8')+lights([902,128,6],[961,141,7],[921,179,5],[937,160,2],[919,98,7]),'sand'),
   lights([692,184,6,b],[1136,157,2,p],[794,209,3,p]),
   ground(sky,'M0 368Q300 358 582 393Q702 424 744 358Q880 330 923 299Q991 344 1102 365L1200 323'),
   f(p,'M741 362Q888 330 923 299Q927 322 979 353L982 391Z'),
   ground(sea,'M0 401Q405 436 750 367Q917 344 1068 381T1200 365'),
   ground(violet,'M0 424Q443 382 783 408Q1037 430 1200 288'),
   ground(deep,'M0 434Q800 389 973 423L1200 376')
  ),'wink','sand'))
 field.push(scene('aperture','First exposure','Erste Belichtung',
  'The blades of an iris fold around a bright star. A thin blue beam reaches the observatory.',
  'Die Lamellen einer Blende legen sich um einen hellen Stern. Ein blauer Lichtstrahl reicht bis zur Sternwarte.',
  stage(
   ground(mist,'M0 359Q560 427 787 185Q922 24 1200 131'),
   f(sky,'M484 398Q998 -54 1200 33Q1060 114 1010 236L836 369Z'),
   e(slate,975,173,136)+o(b,975,173,147,147,3),
   t(975,173,rep(6,q=>t(0,0,f([indigo,p,sea,violet,orchid,b][q],
    'M0 -136A136 136 0 0 1 118 -68L28 -49L-28 -49Z')+l(foam,'M-28 -49L118 -68',1.2),60*q))),
   f(p,'M617 354L974 166L979 181L722 365Z'),
   l(foam,'M704 327L976 173',2),
   layer(glow(975,173,9,w)+star(975,173,44,w),'focus'),
   lights([660,128,5,p],[763,92,3,b],[1136,132,5,b],[1160,297,4,p]),
   ground(indigo,'M0 411L497 368L726 345L822 291L1041 377L1200 248'),
   ground(slate,'M0 388L514 415L776 337L975 395L1200 331'),
   t(707,328,f(slate,'M-63 56V0A63 63 0 0 1 63 0V58Z')+f(b,'M-59 8H63V15H-59Z')+
      t(0,0,l(deep,'M0 0V-97',22)+l(foam,'M0 -61V-93',8)+l(deep,'M-14 -96H14',10),60)),
   ground(deep,'M0 410L497 376L640 366L773 366L987 414L1200 394')
  ),'pulse','focus'))

// Waves. Follow a sound through water, ice, a suspended bridge and a city at night.
 const sine='M612 276C675 276 679 190 739 190C792 190 815 276 857 276C909 276 911 110 981 110Q1053 110 1089 276H1200'
 waves.push(scene('sine','Resonant lake','Der singende See',
  'A long swell and a short one meet a calm lake. Their reflections complete the wave.',
  'Zwei unterschiedlich hohe Wellen laufen bis zum See. Ihr Spiegelbild vervollständigt die Kurve.',
  stage(
   ground(mist,'M0 392Q576 401 679 231C714 172 742 177 775 215Q846 302 911 113T1081 128Q1110 211 1200 259'),
   f(sky,'M698 232C751 176 782 223 814 256Q878 305 914 157T1061 109L1141 270V301H698Z'),
   f(indigo,sine+'V325H661Z'),
   f(orchid,'M686 276Q745 164 805 276Z M872 276Q955 202 976 142Q1034 163 1068 276Z'),
   stroke(b,sine)+l(p,'M696 221Q740 131 783 222M919 137Q977 32 1039 124',2,'3 7'),
   ground(sea,'M0 367Q568 337 627 276H1200'),
   '<g transform="translate(0 441.6) scale(1 -.6)">'+
    f(violet,sine+'V280H612Z')+l(foam,sine,4)+'</g>',
   layer(glint(746,286,141)+glint(990,305,210,w)+glint(945,337,212,foam)+glint(1010,364,124,teal),'ripples'),
   lights([690,122,6,b],[869,130,2,p],[1092,55,7,p],[1107,109,3,b]),
   ground(slate,'M0 383Q431 398 678 312L577 351L884 403L1200 365'),
   ground(deep,'M0 416L434 394L861 440L1200 389')
  ),'wash','ripples'))
 waves.push(scene('pulse','Seismic trace','Erschütterung',
  'A luminous seam follows the broken edge of a glacier and falls into a deep crevasse.',
  'Eine leuchtende Linie folgt dem gebrochenen Rand eines Gletschers und stürzt in eine tiefe Spalte.',
  stage(
   ground(mist,'M0 396Q701 295 814 150Q1008 28 1200 202'),
   e(sky,944,217,154)+e(indigo,944,217,121)+e(violet,944,217,94),
   ground(sea,'M0 368L503 388L668 275L791 275L874 76L947 343L1012 199L1073 276L1200 275'),
   f(slate,'M860 440L874 76L947 343L1012 199L1099 440Z'),
   f(foam,'M794 270L874 76L828 267L841 211Z M956 324L1012 199L976 339Z'),
   f(indigo,'M874 76L884 236L926 331Z M1007 217L1012 199L1043 388Z'),
   stroke(b,'M608 269H784L874 55L950 317L1009 185L1082 271H1196'),
   layer(star(874,55,26,p)+star(874,55,10,w)+lights([899,59,3,p],[938,36,3,b]),'pulse'),
   lights([762,182,5,p],[700,222,2,b],[1116,124,5,b]),
   ground(violet,'M0 403L563 347L793 293L935 390L1029 316L1200 323'),
   f(teal,'M865 317L947 352L1084 278L969 374L1042 427L843 440L922 388Z'),
   ground(deep,'M0 425L651 349L728 386L884 340L912 406L739 440H1065L980 383L1121 309L1200 310')
  ),'wink','pulse'))
 waves.push(scene('strings','Bridge of strings','Saitenbrücke',
  'Seven strands cross above a deep ravine and meet in a knot of light.',
  'Sieben Saiten kreuzen sich in einem Lichtknoten über einer tiefen Schlucht.',
  stage(
   ground(mist,'M0 378Q527 418 788 216T1200 89'),
   f(sky,'M531 385Q828 324 836 144C840 12 1132 50 1200 164Q869 20 901 179C910 286 781 343 531 385Z'),
   ground(indigo,'M0 396Q416 356 737 309Q923 295 1023 345L1200 183'),
   f(sea,'M804 440L958 351L938 340L997 333L976 316L1056 321L1200 440Z'),
   f(foam,'M823 440L956 352L932 341L996 332L976 316L1022 333L968 342L997 354L906 440Z'),
   ground(violet,'M0 389L541 349L674 232L765 246L851 387L931 440L1131 188L1200 204'),
   ground(slate,'M0 413L507 366L697 223L802 420L875 440L1023 440L1119 227L1200 145'),
   rep(7,q=>l([b,p,sea,violet,teal,p,b][q],'M693 207Q801 '+(q*50+57)+' 909 207T1125 207',3.3)),
   l(n,'M693 186V282M1125 186V294',7),
   layer(glow(693,207,7,p)+glow(1125,207,7,b)+star(909,207,36,p)+star(909,207,17,w),'bridge'),
   lights([750,87,7,p],[686,93,3,b],[1071,57,4,b]),
   ground(deep,'M0 391L618 353L688 257L791 440H1088L1157 246L1200 208')
  ),'pulse','bridge'))
 waves.push(scene('chimes','Orbital chimes','Windspiel im Orbit',
  'Blue glass chimes hang from the edge of a ring. Their tips brush the luminous dust below.',
  'Blaue Glasröhren hängen an einem Ring. Ihre Spitzen streifen den hellen Staub darunter.',
  stage(
   e(mist,978,177,170)+e(indigo,978,177,122)+e(violet,978,177,92),
   t(927,134,o(p,0,0,262,51,5)+o(b,0,0,239,43,2),-17),
   t(927,134,f(orchid,'M-151 42A152 152 0 0 1 151 42Q0 58 -151 42Z')+l(w,'M-124 30Q-104 -80 2 -78',2),-17),
   l(n,'M765 224V275M821 215V251M876 201V267M927 187V232M979 168V241M1031 149V212M1086 126V184',2),
   rep(7,q=>{
    const x=[765,821,876,927,979,1031,1086][q],top=[275,251,267,232,241,212,184][q]
    return t(x,top,l(q%2?p:b,'M0 0V'+(37+q*7),14)+l(w,'M-3 0V'+(32+q*7),2))
   }),
   layer(knots([765,312,4],[821,295,4],[876,318,7],[927,290,5],[979,306,9],[1031,284,5],[1086,263,6]),'music'),
   lights([713,98,6,b],[804,75,3,p],[1150,177,4,p]),
   ground(sky,'M0 370Q501 401 733 329Q830 310 905 329Q1046 350 1200 204'),
   ground(sea,'M0 391Q531 388 773 329Q865 314 994 345Q1090 335 1200 233'),
   f(foam,'M629 359Q826 311 973 329Q1077 341 1200 251C1091 382 913 279 629 359Z'),
   ground(slate,'M0 420Q506 348 828 381Q1046 439 1200 327')
  ),'wink','music'))
 waves.push(scene('equalizer','Skyline in stereo','Klang einer Stadt',
  'A city of blue towers rises like an audio spectrum. Its lights form shorter bars in the river.',
  'Blaue Türme ragen wie ein Klangspektrum auf. Im Fluss formen ihre Lichter kürzere Balken.',
  stage(
   ground(mist,'M0 396Q514 432 740 216C827 146 871 266 977 126Q1053 39 1200 83'),
   ground(sky,'M0 393Q513 444 784 258Q931 267 1015 147Q1053 94 1200 128'),
   e(indigo,881,180,118)+e(violet,881,180,83),
   ground(sea,'M0 373Q395 431 639 306H1200'),
   rep(19,q=>{
    const high=[20,71,55,107,157,117,68,124,190,256,165,102,79,123,91,62,47,105,73][q]
    const x=641+q*30
    return l([b,slate,p][q%3],'M'+x+' 306v-'+high,22)+
     l(foam,'M'+(x+3)+' 300v-'+(high-11),4,'3 9')+
     l([violet,indigo,sky][q%3],'M'+x+' 321v'+high*.41,17)
   }),
   l(w,'M620 312H1200',2)+
   layer(glint(758,352,120,foam)+glint(858,332,147,w)+glint(1078,343,188,w)+glint(932,377,163,teal),'river'),
   lights([677,139,7,p],[779,61,3,b],[1038,149,6,w],[1156,90,3,b]),
   ground(slate,'M0 394L598 326L727 405L954 428L1200 363'),
   ground(deep,'M0 426L590 399L733 440H964L1200 396')
  ),'wash','river'))

waves.push(scene('record','Grooves in orbit','Umlaufrillen',
  'A dark disc rises from a violet sea. Its outermost groove unfurls like a comet tail.',
  'Eine dunkle Scheibe geht über dem violetten Meer auf. Die äußerste Rille entrollt sich wie ein Kometenschweif.',
  stage(
   ground(mist,'M0 369C577 409 712 158 855 97Q1052 11 1200 91'),
   f(sky,'M524 373Q809 132 869 113L954 212Q631 367 524 373Z'),
   e(slate,912,210,165)+rep(10,q=>o(q%2?indigo:sea,912,210,75+q*9,75+q*9,1.8))+
    e(p,912,210,60)+e(orchid,912,210,44)+e(w,912,210,12),
   wash(.34,f(foam,'M762 145L854 195L873 165L805 90Z M970 237L1052 298L1071 250L973 220Z')),
   stroke(b,'M750 176C738 332 1115 248 1200 36'),
   layer(star(1111,140,19,b)+star(1111,140,9,w)+lights([1092,179,4,p],[1043,213,3]),'tail'),
   lights([707,90,7,p],[1106,60,3,b],[1154,300,4,p]),
   ground(indigo,'M0 362Q250 349 622 359Q808 333 916 339Q1021 344 1200 325'),
   f(foam,'M696 352L956 343L829 356L885 358L730 386L831 362L741 366Z'),
   glint(874,382,107,w)+glint(807,399,58,teal),
   ground(violet,'M0 391Q441 432 779 414Q1099 386 1200 337'),
   ground(deep,'M0 435Q399 381 734 431L1200 384')
  ),'pulse','tail'))
 waves.push(scene('staff','Score at dusk','Abendpartitur',
  'Five bands of a nebula turn into a musical staff. Little moons hang from the notes.',
  'Fünf Bänder eines Nebels bilden die Notenlinien. Kleine Monde hängen an den Notenhälsen.',
  stage(
   ground(mist,'M0 401Q546 388 694 278Q857 92 973 130Q1109 150 1200 15'),
   f(sky,'M443 379C871 326 817 107 988 121Q1142 133 1200 27V190C1082 242 923 232 818 316C685 386 556 405 443 379Z'),
   f(indigo,'M653 315Q812 282 898 210C950 159 1082 279 1200 139V220Q1112 305 949 263T653 315Z'),
   rep(5,q=>t(0,q*19,l(q%2?p:b,'M615 287C767 301 825 158 959 162S1119 157 1200 49',2))),
   t(780,258,e(dark?indigo:violet,0,0,30,19)+l(dark?indigo:violet,'M26 0V-116',7)+
    f(w,'M-25 -5Q-16 -23 14 -11Q-14 -14 -25 -5Z'),-15)+
   t(929,202,e(p,0,0,24,24)+l(p,'M23 0V-117L52 -80',6)+o(foam,0,0,41,9,2),-12)+
   t(1069,146,e(b,0,0,25,19)+l(b,'M20 0V-103Q62 -60 36 -39',7)+e(foam,-9,-6,5),-8),
   layer(lights([715,162,9,b],[833,125,5,p],[999,71,7,b],[1018,221,5],[880,240,4]),'notes'),
   ground(sea,'M0 436Q561 421 785 330T1200 254'),
   f(foam,'M633 391Q918 226 1190 275Q934 249 633 391Z'),
   ground(slate,'M0 399Q476 388 753 401Q922 375 1200 299')
  ),'wink','notes'))
 waves.push(scene('ripple','The first drop','Der erste Tropfen',
  'A drop hangs from the tip of a luminous cloud. Rings fan out across the mirror beneath it.',
  'An der Spitze einer leuchtenden Wolke hängt ein Tropfen. Unter ihm breiten sich Ringe über dem Wasserspiegel aus.',
  stage(
   f(mist,'M640 0C746 99 849 49 969 183Q1058 67 1200 102V0Z'),
   f(indigo,'M735 0Q776 44 906 67L967 143Q1027 37 1200 73V0Z'),
   f(violet,'M856 0Q948 27 968 95Q1052 11 1200 25V0Z'),
   f(b,'M888 0C1017 48 927 73 969 153Q964 98 1026 44L1102 0Z'),
   f(p,'M968 128C958 179 920 181 932 214C948 252 1003 239 1002 205Q994 175 968 128Z'),
   f(foam,'M946 185Q926 218 965 229Q945 217 946 185Z'),
   lights([716,121,7,p],[824,160,2,b],[1068,198,5,p],[1124,142,3,b]),
   ground(sky,'M0 382Q567 358 724 301Q947 272 1200 302'),
   ground(sea,'M0 400Q628 362 788 328Q985 289 1200 324'),
   rep(5,q=>o(q%2?b:foam,967,333,27+q*62,5+q*13,2.4)),
   layer(glow(967,332,6,w)+star(967,332,33,w)+e(foam,967,274,4),'drop'),
   ground(indigo,'M0 375Q546 348 812 434L1200 440'),
   ground(deep,'M0 406L551 392L825 440H1045L1200 372')
  ),'expand','drop'))
 waves.push(scene('tuning','Valley in tune','Resonanz im Tal',
  'A tuning fork grows from two basalt pillars. Echoes travel out across the valley walls.',
  'Aus zwei Basaltsäulen wächst eine Stimmgabel. Echos ziehen über die Talwände.',
  stage(
   ground(mist,'M0 382Q521 398 755 187Q987 14 1200 178'),
   e(sky,938,191,145)+e(indigo,938,191,97),
   layer(rep(3,q=>t(0,0,l(b,'M'+(821-q*34)+' 79q-62 73 0 146M'+(1055+q*34)+' 79q62 73 0 146',3))),'echoes'),
   ground(sea,'M0 377L666 280L757 329L889 290L1048 342L1200 240'),
   f(slate,'M753 440L857 284L849 129L891 198L913 266L938 271L988 213L1027 129L1014 311L1134 440Z'),
   f(violet,'M808 413L863 254L906 291L927 440Z M1007 217L955 316L1022 381Z'),
   l(p,'M862 83V199A76 76 0 0 0 1014 199V83M938 275V366',25),
   l(foam,'M862 83V196A75 75 0 0 0 1014 196V83',3),
   star(938,191,31,w)+lights([699,96,5,p],[737,57,3,b],[1158,238,3,p]),
   ground(indigo,'M0 355L627 366L794 330L937 357L1200 321'),
   ground(slate,'M0 408L583 389L855 342L1012 388L1200 312'),
   ground(deep,'M0 388L472 402L888 429L1200 375')
  ),'pulse','echoes'))
 waves.push(scene('pendulum','A chain of moons','Mondpendel',
  'Five moons hang from an arc of rock. The last moon traces a fine curve towards its neighbour.',
  'Fünf Monde hängen an einem Felsbogen. Der letzte schwingt in einem feinen Bogen auf seinen Nachbarn zu.',
  stage(
   ground(mist,'M0 407Q487 385 718 262Q953 132 1200 272'),
   ground(sky,'M0 428Q571 425 823 273Q956 204 1200 279'),
   ground(indigo,'M0 379Q438 371 750 340Q1013 299 1200 360'),
   f(violet,'M563 440L662 288L715 131L785 59L1030 32L1162 96L1200 202V440H1168L1152 146L1026 86L809 108L763 159L683 440Z'),
   f(slate,'M561 440L663 257L710 139L796 68L943 49L1103 83L1026 86L809 108L777 167L694 440Z'),
   l(b,'M1022 268A182 182 0 0 0 1113 243',2,'3 6'),
   rep(4,q=>t(814+52*q,268,l(n,'M0 -12V-168',2)+planet(0,0,26,q%2?p:b,indigo))),
   t(1022,86,l(n,'M0 0V182',2)+planet(0,182,26,p,sea),-30),
   layer(star(992,268,11,w)+lights([852,175,4,p],[735,70,6,b],[1167,76,6,p]),'contact'),
   ground(sea,'M0 397Q565 417 738 367Q993 304 1200 389'),
   glint(853,352,107,foam)+glint(941,372,157,w),
   ground(deep,'M0 404L615 371L830 440H1026L1200 357')
  ),'pulse','contact'))

 return [['charts','Imaginary constellations','Erfundene Sternbilder',charts],['field','Field instruments','Messinstrumente',field],['waves','Waveforms','Wellenformen',waves]]
}
