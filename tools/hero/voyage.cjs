// Voyage. A ship's line of travel determines the scene around it.
// Each tuple contains the whole frame. Animate a wake, a signal or a glint separately.
const ink=require('./glow-ink.cjs')
module.exports=art=>{
 const {deep,slate,violet,indigo,sky,mist,foam,sea,teal,orchid,rose,dark,stage,glow,star,lights,ground,sail,glint,fir,glowline,
   p,b,w,g,e,f,t,l,o,layer,rep,scene}=ink(art)
 return [
 ['flight','Flight paths','Flugbahnen',[
 scene('gate','The crossing','Die Passage',
 'A small shuttle enters a violet gate. The wake on the water points to its open centre.',
 'Ein kleines Shuttle steuert durch das violette Tor. Seine Spur auf dem Wasser führt mitten hindurch.',
 stage(
   ground(mist,'M0 399L616 307L717 345L851 235L923 292L1091 176L1200 230'),
   ground(sky,'M0 422L667 343L809 286L936 315L1044 247L1200 299'),
   t(947,203,e(violet,0,0,138,144)+e(p,0,-4,128,134)+e(foam,0,0,110,117)+e(sky,0,0,101,108)+
    e(sea,0,0,86,92)+e(b,0,0,78,83)+e(slate,0,0,63,69)+e(deep,0,0,48,54)+
    l(foam,'M-119 0A119 125 0 0 1 77 -96M117 0Q126 45 97 70',2)+
    rep(12,i=>t(0,0,f(foam,'M-3 -124L0 -135L3 -124Z'),30*i))),
   ground(sea,'M0 402L815 333H1032L1200 303'),
   f(sky,'M0 409L802 368L900 325L747 424L937 395L948 323L1008 420L1200 363V440H0Z'),
   f(p,'M845 334H1014L977 348L1029 353L950 357L1028 371L930 389L821 383L886 370L1009 370L878 350L816 347L948 342Z'),
   glint(936,352,132,w),glint(895,390,69,foam),glint(966,371,106,b),
   ground(slate,'M0 391L628 342L739 287L796 297L824 275L854 333L669 375L544 440H1122L1057 333L1101 229L1200 181'),
   f(teal,'M715 440L913 252L770 440Z'),l(foam,'M633 440L908 258',3),
   layer(sail(920,236,39,.94),'shuttle'),
   ground(deep,'M0 432L632 379L422 444H1159L1103 343L1200 235'),
   lights([707,169,7,b],[796,93,3,p],[1123,105,6,b],[937,189,4,w])
 ),'track','shuttle'),

 scene('slalom','Through the belt','Durch den Gürtel',
 'A broken curve of light threads a shuttle between the broken faces of three asteroids.',
 'Ein geschwungener Lichtstreifen zeichnet den Flug zwischen den Bruchflächen dreier Asteroiden nach.',
 stage(
   f(mist,'M0 440C514 382 680 457 731 271S1021 305 1200 5V92Q1064 235 905 257Q721 396 597 440Z'),
   f(sky,'M362 440Q809 290 867 226Q969 154 1200 147Q1048 154 925 261L667 440Z'),
   f(indigo,'M672 168L694 100L751 75L800 105L807 163L778 201L723 211Z'),
   f(violet,'M672 168L717 139L800 105L807 163L778 201L723 211Z'),
   f(foam,'M694 100L751 75L708 109L672 168Z'),
   f(b,'M0 407C687 412 639 307 742 242C831 183 882 300 967 241C1037 192 971 113 1085 86C991 127 1053 194 979 253C890 327 833 232 763 262C688 303 713 449 0 407'),
   glowline(foam,'M448 399C728 358 614 186 831 249S960 164 1050 105',2.4),
   f(slate,'M838 361L884 246L1005 275L1059 340L1009 424L909 457Z'),
   f(p,'M838 361L884 246L1005 275L920 300Z'),
   f(indigo,'M920 300L1005 275L1059 340L970 404Z'),
   f(deep,'M838 361L920 300L970 404L909 457Z'),
   f(foam,'M884 246L1005 275L920 266L867 292Z'),
   f(deep,'M1120 303L1096 224L1167 143L1200 155V368Z'),
   f(p,'M1096 224L1167 143L1200 155L1143 212L1120 303Z'),
   f(b,'M672 409L704 400L721 380L756 409L765 429L682 440Z M1034 284L1052 253L1071 267L1066 291Z M926 61L974 76L951 118L912 99Z'),
   f(indigo,'M672 409L704 400L721 380L725 412L765 429L682 440Z M1034 284L1052 253L1059 274L1066 291Z M926 61L940 85L974 76L951 118L912 99Z'),
   layer(sail(1073,94,58,.93),'pilot'),
   lights([655,184,6,b],[836,146,4,p],[1086,168,4,p],[779,285,4,w],[815,365,7,b],[1114,397,3,b])
 ),'glide','pilot'),

 scene('dock','On approach','Letzter Anflug',
 'A shuttle follows a row of approach lights into a docking collar built into a space station.',
 'Eine Reihe von Positionslichtern führt ein Shuttle in den offenen Andockring einer Raumstation.',
 stage(
   f(mist,'M0 429Q564 373 778 254Q912 155 1200 64V440H0Z'),
   f(sky,'M342 440Q698 380 952 160L1151 194L869 440Z'),
   f(slate,'M987 68L1200 9V440L1003 363Z'),
   f(p,'M988 67L1200 9V84L998 113Z'),
   f(indigo,'M995 96L1200 40V82L1012 146Z'),
   f(deep,'M1005 286L1200 323V440L979 360Z'),
   e(deep,988,213,94,154),e(b,981,210,90,147),e(foam,975,208,85,142),
   e(indigo,970,208,82,140),e(violet,956,209,78,131),
   e(slate,949,211,74,128),e(deep,951,211,61,103),
   o(teal,951,211,57,100,2),o(foam,965,211,44,74,2),
   f(b,'M930 194H986V234H930Z')+e(indigo,956,214,21)+o(foam,956,214,15,15,2),
   l(sky,'M1037 78L1151 49M1073 165L1200 125M1082 187L1200 164M1066 275L1200 302M1041 327L1200 385',3),
   l(foam,'M1079 182L1187 159M1094 281L1173 295',6,'11 9'),
   f(sky,'M344 440L951 202L957 225L767 440Z'),
   f(sea,'M361 440L936 213L939 232L622 440Z'),
   glowline(w,'M497 440L957 218',2),
   layer(lights([821,281,6],[847,269,5],[871,259,4],[892,250,3],[912,240,2],[933,229,1.7]),'approach'),
   sail(766,309,63,1.58),
   f(slate,'M0 420Q306 357 549 440H0Z'),
   lights([672,124,7,p],[736,73,3,b],[819,147,4,b],[1110,222,6,b])
 ),'wink','approach'),

 scene('pair','Formation','Formation',
 'Two shuttles follow opposite banks of a luminous river high above the clouds.',
 'Zwei Shuttles folgen den beiden Ufern eines leuchtenden Stroms hoch über den Wolken.',
 stage(
   ground(mist,'M0 404C659 370 760 104 890 217Q1046 182 1200 23'),
   f(sky,'M216 440C912 371 750 197 926 229Q1086 190 1200 75V190Q1068 229 933 268Q833 263 634 440Z'),
   f(indigo,'M588 440Q858 200 901 245Q1043 250 1200 143V236Q1124 326 879 310L710 440Z'),
   f(foam,'M392 440Q786 319 838 235Q883 171 999 158Q1106 146 1200 7Q1148 200 1010 207C828 251 953 388 671 440Z'),
   f(b,'M443 440Q765 347 862 234Q804 362 502 440Z'),
   f(p,'M674 440Q899 361 940 249Q927 367 765 440Z'),
   l(teal,'M740 399Q886 349 894 239Q923 181 1046 163',3),
   layer(sail(869,207,33,.88)+sail(956,229,41,.93),'formation'),
   ground(violet,'M0 436Q234 396 379 419Q558 484 873 362Q966 346 1006 375Q1099 284 1200 276'),
   ground(slate,'M0 438Q355 421 633 449Q822 414 942 427Q1099 316 1200 330'),
   lights([721,152,5,b],[765,199,3,p],[986,96,7,b],[1167,265,6,w])
 ),'rise','formation'),

 scene('climb','Above the cloud deck','Über der Wolkendecke',
 'A shuttle punches a narrow opening in a bank of cloud, leaving a luminous fan below.',
 'Ein Shuttle bricht durch die Wolkenschicht. Der Lichtfächer darunter zeichnet die Öffnung nach.',
 stage(
   ground(mist,'M0 409Q313 390 692 247Q736 219 812 247Q901 141 1042 213Q1151 165 1200 164'),
   f(sky,'M642 362Q760 130 917 238Q1050 123 1200 113V354Z'),
   f(b,'M764 440L910 103L932 103L1083 440Z'),
   f(teal,'M824 440L919 103L931 103L993 440Z'),
   f(foam,'M880 401L921 90L958 389Z'),
   sail(922,79,0,1.12),
   layer(f(indigo,'M661 212Q767 136 820 185Q870 176 921 206Q772 219 661 212M930 206Q997 167 1050 187L1199 202Q1138 228 930 206')+
    l(foam,'M866 205H915M935 205H995M756 207H816',3),'vapour'),
   ground(p,'M0 421Q603 377 675 299Q767 215 877 287L896 310L782 335L1052 313L955 290Q1026 204 1200 265'),
   ground(violet,'M0 430C563 436 713 291 751 325Q851 346 925 322Q993 304 1109 336Q1164 276 1200 266'),
   f(sky,'M631 397Q767 356 882 359L838 367L927 366L883 375Z'),
   ground(deep,'M0 439Q291 397 568 442Q837 346 946 399Q1058 348 1200 329'),
   lights([738,102,7,p],[811,65,3,b],[1008,76,6,b],[1068,138,3,p],[860,272,4,w])
 ),'wash','vapour'),

 scene('escape','Escape velocity','Fluchtgeschwindigkeit',
 'A ship leaves the blue limb of a planet on a wide arc, trailing a single blue thread.',
 'Ein Schiff steigt in einem weiten Bogen vom blauen Rand des Planeten auf. Zurück bleibt ein dünner Faden.',
 stage(
   ground(mist,'M0 337Q500 438 859 227Q1022 132 1200 206'),
   ground(sky,'M0 359Q614 494 853 251Q1014 181 1200 215'),
   ground(b,'M0 370Q581 493 869 269Q981 181 1200 253'),
   ground(sea,'M0 385Q557 509 870 279Q1005 198 1200 274'),
   ground(slate,'M0 396Q557 512 881 293Q1018 211 1200 280'),
   f(violet,'M540 440Q774 413 929 319T1200 297V440Z'),
   f(indigo,'M690 440Q912 354 992 318Q1076 270 1200 298L1137 309L1092 366L967 351L840 407Z'),
   f(deep,'M806 440L960 401L1027 415L1200 350V440Z'),
   l(foam,'M711 335Q820 311 896 252M1103 238L1148 245',2),
   f(p,'M722 354Q719 99 1048 79Q768 106 762 330Z'),
   glowline(foam,'M748 340Q759 104 1042 80',3),
   layer(sail(1062,79,85,.86),'flight'),
   lights([715,132,7,b],[754,88,3,p],[978,145,4,b],[1156,115,7,p],[869,307,3,w])
 ),'track','flight'),

 scene('eclipse','A few seconds of night','Sekunden der Nacht',
 'A small wedge of light and a shuttle cross a dark solar disc on the same shallow diagonal.',
 'Ein schmaler Lichtkeil und ein Shuttle queren eine verdunkelte Sonnenscheibe auf derselben flachen Diagonalen.',
 stage(
   f(mist,'M0 440Q624 424 831 97Q904 15 1200 78V251Q905 349 746 440Z'),
   e(sky,916,224,175),e(indigo,916,224,158),e(p,916,224,148),
   e(foam,916,224,136),e(deep,915,227,130),
   f(b,'M189 440L984 204L243 440Z'),
   f(teal,'M282 440L990 203L450 440Z'),
   f(foam,'M358 440L991 202L389 440Z'),
   layer(t(1006,197,sail(0,0,73,.78)+f(foam,'M23 -19L33 -1L4 22L22 0Z')),'transit'),
   l(w,'M1031 188L1185 144',1.8,'1 7'),
   ground(violet,'M0 414L418 429L600 393L740 412L903 343L994 361L1200 254'),
   ground(deep,'M0 415L466 441L854 405L996 344L1021 359L1200 310'),
   lights([660,210,6,b],[723,92,3,p],[1077,68,6,b],[1054,131,3],[974,313,3])
 ),'glide','transit'),

 scene('detour','Gravity assist','Schwung holen',
 'A shuttle rounds a small blue moon. Its wake folds back on itself before climbing away.',
 'Ein Shuttle umrundet einen kleinen blauen Mond. Seine Spur kreuzt sich beim anschließenden Steigflug.',
 stage(
   f(mist,'M0 427C678 398 656 95 873 117Q1040 131 1200 42V153Q1116 153 989 278C848 390 645 370 465 440Z'),
   f(sky,'M248 440Q644 349 747 230Q862 77 1033 145L1200 68L949 302Q602 324 408 440Z'),
   t(868,213,o(indigo,0,0,223,114,1.5),-32),
   e(p,1036,138,58),e(mist,1057,124,53),
   e(b,798,259,83),e(sea,810,273,66),
   f(sky,'M717 244Q785 227 855 200Q774 232 765 302L729 307Q710 265 717 244'),
   f(p,'M0 440Q668 387 813 166C906 34 1003 159 904 291C813 388 694 328 672 301Q801 388 882 278C969 158 918 57 838 181Q624 435 0 440'),
   glowline(foam,'M678 299Q806 393 899 265Q960 169 925 125',2),
   f(violet,'M660 289Q794 443 1081 142Q819 465 660 289'),
   layer(sail(1093,127,39,.99),'departure'),
   ground(slate,'M0 409Q402 375 666 447Q1063 424 1200 219'),
   lights([667,171,8,b],[778,122,3,p],[922,61,5,b],[894,323,6,w],[1071,283,3,p])
 ),'glide','departure'),

 scene('slipstream','Slipstream','Windschatten',
 'Two vapour trails skim a knife-edge ridge. The wake cuts a blue opening in the mist.',
 'Zwei Kondensstreifen streifen eine scharfe Bergkante. Der Luftstrom reißt eine blaue Schneise in den Nebel.',
 stage(
   ground(mist,'M0 417Q615 381 722 247C861 146 1019 169 1200 37'),
   ground(sky,'M0 425Q724 392 811 248Q995 206 1200 129'),
   ground(indigo,'M0 427L623 329L727 337L954 237L983 278L1200 172'),
   f(foam,'M687 355L954 237L983 278L961 273L934 290L908 285Z'),
   f(b,'M32 440Q631 400 1031 117L969 223L457 440Z'),
   f(sky,'M60 440Q519 422 1023 131Q654 401 350 440Z'),
   f(foam,'M355 440L1010 117Q719 274 484 440Z'),
   f(p,'M368 440L1037 150Q771 292 620 440Z'),
   layer(l(foam,'M474 411L1032 147M605 324L1012 121',3),'jets'),
   sail(1041,123,67,1.04),
   ground(violet,'M0 393L457 409L643 348L734 299L848 226L743 347L989 378L1200 246'),
   f(mist,'M643 348L734 299L848 226L779 310L770 287L757 303L727 309L737 305Z'),
   f(slate,'M532 440L848 226L743 347L818 440Z'),
   ground(deep,'M0 413L352 375L615 405L999 419L1200 335'),
   lights([688,169,6,p],[872,103,3,b],[938,55,7,p],[1137,195,3,b])
 ),'soft','jets'),

 scene('beyond','The last aperture','Der letzte Durchlass',
 'A ship exits the last of three narrowing rings where a dark cloud gives way to clear space.',
 'Ein Schiff passiert den letzten von drei enger werdenden Ringen am Rand einer dunklen Wolke.',
 stage(
   f(mist,'M0 440Q653 415 680 224C727 39 862 9 961 86Q816 66 842 190Q856 287 945 217L1200 58V125L816 440Z'),
   f(indigo,'M521 440Q718 336 708 215C715 43 894 50 924 192Q876 106 817 157L807 387L611 440Z'),
   t(818,248,e(violet,0,0,106,177)+e(slate,9,0,88,162)+e(deep,10,0,67,138),9),
   l(teal,'M731 352L1085 145M759 395L1087 150',2),
   f(p,'M771 358Q802 344 1080 145L825 391L807 401L809 387Z'),
   f(b,'M748 345L1088 145L745 365Z'),
   t(818,248,l(teal,'M-104 0A104 170 0 0 0 104 0',5),9),
   t(915,225,o(sea,0,0,77,132,16)+o(foam,0,0,69,126,2),12),
   t(995,177,o(indigo,0,0,45,91,15)+o(foam,0,0,37,85,2),12),
   layer(sail(1103,133,61,1.01),'shuttle'),
   ground(slate,'M0 440Q450 408 757 406Q941 399 1200 291'),
   ground(deep,'M0 419Q509 398 868 428Q1017 444 1200 336'),
   lights([703,134,6,b],[816,151,3,w],[1012,53,7,p],[1075,258,5,b],[1133,197,3,p])
 ),'glide','shuttle')
 ]],
['relay','Spacecraft','Raumfahrt',[
 scene('array','First contact','Erster Kontakt',
 'As the planet turns into the light, the two wings of a satellite catch the first blue reflection.',
 'Während sich der Planet ins Licht dreht, fangen die beiden Flügel des Satelliten den ersten blauen Reflex auf.',
 stage(
   ground(mist,'M0 357Q660 568 1200 42'),
   ground(sky,'M0 377Q631 569 1200 88'),
   ground(sea,'M0 395Q700 542 1200 114'),
   ground(b,'M0 420Q695 546 1200 127'),
   ground(slate,'M99 440Q710 539 1200 153'),
   f(violet,'M565 440Q847 408 1200 222V440Z'),
   f(sky,'M840 409Q931 364 1040 321L1020 358L921 384L948 384L884 403Z M1104 265L1200 209V231Z'),
   t(897,196,
    l(deep,'M-79 0H82',13)+
    rep(2,k=>t(0,0,
       f(deep,'M57 -47H222V47H57Z')+
       f(b,'M61 -43H218V43H61Z')+
       f(indigo,'M61 41L152 -43H218V-29L166 41Z')+
       l(foam,'M61 0H218M100 -43V43M139 -43V43M178 -43V43',2)+
       l(foam,'M66 -43H211',3),k*180))+
    f(deep,'M-42 -38H35L48 -27V40H-42Z')+f(p,'M-30 -30H36V29H-30Z')+
    l(foam,'M-21 -23V23M-8 -23V23',3)+
    f(slate,'M-28 47H29A31 24 0 0 1 -28 47')+l(deep,'M-25 46L0 87L26 46',4)+e(teal,0,85,6)+
    layer(star(189,-27,20)+lights([219,-42,7],[147,-13,4]),'sunrise'),-17,.88),
   l(foam,'M910 303Q935 319 959 291M896 317Q934 344 981 300',2),
   lights([657,129,7,p],[783,67,3,b],[996,77,5,p],[1184,213,3,w])
 ),'wink','sunrise'),

 scene('dish','Listening post','Horchposten',
 'A dish tilted into a cold violet sky catches the faint pulse of a single star above the pass.',
 'Hoch über dem Pass fängt eine schräg gestellte Schüssel das leise Signal eines einzelnen Sterns auf.',
 stage(
   ground(mist,'M0 337Q682 439 824 248T1200 149'),
   ground(sky,'M0 382Q477 344 809 313Q1059 309 1200 171'),
   f(orchid,'M613 123Q637 6 733 110Q811 214 957 220Q817 214 703 126Q650 74 613 123'),
   layer(star(705,95,24,p)+e(w,705,95,3)+
    t(705,95,l(b,'M47 -25Q68 0 47 25M83 -45Q120 0 83 45M117 -65Q168 0 117 65',3),32),'signal'),
   ground(indigo,'M0 419L513 378L660 263L732 323L823 299L907 330L1020 351L1117 245L1200 281'),
   f(foam,'M574 333L660 263L698 295L671 287L649 316L642 304L633 312Z'),
   f(slate,'M888 358L941 238L996 349Z'),
   l(p,'M903 337L942 270L981 337M927 286L960 316L923 338',6),
   t(954,240,
    f(deep,'M-117 -36Q-90 46 0 46Q90 46 117 -36Z')+
    f(violet,'M-117 -36Q-92 34 8 32L35 2Z')+
    e(b,0,-36,117,18)+e(sea,0,-40,106,12)+
    l(dark?indigo:slate,'M-83 -36L0 -143L84 -36M0 -138V-36',5)+e(deep,0,-144,11)+e(teal,-2,-147,6)+
    l(foam,'M-108 -31Q-24 -21 19 -29',2),-58),
   ground(slate,'M0 391L655 355L788 370L865 332L1014 332L1089 297L1200 252'),
   l(foam,'M871 332H1011',3),
   ground(deep,'M0 425L666 395L784 402L883 364L1062 358L1200 321'),
   lights([882,73,3,b],[1116,159,7,b],[1154,121,3,p])
 ),'pulse','signal'),

 scene('scope','Aperture','Objektiv',
 'From its orbit above a dark moon, a telescope traces a thin arc to a blue companion star.',
 'Im Orbit über einem dunklen Mond verfolgt ein Teleskop den Bogen zu einem blauen Begleitstern.',
 stage(
   f(mist,'M0 412Q556 423 775 215Q937 125 1200 115V336L671 440H0Z'),
   f(sky,'M0 437Q517 446 852 215Q922 187 1200 127V225Q941 175 619 440H0Z'),
   l(orchid,'M584 422Q933 80 1147 95',2),
   f(foam,'M917 202L1146 83L921 224Z'),
   layer(star(1146,83,22,b)+glow(1146,83,3)+star(1108,70,7,p),'target'),
   t(843,263,
    f(deep,'M-120 -36H-90V36H-120Z M-95 -53H34V53H-95Z')+
    f(slate,'M-83 -52H130V52H-83Z')+
    f(p,'M-78 -33H120V43H-78Z')+
    f(indigo,'M-80 -43H124V-24H-80Z')+
    l(foam,'M-66 -39H62M-46 -16H11',4)+
    f(b,'M9 -55H39V55H9Z')+
    f(deep,'M69 -57H130V57H69Z')+
    e(sea,132,0,19,57)+e(foam,135,0,14,49)+e(b,136,0,11,45)+e(deep,139,0,7,33)+
    f(slate,'M-53 -52V-69H-26V-52Z M-27 53H6V91H-27Z')+
    l(dark?indigo:deep,'M-12 -69H-119M-83 -50V-93',6)+
    l(foam,'M89 -42V38M99 -42V38',2),-28),
   ground(b,'M0 419Q476 454 676 423Q1007 432 1200 247'),
   ground(deep,'M0 430Q515 452 685 438Q1034 436 1200 269'),
   f(violet,'M936 440Q1046 422 1154 350L1200 413V440Z'),
   lights([676,161,7,b],[812,103,3,p],[959,117,5,b],[1037,270,5,p])
 ),'pulse','target'),

 scene('capsule','Last descent','Letzter Sinkflug',
 'A capsule on blue suspension lines sinks through a gap in the clouds towards the sea.',
 'An blauen Leinen sinkt die Kapsel durch eine Wolkenlücke zum Meer hinab.',
 stage(
   ground(mist,'M0 407Q687 387 780 218Q837 143 950 200Q1026 127 1200 150'),
   ground(sky,'M0 420Q670 358 778 285Q810 252 931 287Q1039 312 1200 197'),
   f(foam,'M564 293Q736 158 842 204L896 213L789 216L835 223L691 234Z M986 254L1047 229H1095L1200 195V240Z'),
   layer(t(933,154,
    l(b,'M-138 -4L-13 127M-84 -4L-10 127M-27 -4L-3 127M27 -4L3 127M84 -4L10 127M138 -4L13 127',2.2)+
    f(p,'M-138 -3C-124 -151 116 -162 138 -3Q116 -17 84 -3Q61 -18 27 -3Q0 -18 -27 -3Q-62 -18 -84 -3Q-111 -16 -138 -3')+
    f(b,'M-84 -3Q-76 -96 -9 -118Q-38 -78 -27 -3Q-62 -18 -84 -3M27 -3Q36 -81 0 -118Q68 -98 84 -3Q60 -18 27 -3')+
    l(foam,'M-102 -68Q-29 -148 63 -95',3)+
    f(deep,'M-14 120H14L27 151L18 163H-18L-27 151Z')+
    f(indigo,'M-20 148L-11 124H11L20 148Z')+l(foam,'M-18 152H18',4)+e(teal,0,135,6),10,.97),'descent'),
   ground(indigo,'M0 410L543 351L656 285L827 351L984 344L1109 305L1200 287'),
   ground(b,'M0 397L786 350H1200'),
   f(sky,'M653 440Q815 350 911 351L936 365L1021 357L1200 397V440Z'),
   glint(913,372,89),glint(951,389,126),glint(803,408,114,b),
   ground(deep,'M0 383L502 361L733 333L807 367L653 386L741 395L579 440H1065L1200 388'),
   lights([739,120,6,p],[1133,99,4,b])
 ),'sway','descent'),

 scene('pulse','The signal','Das Signal',
 'A beacon on a lonely ice pinnacle sends its first pulse through a cloud of drifting crystals.',
 'Von einer einsamen Eisspitze aus sendet eine Bake den ersten Impuls durch schwebende Kristalle.',
 stage(
   f(mist,'M108 440L885 120Q1054 193 1200 54V237L560 440Z'),
   f(sky,'M432 440L995 140L1200 205V307L677 440Z'),
   layer(rep(3,i=>t(932,168,l(i===1?p:b,'M-50 -43Q-83 0 -50 43M50 -43Q83 0 50 43',4-i),0,1+i*.7)),'radio'),
   f(slate,'M897 331L928 168H936L965 331H952L932 220L910 331Z'),
   l(dark?indigo:slate,'M907 311L932 170L956 311',3)+l(dark?p:violet,'M912 301L949 303L921 256H940L911 308M925 237L938 237L921 266',4),
   e(p,932,168,17),e(w,932,168,11),star(932,168,28,w),
   ground(indigo,'M0 420L564 371L701 263L769 334L927 351L1110 241L1200 321'),
   f(foam,'M692 271L701 263L731 299L710 290L684 323Z M1061 272L1110 241L1124 255L1096 256L1083 279Z'),
   ground(b,'M0 404L591 363L810 396L902 312H975L1003 363L1200 313'),
   ground(slate,'M0 426L775 404L902 312L977 312L1020 389L1200 353'),
   f(sky,'M775 404L902 312H975L947 327L892 330L873 372L853 365L819 385Z'),
   f(deep,'M815 440L915 347L923 430L965 345L1020 389L1200 366V440Z'),
   lights([607,259,8,p],[739,162,9,b],[887,66,3,p],[779,266,8,teal],[1084,103,7,b],[1128,192,3,p],[1151,78,6,p])
 ),'pulse','radio'),

 scene('wing','Light sail','Lichtsegel',
 'A sail bends away from a white star. The edge of the sail catches its light.',
 'Ein Sonnensegel wölbt sich von einem hellen Stern weg. Der Saum fängt sein Licht ein.',
 stage(
   f(mist,'M0 414Q755 418 1021 83L1200 45V309Q1021 282 627 440H0Z'),
   f(sky,'M0 431Q681 464 936 204L1200 65V164L745 440H0Z'),
   e(indigo,1118,98,62),e(p,1118,98,49),e(foam,1118,98,38),
   layer(f(foam,'M1120 98L828 283L829 336Z M1120 98L804 166L789 201Z')+star(1118,98,54),'wind'),
   l(b,'M1079 120L900 223M1048 104L867 145',1.8,'14 7'),
   f(slate,'M794 86Q816 219 711 378Q897 297 1064 322Q897 241 794 86'),
   f(p,'M796 95Q815 217 720 371L872 239Z'),
   f(b,'M872 239L720 371Q882 293 1053 318Z'),
   f(indigo,'M796 95L872 239L1053 318Q895 232 796 95'),
   l(foam,'M795 99L872 239L1042 314M872 239L726 365',3),
   l(deep,'M799 110L764 273L1038 317M764 273L719 367',3),
   t(764,273,f(deep,'M-25 -8H20V8H-25Z')+f(foam,'M-14 -5H8V-1H-14Z')+e(teal,15,0,3),-17),
   f(violet,'M646 440Q1011 403 1200 227V440Z'),
   f(deep,'M912 440Q1118 399 1200 345V440Z'),
   lights([693,141,7,b],[734,180,4,p],[1042,360,7],[1107,197,4,b])
 ),'soft','wind'),

 scene('ring','The orbital wheel','Das Orbitalrad',
 'A station casts its shadow across the sunlit arc of a planet. Its hub points to an elevator on the surface.',
 'Auf dem hellen Rand eines Planeten liegt der Schatten einer Raumstation. Ihre Nabe weist zum Aufzug an der Oberfläche.',
 stage(
   ground(mist,'M0 397Q626 465 1200 99'),
   ground(sky,'M0 422Q690 456 1200 162'),
   ground(b,'M0 438Q731 469 1200 218'),
   ground(sea,'M332 440Q954 422 1200 240'),
   f(indigo,'M576 440Q988 414 1200 265V440Z'),
   f(foam,'M737 405L896 388L928 362L975 358L995 362L1067 332L1144 315L1001 379L970 375L919 408L901 408L887 394Z'),
   t(1014,374,o(violet,0,0,120,15,7)+e(violet,0,0,20,7),-15),
   l(dark?indigo:deep,'M877 174L968 389M886 171L973 388',3),
   f(slate,'M953 392L954 363L976 358L992 384Z'),
   l(foam,'M961 376L974 372',3),
   t(866,162,
    o(deep,0,0,179,73,25)+o(violet,0,-6,179,73,16)+o(b,0,-13,178,70,6)+
    l(dark?violet:deep,'M-179 0H179M0 -74V74M-126 -51L126 51M-126 51L126 -51',7)+
    l(indigo,'M-179 -4H179M-126 -55L126 47M-126 47L126 -55',2)+
    f(deep,'M-21 -54H21V22H-21Z')+e(b,0,22,21,9)+e(p,0,-54,21,9)+e(foam,0,-55,13,6)+
    layer(l(w,'M-182 1A182 73 0 0 0 182 1',3,'5 15')+star(155,19,8,foam),'windows'),-20),
   lights([688,121,6,p],[764,74,3,b],[1079,163,6,b],[1107,71,4,p])
 ),'pulse','windows'),

 scene('lander','Tranquil ground','Stilles Land',
 'A four-footed lander casts a long shadow across a plain under a low blue sun.',
 'Auf der Ebene unter einer tiefen blauen Sonne wirft ein Landemodul einen langen Schatten.',
 stage(
   e(mist,1061,194,128),e(b,1061,194,102),e(foam,1061,194,88),
   ground(indigo,'M0 387L607 335L749 262L808 295L981 238L1051 260L1123 225L1200 231'),
   ground(sky,'M0 402L633 328L708 321L809 333L958 292L1200 286'),
   f(violet,'M334 440L781 352L940 352L702 405L825 432L715 440Z'),
   f(slate,'M396 440L843 330L963 341L701 396L759 400L561 440Z'),
   l(deep,'M852 266L961 358M945 266L822 315M831 268L765 356M942 270L1009 324',7),
   l(p,'M776 353L837 271M958 340L927 269M801 314L826 305L850 294',4),
   l(deep,'M747 356H781M946 358H976M813 316H838M997 324H1020',6),
   f(deep,'M801 277L822 230H952L971 278Z M827 221L845 146H923L945 221V250H827Z'),
   f(p,'M827 222L847 148H897L902 220V244H827Z'),
   f(indigo,'M847 148H923L943 209L899 216Z'),
   f(foam,'M855 159H899L907 185H856Z M906 159H920L928 182H913Z'),
   l(dark?indigo:deep,'M860 147V107M853 107H889M913 147V77',4),
   layer(e(teal,913,77,6)+star(913,77,11,w),'beacon'),
   l(foam,'M815 271H849M925 270H959',4),
   ground(deep,'M0 437L355 418L613 436L742 412L909 438L1126 353L1200 345'),
   lights([698,190,6,p],[785,113,3,b],[1125,68,6,b])
 ),'wink','beacon'),

 scene('cylinder','Twin laboratories','Zwillingslabore',
 'A low tunnel links two cylindrical laboratories sheltered by a ridge of blue ice.',
 'Ein flacher Tunnel verbindet zwei zylindrische Labore im Schutz eines blauen Eisgrats.',
 stage(
   f(mist,'M0 436Q715 396 894 120Q1054 261 1200 51V440Z'),
   e(p,932,111,59),e(g,944,84,59),
   ground(indigo,'M0 371L446 354L597 326L734 157L764 207L819 93L880 158L918 128L993 243L1109 168L1200 196'),
   f(sky,'M657 263L734 157L719 244L806 184L772 295L690 321Z M819 93L880 158L855 172L837 155L805 214Z M918 128L993 243L930 209L940 231L895 174Z'),
   ground(sea,'M0 418L699 338L828 294L1049 267L1200 202'),
   ground(sky,'M0 426L729 336L1049 290L1200 265'),
   f(deep,'M791 278L1040 269V306L791 322Z'),
   l(foam,'M858 286L972 282',3,'3 6'),
   t(803,259,
    f(slate,'M-62 -60H61V58H-62Z')+e(slate,0,58,62,20)+
    f(p,'M-7 -61H61V58Q36 79 -7 78Z')+
    e(deep,0,-60,62,20)+e(b,0,-64,51,13)+e(teal,0,-65,39,9)+
    l(foam,'M-62 -25Q-8 0 60 -25M-62 26Q-1 48 60 26',3)+l(deep,'M0 -64V-128',5)),
   t(1024,215,
    f(violet,'M-58 -88H58V72H-58Z')+e(violet,0,72,58,17)+
    f(deep,'M-58 -88H9V89Q-40 90 -58 72Z')+
    e(slate,0,-88,58,17)+e(b,0,-90,42,12)+e(foam,0,-91,30,7)+
    l(foam,'M-58 -47Q-1 -26 58 -47M-58 45Q0 68 58 45',3)),
   layer(l(foam,'M755 266Q800 285 851 266M976 213Q1025 232 1073 213',5,'9 8')+star(803,132,7,b),'lamps'),
   ground(violet,'M0 421L687 341L792 321L673 394L1001 336L1200 279'),
   ground(deep,'M0 396L603 370L735 413L975 387L1200 315'),
   lights([714,83,6,b],[1136,127,7,b],[895,84,3,p])
 ),'soft','lamps'),

 scene('buoy','Drift beacon','Treibende Bake',
 'A three-pronged relay buoy rides the upper edge of a drifting dust cloud.',
 'Eine Relaisboje mit drei Antennen gleitet am oberen Rand einer Staubwolke entlang.',
 stage(
   f(mist,'M0 385Q483 453 712 261C812 181 929 304 1200 65V268L835 440H0Z'),
   f(sky,'M0 393C462 454 705 303 771 278Q864 258 927 238Q1097 176 1200 88V440H0Z'),
   f(orchid,'M188 440Q787 314 877 307Q1080 233 1200 136V440Z'),
   f(p,'M412 440Q942 372 1200 169V279Q972 412 768 440Z'),
   t(969,224,
    l(dark?indigo:slate,'M-32 -30L-65 -124M0 -43V-168M28 -33L68 -119',6)+
    e(b,-65,-124,9)+e(p,0,-168,11)+e(b,68,-119,9)+
    f(deep,'M-66 -34L-20 -66H25L66 -34V30L21 80H-24L-66 30Z')+
    f(indigo,'M-43 -17L11 -52L51 -28L44 43L-11 62L-43 29Z')+
    e(slate,0,-33,66,16)+
    e(foam,0,-39,36,9)+
    e(slate,0,31,86,22)+e(b,0,24,86,22)+e(deep,0,19,73,17)+
    l(teal,'M-27 -6H23',3,'4 7')+
    layer(star(0,-168,17,w)+lights([-65,-124,7],[68,-119,7]),'signals'),-17,.93),
   f(sea,'M385 440Q827 395 949 312Q1101 202 1200 242V440Z'),
   f(slate,'M538 440Q902 353 1045 290Q1142 243 1200 275V440Z'),
   l(foam,'M707 376Q914 313 1032 284M959 371Q1077 310 1200 282',2),
   ground(deep,'M0 431Q741 472 1200 349'),
   lights([719,154,6,p],[811,194,4,b],[1074,102,6,p],[828,301,7],[1122,190,6],[1047,322,3])
 ),'pulse','signals')
 ]],
['places','Distant worlds','Ferne Welten',[
 scene('harbour','Blue hour in port','Blaue Stunde im Hafen',
 'The last ferry leaves the quay and turns into the light between two stepped harbour walls.',
 'Die letzte Fähre legt ab und dreht zwischen zwei gestuften Kaimauern ins Licht.',
 stage(
   e(mist,929,204,147),e(sky,929,204,121),e(b,929,204,104),
   f(foam,'M813 206L878 201L967 206L882 209Z M953 185L984 181L1058 182L996 185Z'),
   ground(indigo,'M0 395L558 349L629 301L730 253L844 298L914 268L948 282L1054 239L1200 210'),
   ground(violet,'M0 408L548 350L627 324L651 286V213H683V248H712V284H751V230H786V260H797V217H818V254H851V267H870V298H995V254H1011V221H1041V259H1060V193H1085V222H1200'),
   ground(slate,'M0 393L585 322H705V260H716V215L739 200L757 212V313H798V272H813V316H860V305H882V321H980V311H1032V265H1069V296H1114V135H1145V168H1200'),
   f(deep,'M1093 315V148L1110 111L1150 134V323Z M695 314V268L724 236L758 267V314Z'),
   l(foam,'M1102 155V253M1125 165V232M719 264V310M743 259V281M810 230V246',4,'5 10'),
   ground(sea,'M0 395L714 321H1200'),
   f(sky,'M662 440L913 321H961L1190 440Z'),
   f(b,'M896 321H965L925 334L973 336L909 345L968 352L925 357L976 362L884 407L943 364L871 346L920 341L884 333Z'),
   f(deep,'M0 373L626 326L804 329L855 342L575 418L0 439Z M1200 276L1072 310L1029 338L1164 387L1200 400Z'),
   f(slate,'M0 403L772 359L859 371L744 440H0Z M1032 440L1118 404L1200 409V440Z'),
   layer(glint(912,379,81,w)+glint(957,398,117,b)+glint(875,427,185,foam),'tide'),
   t(932,358,f(deep,'M-41 -11H42L29 0H-32Z M-23 -29H9L23 -9H-24Z')+
    l(foam,'M-18 -21H9',4,'4 4')+f(p,'M-11 -29V-44L10 -40L-10 -37Z')),
   lights([711,94,5,b],[792,137,3,p],[1040,50,5,p],[1186,83,3,b])
 ),'wash','tide'),

 scene('spheres','A city aloft','Stadt in der Schwebe',
 'Three inhabited spheres hang from slender mooring cables over a deep blue cleft.',
 'An schlanken Halteseilen schweben drei bewohnte Kugeln über einer blauen Spalte.',
 stage(
   ground(mist,'M0 410Q582 372 786 223Q828 182 922 203Q1078 254 1200 122'),
   ground(sky,'M0 398L626 330L775 311L870 359L1073 274L1200 268'),
   ground(indigo,'M0 387L624 303L678 286L872 395L967 341L1200 230'),
   f(b,'M791 440Q862 399 898 336Q921 391 1012 440Z'),
   l(dark?indigo:slate,'M708 331L754 210L800 365M794 359L959 122L1135 288M803 365L1077 262L1174 347M754 214Q904 271 960 122M962 134Q970 258 1079 259',2),
   t(951,134,
    e(p,0,0,92)+f(violet,'M-92 0A92 92 0 0 0 92 0Q-52 62 -92 0')+
    f(indigo,'M-85 -35Q-20 -104 57 -71Q-3 -124 -85 -35')+
    f(deep,'M-74 20V-10H-46V-1H-27V-39H0V-14H17V-30H35V-3H52V-9H74V20Z')+
    e(slate,0,19,109,15)+e(b,0,14,109,13)+l(foam,'M-94 15Q0 29 94 15',3,'9 6')+
    layer(star(-13,-44,7,w)+star(44,55,7,w),'windows')),
   t(755,204,e(b,0,0,50)+f(deep,'M-50 0A50 50 0 0 0 50 0Z')+e(sea,0,0,59,9)+l(w,'M-50 -2H48',2,'6 4')),
   t(1080,253,e(violet,0,0,40)+e(teal,0,2,47,7)+l(foam,'M-44 0H43',3,'5 4')),
   ground(slate,'M0 384L590 357L655 299L710 320L750 343L811 352L854 440H1028L1092 321L1141 270L1200 248'),
   ground(deep,'M0 418L724 372L799 407L817 440H1087L1122 359L1200 317'),
   lights([708,97,5,p],[839,81,3,b],[1133,146,7,b],[857,278,3,p])
 ),'pulse','windows'),

 scene('moon-arch','Through the arch','Durch den Bogen',
 'The arch of a wind-carved rock frames a low moon and the last of its reflection.',
 'Der vom Wind geschliffene Felsbogen rahmt den tief stehenden Mond und seinen letzten Widerschein.',
 stage(
   e(mist,920,239,153),e(p,920,239,98),e(rose,931,229,83),
   f(foam,'M850 204L923 225L867 231L910 252L848 236L827 231Z'),
   ground(indigo,'M0 368L604 322L871 251L1040 293L1200 227'),
   ground(sky,'M0 382L774 285H1200'),
   f(p,'M871 440L955 354L859 359L949 315L882 296L965 287L920 304L998 313L942 342L1024 355L974 440Z'),
   layer(glint(919,307,98)+glint(965,340,86)+glint(930,368,101,b)+glint(904,397,107),'ripples'),
   f(violet,'M0 440L0 367L575 341L679 289L747 157L807 101L899 74L1045 97L1090 176L1107 241L1200 272V440H1092L1041 377L1040 314L1012 265L1020 219L984 167L913 154L849 172L806 233L794 316L840 382L750 440Z'),
   f(slate,'M0 438L609 359L729 232L801 132L918 91L1045 97L1068 225L1200 316V440H1099L1049 370L1041 287L1027 258L1030 193L992 152L913 136L836 162L796 215L778 344L813 372L729 440Z'),
   f(sky,'M655 324L747 157L807 101L899 74L799 121L774 163L759 168L744 209Z'),
   f(deep,'M0 410L585 385L679 362L757 388L771 402L713 423L746 440H0Z M1058 349L1110 272L1200 226V440H982L1114 399L1094 374Z'),
   lights([677,171,8,b],[756,71,3,p],[1028,51,4,b],[1154,126,6,b],[871,222,6],[916,153,3])
 ),'wash','ripples'),

 scene('obelisk','The suspended stone','Der Schwebestein',
 'A crystal floats just above a circle of sand, casting a single long shadow across the dunes.',
 'Ein Kristall schwebt knapp über einem Kreis im Sand und wirft einen langen Schatten über die Dünen.',
 stage(
   f(mist,'M0 355Q472 424 751 243Q972 89 1200 188V440H0Z'),
   e(orchid,1019,198,120),e(p,1019,198,100),e(foam,1019,198,90),
   ground(sky,'M0 396Q388 357 592 388Q993 156 1200 277'),
   ground(sea,'M0 429Q479 387 835 303Q1066 234 1200 287'),
   ground(indigo,'M0 432Q778 424 893 335Q1066 265 1200 275'),
   f(violet,'M929 362L290 440H599Z'),
   e(slate,926,358,125,17),e(p,926,354,86,11),
   layer(o(foam,926,354,164,26,2)+o(foam,926,354,107,14,2)+star(926,350,13),'ripple'),
   f(deep,'M926 56L981 135L961 286L926 327L892 282L870 115Z'),
   f(b,'M926 56L919 135L926 327L892 282L870 115Z'),
   f(foam,'M926 56L870 115L919 135Z'),
   f(indigo,'M926 56L981 135H919Z'),
   f(violet,'M981 135L961 286L935 309L941 173Z'),
   l(teal,'M930 151L934 203M906 209L911 265',2),
   ground(slate,'M0 424Q439 413 610 441Q993 412 1200 365'),
   lights([739,132,6,b],[855,89,3,p],[1041,50,5,b],[1140,156,3,p],[812,223,6,w])
 ),'pulse','ripple'),

 scene('bridge','High crossing','Hoch über dem Grund',
 'A footbridge dips into a column of mist between two cliff towers. A single light is crossing.',
 'Ein Steg hängt zwischen zwei Felstürmen durch eine Nebelsäule. Ein einzelnes Licht überquert ihn.',
 stage(
   ground(mist,'M0 426L549 310L674 223L837 351L942 274L1007 267L1200 190'),
   f(sky,'M727 440Q875 372 897 227Q921 179 1018 162L1080 249L1200 242V440Z'),
   f(p,'M810 440Q912 301 920 271Q972 263 1021 254Q986 382 1118 440Z'),
   f(b,'M847 440Q941 338 949 275Q981 379 1038 440Z'),
   f(foam,'M868 440Q941 365 948 305Q956 378 980 440Z'),
   ground(indigo,'M0 410L589 327L677 221L720 236L796 315L884 440H1061L1068 249L1200 124'),
   ground(violet,'M0 373L581 343L637 298L664 173L732 141L819 227L773 346L852 440H1087L1036 244L1084 128L1143 112L1200 211'),
   f(slate,'M566 422L690 181L733 141L783 243L755 341L790 440H559Z M1042 322L1098 183L1150 170L1200 196V440H1121Z'),
   f(deep,'M700 250L705 90H748V250Z M1063 247V63H1110L1116 247Z'),
   f(p,'M705 90L727 52L748 90Z M1063 63L1085 25L1110 63Z'),
   l(sky,'M716 110V145M730 110V145M1075 89V133M1089 89V133',4),
   f(slate,'M664 236L735 214L785 263L801 310L716 335L604 321Z M1024 259L1086 183L1150 236L1171 309L1084 389Z'),
   l(dark?indigo:slate,'M730 147Q912 341 1085 122M730 170Q912 364 1085 145',4),
   l(deep,'M730 170Q912 364 1085 145',8),
   rep(21,i=>{const r=(i+1)/22,x=730+364*r-9*r*r,y=147+388*r-413*r*r
    return l(dark?indigo:slate,'M'+x+' '+y+'v23',2)}),
   l(foam,'M730 144Q912 338 1085 119',1.8),
   layer(glow(953,247,6,w)+star(953,247,15),'crossing'),
   ground(deep,'M0 398L591 341L659 240L776 303L810 440H1080L1128 377L1200 226'),
   lights([801,134,6,p],[951,57,3,b],[1023,99,5,b],[1144,55,3,p])
 ),'pulse','crossing'),

 scene('lighthouse','The watch','Leuchtfeuer',
 'On a sea cliff the light from a slender tower brushes both the far shore and a small sail.',
 'Das Licht eines schlanken Turms auf der Klippe streift das andere Ufer und ein kleines Segel.',
 stage(
   ground(mist,'M0 429Q647 362 784 228Q1051 99 1200 217'),
   e(sky,1042,202,105),e(p,1042,202,95),
   ground(indigo,'M0 363L534 359L698 279L775 335L979 299L1087 263L1200 247'),
   ground(b,'M0 383L690 331H1200'),
   f(sea,'M0 404L914 331L870 370L1085 385L1200 440H0Z'),
   f(foam,'M701 440L763 354L801 337L754 392L827 378L775 440Z'),
   layer(f(foam,'M1018 120L593 262L726 347L1020 132L1200 103V56Z'),'beam'),
   f(violet,'M904 340L929 273L1011 268L1200 218V440H992Z'),
   f(slate,'M879 345L966 275L1088 299L1200 235V440H1043L1027 386Z'),
   f(deep,'M974 310L1000 152H1038L1063 310Z M984 162V149H1053V162Z M994 145V104L1019 88L1044 104V145Z'),
   f(foam,'M979 280L1004 162H1016L1010 270Z M1001 111H1038V139H1001Z'),
   l(b,'M990 206L1046 200M984 244L1051 237',10),
   star(1018,124,23),
   ground(deep,'M0 424L480 401L783 440H964L1110 403L973 378L1058 356L1134 317L1200 305'),
   t(741,349,f(deep,'M-41 -7H38L18 3H-25Z M4 -55V-12H-27Z')+f(foam,'M10 -44V-12H28Z')),
   glint(729,364,42,w),glint(915,387,109,w),glint(659,391,79,sky),
   lights([736,123,7,b],[784,150,3,p],[1096,55,6,b])
 ),'soft','beam'),

 scene('domes','The ridge observatories','Sternwarten am Grat',
 'Three observatories share the stepped slope of a snowy ridge and point at the same star.',
 'Drei Sternwarten auf einem verschneiten Grat haben denselben Stern im Blick.',
 stage(
   ground(mist,'M0 390L609 333L689 144L716 184L799 125L870 187L1099 267L1200 248'),
   ground(sky,'M0 420L553 342L732 177L797 255L864 223L932 269L1200 209'),
   f(foam,'M652 251L732 177L770 222L726 204L701 237L702 218Z'),
   layer(star(980,57,21,b)+glow(980,57,4),'star'),
   ground(indigo,'M0 402L780 320L1055 214L1200 192'),
   ground(slate,'M0 399L598 359H770L847 291H999L1034 230H1200'),
   f(foam,'M516 369L591 345H775L842 281L995 280L1033 222H1200L1120 237H1040L1001 298L863 293L791 365Z'),
   t(708,346,f(violet,'M-54 0V-52A54 54 0 0 1 54 -52V0Z')+f(foam,'M-54 -52A54 54 0 0 1 0 -106Q-39 -83 -26 -51Z')+
    l(dark?indigo:deep,'M0 -63L79 -132',13)+l(teal,'M73 -138L84 -125',4)+l(foam,'M-44 -28H44',5,'10 8'),0,.79),
   t(919,282,f(deep,'M-72 0V-49A72 72 0 0 1 72 -49V0Z')+f(b,'M-72 -51A72 72 0 0 1 72 -51Z')+
    f(foam,'M-72 -51A72 72 0 0 1 7 -121Q-25 -92 -29 -51Z')+
    l(dark?indigo:slate,'M5 -71L38 -162',18)+l(teal,'M29 -168L47 -158',5)+l(foam,'M-55 -24H55',6,'11 8')),
   t(1104,222,f(violet,'M-46 0V-41A46 46 0 0 1 46 -41V0Z')+f(sky,'M-46 -41A46 46 0 0 1 0 -87Q-14 -64 -10 -41Z')+
    l(dark?indigo:deep,'M0 -54L-69 -111',12)+l(teal,'M-75 -106L-65 -118',4)+l(foam,'M-33 -20H33',4,'9 6')),
   f(b,'M717 440L1035 308L1113 279L950 393L977 387L830 440Z'),
   ground(deep,'M0 405Q626 468 1200 331'),
   lights([836,86,6,p],[880,56,4,b],[1116,50,6,p])
 ),'wink','star'),

 scene('ruins','The last colonnade','Der letzte Säulengang',
 'Two moons slip through gaps in a colonnade. Broken blocks lie in the violet sand.',
 'Zwei Monde stehen in den Lücken eines Säulengangs. Im violetten Sand liegen zerbrochene Blöcke.',
 stage(
   ground(mist,'M0 420Q695 396 878 231Q1068 84 1200 146'),
   e(p,955,192,87),e(orchid,963,210,68),
   e(b,782,159,38),e(foam,774,150,29),
   ground(sky,'M0 443Q710 318 891 293Q1128 209 1200 270'),
   ground(indigo,'M0 378Q519 349 927 323Q1044 275 1200 271'),
   f(violet,'M580 440L860 310L892 310L728 440Z M779 440L1067 312H1106L914 440Z'),
   f(slate,'M846 312L851 126H892L898 312Z M1041 312L1047 126H1096L1101 312Z M654 337V196L671 199L680 207L691 194V337Z'),
   f(deep,'M827 124V90L877 83L903 88L934 79L1106 80L1119 124Z M836 146V121H900V146Z M1034 146V121H1110V146Z'),
   f(indigo,'M828 103L936 85L1108 90L1105 105Z M851 146H862V304H846Z M1045 146H1059V300H1041Z'),
   l(foam,'M864 150V272M1058 150V259M657 209V306',2),
   t(754,331,f(slate,'M-56 -19H57V23H-56Z')+f(orchid,'M-56 -19H57V-10H-56Z')+e(deep,55,1,7,21),-14),
   f(deep,'M805 332L821 302H1127V332Z M815 356L832 328H1096L1182 366Z'),
   ground(slate,'M0 390Q688 326 737 375Q940 408 1200 312'),
   ground(deep,'M0 422L536 380L930 440H1123L1167 394L1200 369'),
   layer(lights([929,142,8],[904,181,4],[1006,219,6],[987,188,3]),'dust'),
   lights([713,109,7,p],[780,65,3,b],[1156,69,6,b])
 ),'drift','dust'),

 scene('helix','The spiral stair','Die Wendeltreppe',
 'A spiral stair rises from the shore towards a point of light. Its last turn repeats in the bay.',
 'Eine Wendeltreppe führt vom Ufer zu einem Lichtpunkt. Im Wasser wiederholt sich ihre letzte Windung.',
 stage(
   ground(mist,'M0 412Q569 412 708 273C766 211 957 308 1200 53'),
   f(sky,'M299 440Q727 344 819 234Q976 204 1200 129V440Z'),
   e(p,971,209,102),
   ground(indigo,'M0 418L714 310L878 337L1042 281L1200 250'),
   f(slate,'M966 61L1027 338H881Z'),
   f(violet,'M966 61L954 338H881Z'),
   t(967,96,rep(4,i=>t(-i*4,i*54,
    f(deep,'M-46 -10Q-67 4 21 18Q77 26 48 53L38 39Q50 22 -21 19Q-68 17 -46 -10Z')+
    f(b,'M-46 -10Q-42 -24 17 -23L19 -15Q-55 -10 -40 5Z')+
    f(foam,'M-46 -10Q-54 0 21 10Q75 16 48 38Q57 22 17 20Q-63 13 -46 -10'),-5,.7+i*.42))),
   layer(star(966,55,15,b)+e(foam,966,55,3),'summit'),
   ground(slate,'M0 379L665 331L838 348L923 322H1077L1200 268'),
   ground(sea,'M0 402L690 356H1200'),
   f(p,'M922 356H1057L997 368L1055 373L946 387L1001 399L917 440L961 404L889 383L1009 376Z'),
   glint(988,366,112),glint(960,382,95),glint(980,398,69),glint(926,417,123,sky),
   ground(deep,'M0 405L653 361L775 377L701 401L898 440H1104L1030 414L1200 369'),
   lights([796,154,6,p],[742,212,3,b],[1103,94,9,b],[1164,55,3,p])
 ),'pulse','summit'),

 scene('island','An island adrift','Treibende Insel',
 'A narrow stream leaves a floating island and breaks into drops before it reaches the valley.',
 'Ein schmaler Bach fällt über den Rand einer schwebenden Insel und zerstäubt hoch über dem Tal.',
 stage(
   ground(mist,'M0 417Q643 369 695 254C826 120 971 174 1200 122'),
   e(orchid,1016,144,102),e(p,1016,144,87),
   f(sky,'M215 440Q794 342 864 303T1200 166V440Z'),
   ground(indigo,'M0 391L626 358L715 296L818 366L978 394L1107 284L1200 273'),
   f(slate,'M743 216L849 266L869 310L905 292L977 351L1040 254L1100 185Z'),
   f(violet,'M829 211L863 280L933 241L977 351L996 229Z'),
   f(deep,'M907 254L943 218L977 351L931 312Z M1023 207L1089 196L1024 263Z'),
   f(b,'M743 216L842 174L928 158L1100 185L1074 208L952 224L840 231Z'),
   f(teal,'M821 197L964 166L1046 178L1009 190Z'),
   f(foam,'M983 170Q964 190 931 198L978 208L885 224L872 258L878 315L864 285L860 228L922 208L882 198Z'),
   fir(823,201,87,dark?violet:slate),fir(854,196,126,dark?indigo:deep),fir(875,198,74,dark?violet:slate),
   fir(1034,191,91),fir(1055,189,63,deep),
   layer(lights([871,322,3],[879,335,5],[867,359,3],[888,369,3],[850,385,5]),'spray'),
   f(violet,'M731 277L766 285L742 319L713 292Z M1058 265L1086 243L1114 254L1082 300Z'),
   ground(slate,'M0 387L559 345L759 380L871 409L1104 365L1200 311'),
   ground(deep,'M0 438L495 364L733 416L846 440H938L1200 368'),
   lights([703,175,8,b],[760,114,4,p],[1114,72,5,b],[965,88,7])
 ),'rise','spray')
 ]]

]}
