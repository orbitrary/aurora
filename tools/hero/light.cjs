// An illuminated field, a sky of suns and a lunar calendar.
// All coordinates belong to the full 1200 × 440 frame.
const ink=require('./glow-ink.cjs')
module.exports=art=>{
 const {deep,slate,violet,indigo,sky,mist,foam,sea,teal,orchid,rose,dark,wash,stage,glow,star,lights,ground,sail,glint,fir,glowline,
   p,b,w,n,g,e,f,t,l,sp,o,layer,rep,scene}=ink(art)
 return [
 ['veil','Nebulae','Nebel',[
 scene('lagoon','Starlight lagoon','Sternenlagune',
 'The two lips of a violet nebula close around a star whose reflection crosses the shallows.',
 'Die Arme eines violetten Nebels umschließen einen Stern. Sein Licht zieht eine Spur durch die Lagune.',
 stage(
   ground(mist,'M0 378C492 396 681 275 744 180C869 -7 1061 215 1200 41'),
   f(sky,'M448 359C708 310 710 98 889 82C994 72 1069 106 1200 6C1100 131 1034 131 940 136C770 142 827 315 448 359'),
   f(indigo,'M409 374C770 315 709 139 897 121C1022 109 1051 193 1114 122C1037 235 975 124 864 187S791 340 409 374'),
   f(p,'M651 320C811 253 749 144 948 148C832 159 878 273 976 237Q889 305 851 221C809 279 775 299 651 320'),
   f(b,'M846 204C851 321 1026 278 1010 213C987 118 1149 192 1200 85V199C1103 150 1098 243 1009 284C917 329 846 268 846 204'),
   l(w,'M582 344Q733 313 784 204M959 275C1073 227 979 185 1087 167',2),
   layer(glow(921,209,8)+star(921,209,39)+lights([825,134,8],[1034,216,5],[1117,167,11]),'heart'),
   lights([694,121,7,b],[722,162,2,p],[1086,70,2,p]),
   ground(sea,'M0 398L547 368L833 318L893 305L1044 305L1167 297L1200 290'),
   f(foam,'M889 305H1008L934 310L969 314L877 320L946 323L851 331L905 333L782 357L853 331L805 330L889 317L865 313Z'),
   layer(glint(903,327,68,p)+glint(784,358,120,w)+glint(745,375,70,foam),'reflection'),
   ground(slate,'M0 389L512 358L737 328L838 315L717 345L689 350L713 352L489 393L870 396L1121 334L1052 328L1200 252'),
   ground(deep,'M0 409L316 387L564 410L816 415L1200 358')
 ),'pulse','heart'),

 scene('rosette','The rosette','Sternenrose',
 'A cold river reaches into a nebula, where whorls of gas wind towards four young stars.',
 'Wo der blaue Strom in den Nebel mündet, winden sich Gaswirbel um vier junge Sterne.',
 stage(
   ground(mist,'M0 427C558 417 761 247 778 191C856 -55 1159 188 1200 92'),
   f(sky,'M107 435C812 397 689 134 894 99C1102 63 1162 315 928 274C1098 239 947 70 853 199C742 351 608 448 107 435'),
   f(orchid,'M596 440C814 359 727 151 965 132C816 170 875 375 1176 209C1121 395 837 302 844 240C782 393 770 404 596 440'),
   t(958,211,rep(7,m=>t(0,0,f([dark?indigo:violet,b,p,indigo,sea,p,violet][m],
    'M-19 -15Q-45 -43 -21 -86C13 -140 102 -134 92 -188Q140 -100 44 -92Q7 -85 -6 -21')+
    l(foam,'M-27 -43Q-29 -88 32 -98',2),m*360/7,[1,.83,1.12,.78,.94,.75,.9][m])),16),
   layer(lights([961,203,22],[937,221,6],[969,231,3],[980,198,3]),'cluster'),
   f(violet,'M502 442C850 370 780 552 1200 245V446Z'),
   f(deep,'M680 443Q981 431 1200 319V443Z'),
   lights([630,193,7,b],[742,143,3,p],[1128,80,2,b],[1066,324,9],[1135,384,3])
 ),'pulse','cluster'),

 scene('filament','Silken filament','Seidenfaden',
 'Two ribbons cross in front of a chain of small stars and separate at a bright blue knot.',
 'Zwei Bänder kreuzen eine Kette kleiner Sterne und trennen sich an einem blauen Knoten.',
 stage(
   f(mist,'M0 379C642 456 764 -98 1200 193C780 14 766 536 0 427Z'),
   f(sky,'M297 390C848 355 754 56 1200 130V254C893 17 917 325 297 390'),
   f(b,'M143 403C727 444 835 237 913 195C1020 131 1103 146 1200 117C1124 173 1011 152 924 214C795 298 659 496 143 403'),
   f(p,'M583 307C776 121 864 158 924 196C1049 282 1120 80 1200 72C1105 184 1079 342 920 208Q760 109 583 307'),
   f(violet,'M600 345Q744 283 878 228Q1057 157 1200 243V260Q1022 167 865 252Q726 320 600 345'),
   glowline(foam,'M366 397Q677 394 878 238Q1008 139 1140 176',2),
   layer(lights([717,319,7],[761,305,2],[793,283,3],[853,250,10],[902,221,3],[948,202,18],[971,192,3],[1010,182,6],[1071,171,2]),'chain'),
   lights([696,131,3,p],[793,95,6,b],[1027,324,11,p],[1119,270,3,b]),
   f(indigo,'M356 440Q677 437 874 325Q735 419 601 440Z')
 ),'wink','chain'),

 scene('plume','Polar plume','Polarwirbel',
 'A double star colours the folds of a polar curtain above a frozen inlet.',
 'Ein Doppelstern färbt die Falten eines Polarlichts über einer zugefrorenen Bucht.',
 stage(
   f(mist,'M439 365Q995 276 886 0H1200Q950 228 1152 342Z'),
   f(sky,'M483 365Q895 264 910 107Q956 189 941 209Q1082 113 1056 0H1173Q1016 217 1186 276Q946 204 919 237Z'),
   f(sea,'M666 321Q941 223 858 63Q958 172 928 234C1048 164 1126 78 1110 0H1162Q1103 200 960 246Z'),
   f(p,'M764 322C1047 240 782 196 995 0H1081C841 173 1078 234 764 322'),
   f(b,'M889 272C996 205 845 99 1001 64C874 150 1028 185 889 272'),
   layer(glowline(foam,'M652 337Q973 249 926 165Q897 94 998 39',3)+
    f(teal,'M710 325Q1031 199 1106 98Q1046 207 710 325'),'veil'),
   lights([973,161,22],[997,140,11],[889,99,4],[770,177,7,p],[724,223,2,b]),
   ground(indigo,'M0 400L561 376L706 316L748 335L865 305L956 343L1044 280L1071 292L1111 248L1200 215'),
   ground(slate,'M0 379L563 391L740 346L905 353L1006 335L1200 283'),
   f(sky,'M705 440L913 351H984L913 370L962 372L866 405L958 440Z'),
   f(foam,'M888 357L929 352L846 386L884 381L749 439L761 418Z'),
   ground(deep,'M0 409L616 396L772 375L607 415L621 440H1043L950 411L1092 388L1049 377L1200 359')
 ),'soft','veil'),

 scene('jelly','Drifting bell','Treibende Glocke',
 'A bell of blue gas catches the stellar wind, leaving fine luminous threads across the sky.',
 'Der Sternwind erfasst eine blaue Gasglocke und zieht leuchtende Fäden hinter ihr her.',
 stage(
   ground(mist,'M0 407C768 421 720 336 914 152Q1061 7 1200 101'),
   f(sky,'M0 440C744 430 660 351 889 220Q746 350 902 284C738 437 520 440 0 440'),
   f(orchid,'M394 440C907 327 696 212 974 184Q820 232 812 310Q710 374 394 440'),
   f(sea,'M541 440Q811 365 813 301Q834 234 1011 211C790 279 957 402 541 440'),
   l(b,'M552 389C845 295 674 260 948 158M720 429Q904 399 918 276',3),
   l(w,'M483 440C791 338 680 280 954 194M699 414C819 385 815 254 991 223',2),
   t(977,175,
    e(violet,0,9,142,36)+e(b,0,13,113,22)+e(teal,5,11,82,12)+
    f(p,'M-145 10C-127 -163 101 -167 143 10Q-4 -28 -145 10')+
    f(indigo,'M-137 5C-109 -146 33 -127 70 -98Q-25 -128 -50 -9Z')+
    l(foam,'M-111 -37Q-83 -97 -14 -108',3)+star(76,-33,17),37),
   layer(lights([916,202,14],[939,249,3],[831,279,7],[857,341,3],[773,382,7],[679,394,2]),'dust'),
   lights([1120,92,4,b],[1135,288,6,p],[749,169,6,b],[834,112,3,p]),
   f(violet,'M1200 316Q1076 409 858 443H1200Z')
 ),'drift','dust'),

 scene('tunnel','Blue corridor','Blauer Korridor',
 'Veins of ice trace the inside of a passage that opens on a single star.',
 'Eisadern folgen der Wölbung eines Tunnels. An seinem Ende steht ein einzelner Stern.',
 stage(
   ground(mist,'M0 419C829 396 569 83 937 58Q1099 47 1200 5'),
   ground(sky,'M0 440C853 423 614 142 900 106Q1121 81 1200 39'),
   ground(sea,'M317 444C887 408 736 167 915 142Q1090 113 1200 84'),
   ground(b,'M491 449C850 387 778 195 947 172Q1115 154 1200 103'),
   ground(violet,'M572 440C895 381 809 234 940 214Q1111 186 1200 145'),
   ground(slate,'M645 440C947 336 852 280 990 245Q1113 214 1200 197'),
   f(deep,'M688 440Q882 373 958 286Q1164 209 1200 212V440Z'),
   f(p,'M772 440L919 326L999 282L952 322L1177 223L903 369L871 387L1200 293L843 440Z'),
   l(foam,'M731 254L800 230L836 206L846 208L921 167M1081 154L1109 139L1146 130L1200 100',2),
   layer(glow(981,279,8)+star(981,279,31),'gate'),
   lights([820,101,5,b],[714,182,2,p],[884,276,6],[1127,363,6],[1039,248,3])
 ),'pulse','gate'),

 scene('horsehead','Dark pillar','Dunkle Säule',
 'A column of dust curls across the rim of a blue star and dissolves into smaller ridges.',
 'Eine Staubsäule schiebt sich vor den Rand eines blauen Sterns und löst sich in kleinere Grate auf.',
 stage(
   e(mist,949,211,167),e(sky,949,211,136),e(b,949,211,124),e(foam,949,211,109),
   f(orchid,'M632 405Q868 111 896 296C923 431 1085 164 1200 157V440H632Z'),
   ground(p,'M0 401Q571 433 804 258C878 204 969 341 1066 248Q1130 178 1200 179'),
   f(slate,'M323 440C754 393 780 311 809 262C836 212 892 246 886 178Q889 113 969 127L985 113L986 138L1001 146L1017 179L1005 191L960 181Q946 208 994 256Q1046 340 1174 336V440Z'),
   f(deep,'M552 440Q788 385 824 300Q841 253 882 242Q909 229 914 198Q908 272 984 303L1084 389L1200 352V440Z'),
   l(violet,'M709 399C950 308 825 255 939 252',4),
   f(slate,'M985 440Q1157 379 1148 304Q1151 251 1200 243V440Z'),
   layer(lights([1009,144,6,foam],[996,114,3],[1053,222,10,w],[1089,199,3,w]),'embers'),
   lights([658,288,6,p],[800,90,3,b],[1134,101,7,p],[881,306,4,indigo])
 ),'pulse','embers'),

 scene('bow','Double bow','Doppelbogen',
 'Two opposing shock fronts meet in a bright seam above a sharp ridge.',
 'Über einem scharfen Grat treffen zwei Stoßfronten in einer hellen Naht aufeinander.',
 stage(
   f(mist,'M128 440C637 441 625 202 893 207C823 132 1061 6 1200 65V333Q1013 300 886 244Q698 385 399 440Z'),
   f(sky,'M541 440C831 297 682 158 913 224Q1021 25 1200 98Q993 81 944 239Q812 208 773 344Z'),
   f(p,'M642 333Q691 104 910 222Q754 180 642 333M914 226Q1034 66 1200 183Q1067 131 914 226'),
   f(b,'M621 272Q747 30 917 222Q762 96 621 272M917 222Q1081 13 1200 119Q1067 53 917 222'),
   layer(star(917,222,41)+glow(917,222,10)+l(foam,'M917 175V296',2),'spark'),
   ground(indigo,'M0 386Q533 415 736 313L829 344L916 281L981 337L1066 265L1200 311'),
   ground(slate,'M0 432L440 397L735 346L792 358L916 281L973 354L1200 270'),
   f(foam,'M916 281L910 305L866 315L893 301L901 298Z'),
   ground(deep,'M0 413L611 394L824 412L1022 359L1200 355'),
   lights([810,89,6,p],[1035,111,3,b],[711,229,4],[1155,160,6])
 ),'pulse','spark'),

 scene('beacon','Luminous cloud','Leuchtnebel',
 'A star sends a ray across the valley, lighting one face of every pillar.',
 'Ein Stern schickt Licht durch das Tal und beleuchtet an jedem Felsen nur eine Seite.',
 stage(
   ground(mist,'M0 373Q614 443 749 236T1046 95Q1134 125 1200 18'),
   ground(indigo,'M0 417Q691 420 773 259C832 158 979 253 1200 99'),
   f(p,'M720 379C953 292 828 135 1043 104Q963 148 941 244Q906 339 720 379'),
   f(b,'M823 305C996 229 999 52 1200 56Q1094 81 1041 194Q997 265 823 305'),
   f(sky,'M549 421L1016 143L767 438H550Z'),
   f(foam,'M649 433L1016 143L720 420Z'),
   layer(star(1016,143,31)+glow(1016,143,9),'core'),
   f(violet,'M765 383L777 261L803 251L841 349L850 440H701Z M931 390L973 239L1006 225L1025 361Z'),
   f(foam,'M777 261L803 251L822 299L799 268L790 293Z M973 239L1006 225L972 310Z'),
   ground(slate,'M0 393L511 360L673 383L875 337L907 273L937 254L961 354L1121 307L1144 166L1200 130'),
   f(sky,'M907 273L937 254L945 287L930 278L922 303L900 300Z'),
   ground(deep,'M0 424L631 403L769 371L934 435L1200 268'),
   lights([796,143,6,b],[1154,79,6,p],[859,232,3,w],[718,212,2,p])
 ),'soft','core'),

 scene('iris','The iris','Die Iris',
 'Slender streams of dust wrap around a hollow blue centre and spill into space.',
 'Schmale Staubbänder umschließen einen hohlen blauen Kern und strömen ins All hinaus.',
 stage(
   f(mist,'M0 434C777 389 646 66 962 64Q1129 64 1200 12V311C1084 265 997 407 892 345Q703 264 406 438Z'),
   f(sky,'M294 440C744 360 787 95 959 82C1101 77 1156 279 1200 266V377Q1091 340 1008 355C808 408 789 206 726 271Q509 433 294 440'),
   t(951,213,
    e(violet,0,0,136,135)+rep(16,i=>t(0,0,f([p,b,indigo,sea][i%4],'M-13 -50Q-69 -131 33 -143Q-38 -116 7 -48Z'),i*22.5))+
    e(b,0,0,69)+e(foam,0,0,61)+e(deep,0,0,54)+e(slate,9,-7,43),-16),
   f(b,'M928 81Q1136 26 1200 76V105C1063 37 985 76 928 81'),
   f(indigo,'M549 441C847 420 773 220 839 168Q788 253 849 306Q790 408 549 441'),
   f(orchid,'M620 440Q725 417 871 320Q994 398 1200 278V352C897 424 1031 296 620 440'),
   l(w,'M706 331Q875 453 1172 262M637 369C811 288 727 59 1030 76',2),
   layer(star(924,199,11)+lights([953,231,3],[981,218,2],[941,182,2]),'inner'),
   lights([782,229,8],[1135,313,6],[677,162,6,b],[1073,58,3,p])
 ),'pulse','inner')
 ]],
['radiance','Starlight','Sternenlicht',[
 scene('nova','First light','Erstes Licht',
 'The first ray of a nova passes through a cleft in the rock and crosses the valley floor.',
 'Ein erster Strahl der Nova fällt durch eine Felsspalte und streift den Talboden.',
 stage(
   e(mist,897,198,135),e(sky,897,198,119),e(indigo,897,198,102),e(b,897,198,87),
   f(foam,'M772 205L862 190L897 110L908 183L1150 194L910 206L889 329L882 208Z'),
   layer(glow(897,198,29)+star(897,198,68),'dawn'),
   ground(p,'M0 380L538 360L666 280L792 239L886 253L1035 195L1144 258L1200 210'),
   ground(slate,'M0 364L582 336L703 214L763 193L795 131L839 160L861 265L900 287L942 250L971 116L1021 77L1050 90L1094 173L1200 110'),
   f(indigo,'M795 131L839 160L861 265L900 287L845 273L839 227L827 238Z M971 116L1021 77L990 122L978 188L963 208L942 250Z'),
   f(sky,'M899 277L1042 404L474 440L885 281Z'),
   f(foam,'M900 278L926 391L745 425L878 294Z'),
   ground(deep,'M0 397L649 312L788 319L837 361L701 385L806 405L661 440H876L1144 372L1038 365L1021 295L1200 220'),
   layer(lights([715,132,7,b],[783,74,3,p],[1123,72,5,p],[1166,105,2,b]),'sky')
 ),'pulse','dawn'),

 scene('binary','Binary star','Doppelstern',
 'A bridge of glowing gas curls between a blue star and a violet companion.',
 'Ein Steg aus glühendem Gas windet sich zwischen einem blauen und einem violetten Stern.',
 stage(
   f(mist,'M0 441C582 405 677 142 827 184Q889 106 1200 66Q1035 115 990 271Q895 406 762 366Q613 349 519 445Z'),
   f(orchid,'M396 440C773 368 632 159 842 191C718 179 799 449 1030 258Q959 419 801 337Q733 306 678 380Z'),
   f(sky,'M849 184Q1147 251 1200 7V84C1112 205 1140 324 986 279Q1141 224 849 184'),
   t(917,217,o(sea,0,0,236,107,1.7),-27),
   f(violet,'M714 320Q711 96 904 198C1078 289 1117 190 1128 116Q1135 339 932 230Q769 141 714 320'),
   e(p,812,259,71),e(rose,812,259,59),e(w,812,259,45),
   e(b,1015,168,88),e(teal,1015,168,68),e(foam,1015,168,59),
   f(sea,'M758 303C913 384 889 64 1050 97C908 18 928 314 758 303'),
   glowline(w,'M771 305C943 341 857 33 1042 95',2),
   layer(star(826,258,29)+star(1008,155,47)+star(922,210,9),'cores'),
   lights([629,222,6,b],[756,112,3,p],[1104,296,7,p],[1068,336,3,b],[1143,199,3,w])
 ),'pulse','cores'),

 scene('flare','Solar flare','Sonneneruption',
 'A wide loop of incandescent gas rises and folds back into the edge of a star.',
 'Eine breite Schleife aus glühendem Gas steigt auf und taucht wieder in den Stern ein.',
 stage(
   ground(mist,'M0 440Q596 414 897 199Q1024 113 1200 28'),
   ground(sky,'M257 446Q731 373 984 189Q1089 128 1200 117'),
   f(p,'M708 351C576 49 1037 -33 1034 183Q1019 91 875 116Q689 160 778 314Z'),
   f(b,'M763 309C663 133 980 120 934 42Q983 71 893 130Q717 169 804 301Z'),
   f(orchid,'M833 281C792 218 809 172 940 131Q812 208 893 241Z'),
   layer(l(foam,'M748 273C704 158 875 116 904 112M800 132Q871 71 969 114',3)+
    lights([682,190,6,p],[735,90,7,b],[794,83,4,p],[1040,135,7],[1016,91,3,p]),'sparks'),
   ground(foam,'M0 428C542 419 680 299 834 238Q1050 134 1200 141'),
   ground(indigo,'M0 439C534 424 762 317 850 250Q992 173 1200 152'),
   ground(violet,'M178 447Q624 420 876 270Q1072 162 1200 183'),
   f(p,'M647 428Q897 272 1090 228Q951 272 962 294Q781 335 647 428M1019 382Q1089 312 1200 264V296Z'),
   f(slate,'M735 441Q944 327 1200 310Q1077 341 936 441Z M1143 440L1200 381V440Z'),
   l(foam,'M557 387Q695 347 749 321M1069 215Q1133 194 1176 197',2)
 ),'rise','sparks'),

 scene('pulsar','Pulsar','Pulsar',
 'A narrow pair of blue jets pierces the edge of a tilted dust disc.',
 'Zwei schmale blaue Strahlen durchdringen den Rand einer schrägen Staubscheibe.',
 stage(
   f(mist,'M81 440L954 163Q1068 113 1200 47V251Q1110 159 970 211L470 440Z'),
   f(sky,'M214 440Q612 324 912 205Q874 125 817 0H908L954 185L1184 440H1084L927 238L478 440Z'),
   t(939,207,
    e(indigo,0,0,288,62)+e(p,0,-12,251,44)+e(violet,0,-9,197,36)+
    e(deep,0,-6,111,29)+o(foam,0,0,316,77,1.5)+
    f(b,'M-49 -263L-9 -32Q-128 -91 -49 -18L-8 0L-26 289L27 292L9 16Q139 75 29 -15L8 -21L44 -240Z')+
    l(teal,'M-18 -229L-4 -37Q-130 -103 -36 -21M15 224L4 33Q134 95 56 24',4)+
    layer(f(w,'M0 -258L6 -11L40 0L5 11L0 273L-6 10L-42 0L-6 -9Z')+glow(0,0,14),'poles')+
    l(foam,'M-288 0A288 62 0 0 0 288 0M-221 4A221 45 0 0 0 -18 50',2),-25),
   lights([747,129,6,p],[791,93,3,b],[1068,312,8,p],[1112,329,2,b],[750,303,7,w])
 ),'pulse','poles'),

 scene('spark','Star cluster','Sternhaufen',
 'A constellation is mirrored in patches of meltwater on a long ice shelf.',
 'Die Sterne eines Haufens spiegeln sich in den Schmelzwasserrinnen einer Eisplatte.',
 stage(
   ground(mist,'M0 368Q581 383 696 222Q792 102 947 135Q1069 173 1200 57'),
   ground(sky,'M0 374Q669 403 758 199Q998 238 1200 86'),
   ground(indigo,'M0 394Q739 349 853 172Q981 71 1200 197'),
   f(violet,'M692 351Q853 77 1037 147T1200 95V341Z'),
   f(p,'M630 369Q869 262 1005 207Q1114 147 1200 208V311Z'),
   layer(lights([794,238,9],[848,192,15],[882,207,5],[923,165,32],[972,200,9],[1013,171,17],[1101,176,6],[885,231,3],[952,137,3],[996,151,3],[975,161,4],[943,191,2]),'cluster'),
   lights([821,87,6,b],[707,181,3,p],[1145,225,9],[869,174,3,w],[1023,231,3,w]),
   ground(slate,'M0 387L671 305L733 272L797 301L917 282L953 296L1088 263L1200 288'),
   ground(sky,'M0 397L644 313L829 310L1200 314'),
   f(b,'M499 440L687 395L651 381L794 365L771 349L917 325L807 349L898 361L821 386L910 398L769 440Z M988 440L1011 383L976 359L1015 331L1004 360L1099 386L1040 410L1112 440Z'),
   f(foam,'M0 440L437 389L663 374L578 389L634 392L477 440Z M805 409L929 345L913 373L965 394L891 392Z'),
   lights([806,359,9],[756,384,13],[948,390,5],[1005,363,9],[1033,386,5]),
   ground(deep,'M0 422L535 380L372 442H1092L1135 400L1200 375')
 ),'pulse','cluster'),

 scene('diamond','Diamond ring','Diamantring',
 'The last point of light at the rim of an eclipse silhouettes a mountain pass.',
 'Der letzte Lichtpunkt einer Finsternis zeichnet die Konturen eines Bergpasses nach.',
 stage(
   e(mist,953,200,176),e(sky,953,200,158),e(indigo,953,200,143),
   e(p,953,200,132),e(foam,953,200,123),e(deep,947,206,121),
   f(slate,'M864 119Q916 76 951 87Q872 122 865 185Q865 248 920 320Q768 248 864 119'),
   layer(star(1037,115,43)+glow(1037,115,14)+l(w,'M967 173L1094 66',2),'diamond'),
   l(b,'M1079 79L1152 18',1.2,'1 10'),
   ground(orchid,'M0 414L479 367L638 286L774 344L875 260L953 321L1088 218L1200 255'),
   ground(violet,'M0 409L568 375L773 256L917 345L960 336L1062 248L1101 293L1200 213'),
   f(foam,'M773 256L837 296L815 290L797 295L781 274L751 283L718 289Z M1034 274L1062 248L1079 268L1064 263L1052 275Z'),
   ground(deep,'M0 390L487 375L634 327L705 332L751 316L904 379L1001 354L1043 361L1200 259'),
   f(b,'M621 440Q751 375 943 369Q805 401 742 440Z'),
   lights([699,179,8,b],[744,143,3,p],[1151,161,3,p],[1106,194,5,b])
 ),'pulse','diamond'),

 scene('crown','Stellar crown','Sternenkranz',
 'Spikes of the stellar corona rise between the spires of a distant city.',
 'Die Strahlen der Korona setzen sich zwischen den Spitzen einer fernen Stadt fort.',
 stage(
   e(mist,889,314,253),e(sky,889,314,216),
   t(889,314,rep(23,m=>t(0,0,f(m%2?p:indigo,'M-14 -110L0 -'+(m%2?175:205+(m%5)*8)+'L13 -109Z'),m*8-88))),
   e(p,889,314,147),e(rose,889,314,132),e(foam,889,314,120),
   layer(lights([780,130,7,p],[849,110,5,w],[938,94,6,b],[987,147,9,w],[1053,214,3,b]),'glints'),
   ground(sea,'M0 379L640 346L723 290L790 319L872 255L919 298L1044 209L1107 255L1200 240'),
   ground(violet,'M0 399L660 364V301H684L693 253L706 300H731V352L768 333V288H790V255L799 208L808 261V308H834V274H862V317H914V279H952V253H979L990 174L1000 252H1010V319H1041V356L1200 291'),
   ground(slate,'M0 410L756 347V326H780L798 352H893V304H912V238L919 196L927 239V293H941V335H981V307H1022V334H1096V284H1114L1129 249L1144 284H1200'),
   l(foam,'M989 236V271M796 255V270M917 239V281M848 299V309M1117 307H1137',2),
   ground(deep,'M0 415Q612 360 890 389Q1006 414 1200 316'),
   lights([656,180,4,b],[740,100,6,p],[1107,97,5,p],[1137,68,2,b])
 ),'pulse','glints'),

 scene('parallel','Light echoes','Lichtechos',
 'The bright edge of a nebula returns in widening arcs across a windblown plain.',
 'Der helle Rand eines Nebels wiederholt sich in weiten Bögen über einer windigen Ebene.',
 stage(
   f(mist,'M0 437Q670 450 725 223T1094 34Q744 66 772 310Q671 426 426 440Z'),
   f(sky,'M620 395C877 228 684 37 1200 61Q777 93 841 319Q741 369 620 395'),
   f(orchid,'M764 370C928 232 787 95 1200 101Q907 136 885 312Z'),
   f(p,'M862 326C968 211 882 131 1200 137Q993 156 947 280Z'),
   f(b,'M951 305Q1016 149 1200 181Q1065 184 1026 271Z'),
   layer(l(foam,'M690 335Q728 299 748 191M824 248Q839 91 1112 82M924 299Q969 154 1173 153',3),'ripples'),
   ground(indigo,'M0 401Q640 435 887 325Q1099 212 1200 268'),
   ground(slate,'M0 413C472 378 657 451 885 362Q1104 265 1200 316'),
   f(sky,'M676 440Q841 406 935 345Q824 428 676 440Z M927 380Q1089 301 1197 333Q1070 328 927 380Z'),
   ground(deep,'M0 434Q493 387 757 428Q1070 338 1200 385'),
   lights([623,265,6,b],[744,74,2,p],[869,124,5,w],[1044,182,6],[1166,241,10,p])
 ),'soft','ripples'),

 scene('haze','Stellar nursery','Sternenkinderstube',
 'New stars shine through translucent pockets along a curling dust lane.',
 'Junge Sterne leuchten durch lichte Stellen in einem gekrümmten Staubband.',
 stage(
   ground(mist,'M0 379C638 412 555 198 752 213C982 236 911 8 1200 5'),
   ground(sky,'M0 426Q571 427 667 285C705 217 856 295 969 147Q1055 64 1200 92'),
   ground(orchid,'M281 442C718 424 657 240 832 254Q909 264 1008 146T1200 138'),
   ground(p,'M480 450C693 398 730 294 856 283C1027 266 979 95 1200 205'),
   f(b,'M898 263Q986 215 962 164C946 69 1173 45 1109 223Q1095 147 1060 192Q1003 268 898 263'),
   f(violet,'M697 361C795 363 812 175 901 199Q998 238 951 275Q905 318 766 384Z'),
   f(sea,'M532 440C645 362 683 232 819 311C739 388 721 404 532 440'),
   f(indigo,'M713 440Q1172 291 1200 27V440Z'),
   f(slate,'M620 440Q866 348 990 265Q965 303 1042 281Q1199 218 1200 105V440Z'),
   f(deep,'M744 440Q938 362 1051 319Q1148 274 1200 292V440Z'),
   f(p,'M997 434Q1069 396 1099 346Q1138 286 1200 322Q1122 306 1106 385Z'),
   l(foam,'M600 395Q711 292 805 297M960 181Q977 128 1034 115M965 345L1081 297',1.5),
   layer(star(737,329,24)+star(882,249,31)+star(1038,156,40),'nursery'),
   lights([849,227,5],[874,216,3],[901,243,2],[756,352,5,w],[1012,177,7],[1058,118,4],[1175,307,5],[1153,362,7],[771,157,6,b],[949,65,4,p])
 ),'pulse','nursery'),

 scene('lantern','Lantern star','Laternenstern',
 'A warm star caught in the branches of a tall tree lights a bend in the forest path.',
 'Ein Stern zwischen den Zweigen eines hohen Baums erhellt eine Biegung des Waldwegs.',
 stage(
   e(mist,978,198,158),e(sky,978,198,127),e(p,978,198,92),e(rose,978,198,80),
   ground(indigo,'M0 407Q562 361 826 305L954 271L1029 299L1200 200'),
   ground(violet,'M0 412L635 375Q901 262 1035 335L1200 250'),
   fir(736,371,126,slate),fir(785,364,91,violet),fir(814,362,142,slate),fir(1111,324,121,slate),
   ground(slate,'M0 389L641 367L807 337L967 351L1101 304L1200 306'),
   f(foam,'M623 440Q701 385 902 374Q987 367 955 349Q1041 369 957 381Q805 403 853 440Z'),
   f(b,'M706 440Q723 400 937 380L960 380Q787 411 853 440Z'),
   f(deep,'M1092 375Q1065 244 1071 135L1111 43L1096 156L1115 244L1200 133L1114 292L1133 350Z M1099 270L938 149L856 140L942 140L1028 190L979 109L985 56L994 99L1099 221Z'),
   l(deep,'M1022 212L952 126L918 64M978 157L872 82M1088 196L1153 138L1169 67M994 107L1029 56',5),
   l(orchid,'M1070 135L1076 173M1070 264L1086 310M952 165L932 148L861 141',2),
   layer(glow(964,215,15)+star(964,215,33)+lights([990,282,3,w],[970,324,6],[956,354,5]),'lamp'),
   fir(1164,338,131,deep),fir(699,369,174,deep),
   ground(deep,'M0 413L691 354L871 376L555 440H951L1200 302'),
   lights([764,163,6,b],[833,142,3,p],[1145,74,6,b])
 ),'pulse','lamp')
 ]],
['seasons','Moon phases','Mondphasen',[
 scene('tandem','Sister moons','Schwestermonde',
 'Two crescents flank the same star, repeated as slivers of light on a quiet lake.',
 'Zwei Sicheln rahmen denselben Stern ein. In einem stillen See erscheinen sie als schmale Lichtstreifen.',
 stage(
   ground(mist,'M0 416Q455 425 709 188Q883 57 908 181Q995 72 1200 212'),
   f(sky,'M584 333C719 252 780 90 915 181Q1009 110 1200 203V408Z'),
   f(indigo,'M798 221Q894 112 1028 141Q1042 249 917 266Q823 272 798 221'),
   f(p,'M877 70A114 114 0 0 0 898 283Q562 223 877 70'),
   f(b,'M945 72A114 114 0 0 1 924 285Q1260 225 945 72'),
   f(violet,'M821 257Q713 154 877 70Q669 159 821 257'),
   f(sea,'M1001 259Q1109 156 945 72Q1153 161 1001 259'),
   l(foam,'M851 106Q787 197 865 252M971 108Q1035 199 957 254',2),
   layer(star(911,187,23)+glow(911,187,7),'sister'),
   ground(violet,'M0 366L637 306L728 263L808 295L871 284L922 307L1061 263L1101 218L1200 294'),
   ground(slate,'M0 377L755 291L891 320L995 306L1200 247'),
   ground(sky,'M0 404L777 326L1200 326'),
   f(p,'M800 327H848L818 334L850 338L825 343L863 348L830 350L787 343L808 338L781 334Z'),
   f(b,'M972 326H1023L1006 335L1034 336L1027 343L965 356L1001 344L982 341L996 333Z'),
   glint(904,366,56),glint(908,350,28),glint(906,335,15),
   ground(deep,'M0 386Q321 358 610 364L836 388L777 400L905 440H973L1083 404L1034 393L1200 353'),
   lights([747,138,4,b],[730,117,6,p],[1066,81,4,p],[1114,150,6,b])
 ),'pulse','sister'),

 scene('syzygy','Conjunction','Konjunktion',
 'Five moons align with the snowy slope of a long ridge.',
 'Fünf Monde stehen in einer Linie mit der schneebedeckten Flanke eines Bergrückens.',
 stage(
   f(mist,'M0 431Q691 372 1200 42V440Z'),
   f(sky,'M329 438L1200 93V440Z'),
   l(indigo,'M652 274L1175 47',1.5),
   e(p,699,254,21),e(g,706,251,19),
   e(p,778,219,28),f(g,'M778 191A28 28 0 0 1 778 247Z'),
   e(p,868,180,35),f(g,'M889 152A35 35 0 0 1 889 208Q875 174 889 152'),
   e(b,975,134,41),e(foam,969,130,30),
   e(b,1100,80,52),e(foam,1100,80,42),
   layer(lights([1100,80,22,w],[813,107,6,p],[905,80,4,b],[974,224,6,p],[1133,167,8,w]),'stars'),
   ground(indigo,'M0 377L542 350L704 297L716 302L842 256L869 258L959 205L989 217L1085 155L1119 167L1200 119'),
   f(foam,'M1085 155L1119 167L1045 170L1080 176L1047 195L989 217Z M959 205L970 210L945 231L935 222L891 246Z'),
   ground(violet,'M0 404L405 375L559 381L847 291L876 302L1072 224L1091 205L1200 180'),
   f(foam,'M387 392L641 341L786 315L670 352Z M849 306L1088 213L1027 246L1009 245L1001 256Z'),
   ground(deep,'M0 417L618 377L755 385L963 322L987 328L1200 262')
 ),'soft','stars'),

 scene('cradle','Moon cradle','Mondwiege',
 'A pearl of light rests on a crescent, held up by a wave of violet dust.',
 'Auf einer Welle aus violettem Staub trägt eine Mondsichel eine Lichtperle.',
 stage(
   f(mist,'M0 440Q596 468 773 215Q948 389 1200 68V440Z'),
   f(sky,'M79 440C597 349 622 435 804 258Q1026 401 1200 76V440Z'),
   f(indigo,'M375 440Q676 409 758 263C927 406 1027 394 1200 219V440Z'),
   f(violet,'M620 440Q848 294 959 318Q1090 340 1200 264V440Z'),
   f(p,'M763 138C835 300 971 294 1056 129C1034 385 816 399 763 138'),
   f(b,'M768 152Q916 492 1056 129C1030 398 815 370 768 152'),
   l(foam,'M792 212Q884 375 1013 235',2),
   e(orchid,881,196,53),e(foam,875,189,42),
   layer(glow(875,189,9)+star(875,189,28)+lights([919,133,9,b],[950,101,5,p],[979,65,2,b]),'pearl'),
   f(slate,'M254 440Q567 449 796 355Q961 293 1053 370L1200 320V440Z'),
   f(orchid,'M423 440Q777 334 1047 375Q875 343 721 440Z'),
   f(deep,'M776 440Q1085 381 1200 234V440Z'),
   lights([708,204,6,p],[691,249,3,b],[1107,190,7],[761,390,5])
 ),'pulse','pearl'),

 scene('shadow','Passing shadow','Vorüberziehender Schatten',
 'A blue moon casts a deep triangular shadow across the silver rings of a larger world.',
 'Ein blauer Mond wirft einen tiefen, dreieckigen Schatten über die silbernen Ringe einer größeren Welt.',
 stage(
   ground(mist,'M0 414Q839 380 1200 42'),
   ground(sky,'M111 445Q870 381 1200 84'),
   ground(indigo,'M380 445Q929 344 1200 137'),
   l(foam,'M675 386Q1087 217 1200 121',4),
   l(p,'M589 435Q939 371 1200 202',13),
   l(b,'M720 435Q963 376 1200 243',8),
   f(violet,'M430 440L798 259L914 310L758 440Z'),
   f(slate,'M561 440L846 179L965 271L894 440Z'),
   e(p,904,223,97),e(b,903,220,89),e(deep,891,231,84),
   f(slate,'M817 196A82 82 0 0 1 969 205Q907 287 817 196'),
   layer(glowline(foam,'M867 149A84 84 0 0 1 975 221',3)+star(941,154,14),'rim'),
   f(deep,'M766 440Q1085 341 1200 201V440Z'),
   f(violet,'M861 440Q1043 376 1200 268V314Z'),
   lights([700,187,6,p],[1075,92,7,b],[1004,49,3,p],[1124,374,6,foam])
 ),'pulse','rim'),

 scene('tide','Tidal pull','Gezeiten',
 'Three rising moons each leave a short reflection in the spaces between the waves.',
 'In den Tälern zwischen den Wellen spiegeln sich drei aufgehende Monde.',
 stage(
   f(mist,'M427 438C776 346 843 77 1200 104V440Z'),
   e(indigo,744,254,26),e(b,848,223,54),e(p,1023,189,98),
   f(orchid,'M951 255A97 97 0 0 1 1083 112Q969 125 951 255'),
   ground(sky,'M0 366C633 363 576 318 763 270S906 337 1200 221'),
   ground(sea,'M0 387C586 460 699 258 847 283S1059 224 1200 277'),
   f(foam,'M738 282L769 285L708 305L733 302L693 328L712 310L684 316Z M827 283L913 286L820 301L849 303L777 337L809 314L782 316Z M1007 282L1100 266L1013 297L1047 297L955 324L990 305L933 316Z'),
   layer(glint(989,327,76)+glint(848,290,43,p)+glint(715,325,41,b)+glint(934,335,97,foam),'tides'),
   ground(violet,'M0 398Q551 451 730 348C849 280 954 384 1200 292'),
   f(b,'M417 440Q701 289 888 330Q743 311 610 440Z'),
   ground(deep,'M0 427Q375 380 806 402Q1029 419 1200 338'),
   glint(1044,373,117,sky),glint(879,397,95,b),glint(924,381,67,p),
   lights([781,159,5,p],[892,93,7,b],[1172,75,3,b])
 ),'wash','tides'),

 scene('quarters','Moon clock','Monduhr',
 'Four phases mark a circular gateway, aligned with the long stairway to a plateau.',
 'Vier Phasen markieren einen kreisförmigen Durchgang am Ende einer langen Treppe.',
 stage(
   ground(mist,'M0 415Q636 327 728 241Q899 96 1200 196'),
   ground(sky,'M0 430L685 300L800 345L981 212L1200 310'),
   ground(indigo,'M0 424L675 318L819 320L932 251L1027 292L1200 240'),
   t(927,194,o(violet,0,0,126,126,20)+o(sky,0,0,113,113,4)+o(deep,0,0,140,140,3)+
    rep(36,i=>t(0,0,l(i%3?slate:foam,'M0 -135V-123',i%3?1.5:3),i*10))+
    rep(4,i=>t(0,0,e(deep,0,-127,27)+e(p,0,-127,22),i*90))+
    e(foam,0,-127,17)+e(slate,0,127,18)+f(foam,'M-127 -17A17 17 0 0 1 -127 17Z M127 -17A17 17 0 0 0 127 17Z')),
   layer(star(927,194,16,b)+e(foam,927,194,3),'axis'),
   f(violet,'M740 418L825 280L875 336L1000 336L1049 274L1131 440Z'),
   ground(slate,'M0 389L640 360L752 353L831 337H1028L1092 353L1200 308'),
   f(b,'M853 337H991L1116 440H625Z'),
   rep(11,i=>f(foam,'M'+(853-i*20)+' '+(338+i*9)+'h'+(137+i*31)+'l5 4H'+(844-i*20)+'Z')),
   ground(deep,'M0 407L626 370L821 379L694 440H1099L1021 357L1200 330'),
   lights([721,136,6,p],[1108,97,3,b],[1143,153,6,p])
 ),'pulse','axis'),

 scene('crater','Crater lake','Kratersee',
 'A ribbon of blue water breaks through the jagged rim of an impact crater.',
 'Ein Band aus blauem Wasser bricht durch den gezackten Rand eines Einschlagkraters.',
 stage(
   ground(mist,'M0 387L524 332L639 251L741 278L875 181L1017 217L1142 148L1200 111'),
   e(p,989,104,67),e(g,1009,70,60),
   ground(indigo,'M0 415L609 318L757 228L830 259L947 189L983 202L1121 167L1200 234'),
   f(foam,'M880 228L947 189L983 202L1020 193L984 218L962 209L951 226L942 209Z M734 243L757 228L789 244L773 246L756 238Z'),
   t(879,312,e(violet,0,0,316,92)+e(sky,0,0,287,78)+e(sea,0,0,260,68)+e(b,0,0,229,56)+
    f(sky,'M-207 21Q-110 -35 91 -14L56 -8L194 11Q16 0 -25 44L-165 40Q-71 6 -207 21'),-12),
   layer(glint(837,333,135)+glint(954,312,72)+glint(1001,288,56,foam),'water'),
   ground(slate,'M0 386L579 344L643 338L728 364L806 359L868 380L917 371L1006 345L1077 310L1134 300L1200 229'),
   f(b,'M791 440L873 379L808 352L899 334L950 384L902 413L1078 440Z'),
   f(foam,'M824 440L887 383L853 365L939 383L890 392Z'),
   ground(deep,'M0 410L484 371L664 394L709 386L805 406L697 440H1055L982 406L1200 297'),
   lights([740,142,8,b],[869,101,4,p],[1119,61,6,p])
 ),'wash','water'),

 scene('ring','Lunar ring','Mond mit Ring',
 'A sheet of ice fragments runs behind a crescent and returns across its lower edge.',
 'Ein Band aus Eisbruch zieht hinter einer Mondsichel vorbei und kreuzt ihren unteren Rand.',
 stage(
   f(mist,'M0 440Q782 391 1200 29V114Q815 411 288 440Z'),
   f(sky,'M250 440L1200 79V108L375 440Z'),
   t(926,214,
    o(sea,0,0,331,57,14)+o(indigo,0,0,357,70,2)+o(b,0,0,282,37,4),
    -23),
   e(p,926,214,129),e(slate,957,183,117),
   f(violet,'M856 244A115 115 0 0 1 1021 85Q951 66 905 115Q861 159 856 244'),
   f(foam,'M804 171Q788 297 922 339Q760 308 804 171'),
   t(926,214,
    l(sea,'M-331 0A331 57 0 0 0 331 0',14)+l(foam,'M-331 0A331 54 0 0 0 331 0',2)+
    l(b,'M-282 0A282 37 0 0 0 282 0',5)+l(indigo,'M-357 0A357 70 0 0 0 357 0',2),
    -23),
   layer(lights([685,360,7,b],[731,332,3,p],[827,304,6,w],[928,272,4,w],[990,249,8,w],[1088,211,4,b],[1128,180,5,w]),'ice'),
   lights([749,85,7,p],[691,179,3,b],[1104,299,7,b],[1026,361,3,p])
 ),'pulse','ice'),

 scene('veil','Passing cloud','Wolkenzug',
 'Long cloud banks cross a moonlit snowfield, leaving a gap above a solitary pine.',
 'Eine Wolkenbank über einem verschneiten Hang gibt den Mondschein auf eine einzelne Tanne frei.',
 stage(
   f(mist,'M438 440Q622 288 686 217C835 39 918 173 1200 21V440Z'),
   e(indigo,913,188,111),e(p,913,188,97),e(foam,921,184,85),
   layer(f(sky,'M547 231L720 198Q777 166 832 192L894 204L930 224L775 209Z M962 179Q1025 152 1084 155Q1127 119 1200 121V167Z')+
    f(b,'M868 248Q946 211 1009 232L1170 222L1200 243L1034 236Z'),'cloud'),
   ground(orchid,'M0 397Q665 340 808 267L972 327L1200 264'),
   ground(sky,'M0 437Q782 285 938 359Q1038 302 1200 286'),
   f(foam,'M0 435Q690 365 815 322L973 361Q645 362 0 435'),
   fir(931,356,152,slate),
   f(b,'M934 353L1082 441H1051L927 356Z'),
   l(foam,'M914 297L931 263L941 271M922 247L931 219L935 233',2),
   ground(deep,'M0 422Q581 369 792 411L897 440H1122L1200 393'),
   lights([743,131,8,b],[769,101,3,p],[1087,100,6,p])
 ),'wash','cloud'),

 scene('blue','Blue moon','Blauer Mond',
 'A blue moon touches a silver moon at the far end of an icebound sound.',
 'Am Ende eines vereisten Sunds berührt ein blauer Mond seinen silbernen Nachbarn.',
 stage(
   ground(mist,'M0 426Q604 370 764 204Q894 83 1200 246'),
   e(b,874,167,100),e(sea,863,177,84),
   f(sky,'M781 201Q863 112 923 124Q871 135 781 208M791 222Q862 153 962 155Q885 163 803 237'),
   e(indigo,1022,218,58),e(foam,1027,213,51),
   layer(star(969,200,23)+glow(969,200,4),'contact'),
   ground(p,'M0 418L464 395L645 284L777 265L813 294L942 262L983 288L1090 250L1200 199'),
   ground(foam,'M0 438L786 291L958 298L1041 284L1200 330'),
   f(sea,'M599 440Q778 353 960 334L890 320L986 290L926 323L1049 335L842 392L1082 440Z'),
   ground(violet,'M0 403L605 320L658 248L733 225L795 314L851 338L603 440H1092L1041 369L1108 314L1119 203L1200 148'),
   f(sky,'M733 225L794 314L741 290L737 340L723 264L658 248Z M1119 203L1147 184L1133 288L1108 314Z'),
   ground(deep,'M0 414L543 379L644 332L689 370L619 440H1104L1074 393L1200 323'),
   lights([692,142,6,b],[1039,81,7,p],[1083,125,3,b]),
   glint(860,378,113),glint(946,353,58)
 ),'pulse','contact')
 ]]

]}
