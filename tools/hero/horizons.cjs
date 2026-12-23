// Planetary encounters and weather are composed in the same full frame as the land.
const inks=require('./nature-ink.cjs')
module.exports=art=>[worlds(inks(art)),weather(inks(art)),distance(inks(art))]
function worlds({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,moon,rock}) {
 const giant=t(967,249,e(h,0,0,202)+e(k,0,0,182)+e(blue,0,0,171)+
   f(i,'M-151 -81C-66 -58 8 -127 143 -93L156 -71C-6 -90 -50 -25 -160 -61Z')+
   f(iris,'M-167 -37Q-116 -18 50 -54Q123 -67 163 -47L169 -22Q73 -60 -19 -20T-171 -1Z')+
   f(ice,'M-170 -12Q-113 8 -2 -32Q66 -56 156 -37Q113 -36 84 -34Q-26 -34 -63 -8Q-117 12 -171 -1Z')+
   f(shade,'M-171 8Q-32 58 47 -1Q130 -34 171 6L165 42L88 57L-158 62Z')+
   f(light,'M-142 -62Q-101 -41 -36 -72Q-98 -51 -142 -62 M-25 -92Q26 -108 109 -96Q38 -101 -25 -92')+
   layer(e(p,44,21,52,19)+e(ice,54,18,26,8)+e(blue,61,17,14,4),'storm'),-13)
 const band=stars([732,106,5],[1183,67,3],[834,49,2],[661,231,3])+
   slope(a,'M0 413C609 390 691 266 774 172S1058 30 1200 52')+giant+
   slope(i,'M0 418L609 325L728 322L806 292L906 306L1200 230')+
   slope(ridge,'M0 385Q536 456 708 320L813 307L967 333L1110 291L1200 307')+
   f(j,'M625 440L773 344L916 335L1087 304L1001 355L956 352L1085 385L883 440Z')+
   slope(ink,'M0 414L616 365L843 386L730 411L801 440H973L1099 363L1200 327')+
   l(b,'M549 404L701 385L747 392',2)
 // Spiral arms wind through the star rather than sitting behind the orbital paths.
 const triple=stars([638,133,2],[788,86,7],[1140,229,4],[1148,375,5,p])+
   f(a,'M0 392Q653 425 804 147C909 2 1119 117 1200 39V101Q1130 85 997 144L923 244Q634 441 0 435Z')+
   f(i,'M0 433C836 315 715 269 929 158C1058 116 1132 158 1200 98Q1141 168 1045 170L922 208Q845 214 727 324Q598 418 0 433Z')+
   f(h,'M507 440C1022 276 1212 389 976 171Q1114 206 1200 308V440Z')+
   t(906,209,o(b,0,0,253,66,2.1)+o(ridge,0,0,193,44,3)+o(p,0,0,120,31,2)+
    e(blue,-251,0,23)+moon(-251,0,23,ice)+e(iris,193,0,36)+moon(193,0,36,shade)+e(light,-91,20,16)+moon(-91,20,16,blue)+
    e(iris,0,0,67)+e(w,0,0,52)+
    f(ice,'M-201 28Q-63 87 175 43Q-64 101 -201 28Z')+
    l(ink,'M-92 37Q-15 51 84 39',3)+
    l(b,'M-85 22Q-3 40 77 24',2)+
    layer(sp(0,0,94,light)+sp(0,0,26,ice),'nucleus'),-27)+
   f(ridge,'M0 410Q499 456 819 364Q1004 306 1058 342Q982 341 813 392L641 440H0Z')
 const tilt=stars([757,113,8,p],[1068,72,3],[642,245,2],[1145,231,5])+
   slope(a,'M0 398C753 423 877 134 1149 0H1200')+
   f(g,'M515 440L771 330L1090 212L1200 62V440Z')+
   t(926,214,o(i,0,0,260,48,13)+o(b,0,0,278,56,1.7)+
    e(iris,0,0,112)+f(shade,'M-109 -24A112 112 0 0 0 112 0Q35 101 -25 39Z')+
    f(ice,'M-96 -45Q7 -80 103 -39Q23 -65 -96 -45Z')+
    l(blue,'M-222 24Q-20 82 211 27',11)+l(ice,'M-245 16Q0 83 234 20',3)+l(b,'M-201 39Q-12 77 209 37',1.8)+
    layer(sp(-129,45,13,light)+sp(61,55,7,w)+sp(199,36,8,w),'ice-rings'),-44)+
   slope(h,'M0 411L566 334L726 379L977 336L1200 166')+
   slope(k,'M0 429L474 390L773 411L919 390L1200 251')+
   slope(shade,'M0 423L753 420L901 402L1072 339L1200 219')+
   f(ink,'M843 440L1037 388L1180 291L1106 376L1200 318V440Z')
 const belt=stars([648,142,8],[788,77,2],[859,149,3],[1140,301,7,p])+
   slope(a,'M0 421C667 435 931 95 1200 47')+
   slope(i,'M0 433C557 443 862 251 1200 103')+
   f(g,'M481 440Q875 372 1200 170V440Z')+
   e(j,1050,100,86)+e(iris,1050,100,73)+
   f(shade,'M990 142Q1038 185 1118 71A73 73 0 0 1 990 142Z')+
   l(blue,'M599 375C786 242 1051 319 1200 59',2)+
   l(w,'M707 313Q1059 321 1186 41',2)+
   layer(rock(665,338,13,b,shade)+rock(730,316,28,i,iris)+rock(815,299,11,ice,blue)+
    rock(874,285,37,p,shade)+rock(946,264,16,b,shade)+rock(991,240,26,i,iris)+
    rock(1049,222,10,w,blue)+rock(1105,185,18,ice,blue)+rock(1168,115,8,p,ink),'drift')+
   slope(j,'M0 435Q524 426 792 359Q1034 284 1200 443')+
   slope(blue,'M0 440Q581 440 768 383Q1021 287 1200 455')+
   slope(ink,'M0 440Q669 447 812 384Q998 346 1112 429L1162 440')
 // A cloud gap becomes an ocean coastline. Water falls from an unmoored island.
 const ocean=stars([731,133,8,p],[993,37,2],[1133,175,8],[621,220,3])+
   e(h,918,184,147)+e(blue,918,184,126)+
   f(ice,'M796 154Q844 106 886 120L908 145L970 169L901 189L922 220L878 227L865 193L795 203Z M1020 113L1042 177L987 168L996 140Z')+
   f(light,'M788 180L855 175L870 183L813 185Z M922 115L961 108L995 112L984 119L941 121Z')+
   slope(j,'M0 394Q536 346 779 263Q986 249 1200 168')+
   slope(k,'M0 423C620 401 623 283 873 292Q1088 305 1200 244')+
   f(iris,'M739 233L760 187L828 219L856 203L918 249L849 291L821 337L773 299L749 268Z M982 252L1061 181L1174 202L1129 271L1078 312Z')+
   f(shade,'M730 248L817 239L918 249L834 312L821 337L742 273Z M982 252L1174 202L1108 255L1078 312Z')+
   f(ice,'M753 241L783 213L842 240L915 246L820 253Z M1033 232L1060 192L1170 201L1072 223Z')+
   f(light,'M815 243L851 249L847 413L824 408L840 347L836 260Z M1058 225L1071 224L1064 391L1058 336Z')+
   slope(blue,'M0 411Q542 453 800 377Q911 334 1200 368')+
   layer(fleck(w,837,389,80)+fleck(ice,867,403,132)+fleck(w,1068,373,103),'surf')+
   slope(ink,'M0 422L542 368L748 410L829 440H1070L1200 366')
 const twin=e(a,972,233,200)+e(i,945,219,145)+
   f(h,'M0 399C676 454 773 157 1086 158Q590 229 791 440H0Z')+
   t(918,218,o(b,0,0,224,121,2)+o(i,0,0,237,131,4)+
    e(iris,-104,0,106)+e(shade,-116,5,92)+
    f(ice,'M-103 -106Q86 1 -104 106A106 106 0 0 0 -103 -106Z')+
    e(blue,107,0,84)+e(ink,123,0,67)+
    f(light,'M105 -84Q-22 0 102 83A84 84 0 0 1 105 -84Z')+
    l(p,'M-220 22Q-146 161 143 96',4)+
    layer(sp(12,0,44,w)+sp(12,0,15,ice),'contact'),-21)+
   stars([653,102,7],[1101,302,4],[813,107,3],[1184,131,5,p])+
   slope(k,'M0 401Q612 411 929 382Q1081 372 1200 318')+
   slope(shade,'M0 427Q729 454 1200 362')
 const polar=stars([709,141,7],[1118,98,2],[786,90,3],[1030,51,6,p])+
   e(h,899,216,157)+e(blue,899,216,141)+
   f(w,'M775 151A141 141 0 0 1 1028 164L1001 139L985 143L955 122L913 144L886 136L827 167L813 147Z')+
   f(ice,'M791 149L809 122L858 97L838 146L871 135L830 174Z M905 144L955 122L983 164L956 148L927 168Z')+
   layer(f(p,'M729 199Q903 232 1054 102Q1060 125 1107 89Q899 259 729 199Z')+
    l(light,'M702 183Q898 283 1124 80',3),'lights')+
   slope(j,'M0 427L609 313L760 328L827 255L890 318L1031 246L1200 197')+
   slope(i,'M0 424L548 368L692 302L778 352L1200 229')+
   f(w,'M777 352L1197 233L1075 319L1138 259L869 353L923 329L810 372Z')+
   slope(b,'M0 427L736 364L838 409L1200 308')+
   slope(shade,'M0 410L317 399L803 427L1200 348')
 const plume=stars([743,102,3],[645,218,6],[1143,162,3])+
   f(a,'M0 396C673 421 559 238 1200 60V175Q843 373 0 433Z')+
   f(i,'M0 415Q612 392 821 248L1095 97L948 266L542 402L0 425Z')+
   f(blue,'M0 429Q632 437 985 39L1088 196L603 410Z')+
   f(ice,'M99 440Q757 351 991 107L1087 181L728 358L611 381Z')+
   layer(f(w,'M478 391Q858 285 1033 82L1062 209Q818 291 478 391Z')+
    sp(894,209,29,w)+sp(777,304,14,w),'ion-tail')+
   e(iris,1033,135,105)+e(p,1048,119,78)+
   f(shade,'M967 68Q1062 11 1125 126Q1101 229 988 212Q1047 181 1016 149Z')+
   slope(k,'M0 423Q597 395 845 325Q1093 278 1200 214')+
   slope(ridge,'M0 433Q659 476 980 356L1200 271')+
   slope(ink,'M0 438L559 433L896 395L1200 346')
 const dust=e(a,953,191,165)+e(i,953,191,127)+e(iris,953,191,113)+
   f(p,'M854 138Q949 232 1064 173L1048 229Q962 277 840 179Z')+
   stars([739,120,8],[815,182,2],[1083,56,3],[1151,197,6,p])+
   l(blue,'M780 266C776 346 1127 189 1127 104Q1125 48 1044 93',2)+
   e(ice,1103,155,28)+moon(1103,155,28,blue)+
   slope(h,'M0 395C498 426 680 243 849 274Q1037 308 1200 124')+
   slope(j,'M0 421C673 463 754 166 993 261Q1111 290 1200 173')+
   layer(f(k,'M728 267Q824 189 978 234Q1093 258 1157 207Q1075 280 946 241Q811 214 728 267Z')+
    stars([726,262,3],[744,280,3,p],[1124,241,3,w],[836,208,3,w],[878,228,7,w],[1114,232,5,w]),'veil')+
   slope(ridge,'M0 391C603 435 665 292 935 309Q1130 347 1200 197')+
   slope(shade,'M0 424Q525 422 850 363T1200 308')+
   f(ink,'M537 440Q736 364 980 380L894 395L1017 395L1200 360V440Z')
 const chain=stars([793,101,5],[682,141,2],[1008,104,4],[1142,78,8,p])+
   slope(a,'M0 386Q619 437 868 258Q1104 88 1200 103')+
   slope(j,'M0 419Q708 367 925 268L1200 163')+
   f(g,'M701 440L1200 224V440Z')+
   l(iris,'M587 369Q930 190 1200 93',2)+
   e(b,665,329,10)+e(iris,747,288,20)+moon(747,288,20,shade)+
   e(blue,841,245,33)+moon(841,245,33,dark?ice:ink)+e(p,958,190,51)+moon(958,190,51,iris)+
   e(iris,1105,125,76)+moon(1105,125,76,blue)+
   layer(sp(1040,155,18,w)+sp(881,226,11,w)+sp(696,314,7,w),'alignment')+
   slope(k,'M0 396L615 343L806 394L1200 260')+
   slope(shade,'M0 414L620 379L723 344L894 389L1200 323')+
   slope(ink,'M0 440L552 396L935 430L1200 329')
 return ['worlds','Planetary systems','Planetensysteme',[
  plate('band','Gas giant at dawn','Gasriese im Morgenlicht','A violet storm turns in the blue cloud bands above a rocky shore.','Über einem felsigen Ufer dreht sich ein violetter Sturm in den blauen Wolkenbändern eines Gasriesen.',band,'pulse','storm'),
  plate('triple','The inner light','Das innere Licht','Three orbits curl through the bright spiral arms around a white star.','Drei Bahnen winden sich durch leuchtende Spiralarme um einen weißen Stern.',triple,'pulse','nucleus'),
  plate('tilt','The ice plane','Die Eisebene','An ice ring cuts across a violet planet at the same angle as the rising land.','Ein Eisring schneidet einen violetten Planeten im Winkel des aufsteigenden Geländes.',tilt,'wink','ice-rings'),
  plate('belt','Through the gap','Durch die Lücke','An asteroid belt sweeps between a violet moon and a blue world.','Ein Asteroidengürtel zieht zwischen einem violetten Mond und einer blauen Welt hindurch.',belt,'glide','drift'),
  plate('ocean','Broken shores','Losgelöste Ufer','Waterfalls pour from two floating islands beneath a blue ocean world.','Wasserfälle stürzen von zwei schwebenden Inseln unter einer blauen Ozeanwelt.',ocean,'wash','surf'),
  plate('twins','Close approach','Enge Begegnung','Two dark worlds approach until only a sliver of light remains between them.','Zwei dunkle Welten nähern sich, bis nur ein Lichtspalt zwischen ihnen bleibt.',twin,'pulse','contact'),
  plate('ice','Crown of frost','Frostkrone','An arc of polar light traces the edge of a planet’s snowy cap above an ice field.','Über einem Eisfeld zieht sich ein Polarlicht am Rand der verschneiten Polkappe eines Planeten entlang.',polar,'soft','lights'),
  plate('stream','Ion wake','Ionenspur','A violet world leaves a bright white trail across the blue horizon.','Eine violette Welt zieht eine helle weiße Spur über den blauen Horizont.',plume,'pulse','ion-tail'),
  plate('dust','The veiled moon','Der verhüllte Mond','Fine layers of dust drift across a violet globe and its small moon.','Feine Staubschichten ziehen vor einer violetten Kugel und ihrem kleinen Mond vorbei.',dust,'wash','veil'),
  plate('chain','Five in a line','Fünf auf einer Linie','Five planets rise in a line from the valley floor.','Fünf Planeten steigen in einer Reihe aus dem Tal auf.',chain,'wink','alignment')
 ]]
}

function weather({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,moon}) {
 // The brightest drops meet the lake at the same x as their broken reflections.
 const rain=stars([701,99,5],[650,178,4],[856,51,2])+
   slope(a,'M0 367Q690 425 764 153Q812 75 884 82Q947 1 1011 56Q1075 11 1200 24')+
   f(i,'M736 206Q756 137 855 126Q938 55 1023 105Q1120 28 1200 77V199Q1140 147 1061 179Q977 207 915 158Q798 175 736 206Z')+
   f(j,'M693 353L867 150L1159 157L1056 351Z')+
   f(ridge,'M810 176Q855 116 939 144Q975 97 1034 131Q1128 66 1200 125V187Q1148 169 1112 198Q1064 235 995 193Q932 220 881 182Z')+
   slope(k,'M0 394L513 357L647 346L804 316L1200 298')+
   slope(blue,'M0 421L441 383L624 352L1200 343')+
   layer(trail(b,744,277,28,.76)+trail(p,829,318,27,1.08)+trail(light,892,289,23,.85)+
    trail(w,915,345,29,1.19)+trail(b,1008,303,26,.76)+trail(p,1054,321,25,.89)+trail(w,1153,231,20,.5),'shower')+
   e(ice,919,357,78,6)+e(blue,919,356,64,5)+fleck(light,912,384,100)+fleck(w,887,410,83)+
   slope(ink,'M0 395L411 384L643 307L717 335L649 343L751 353L433 440H1050L1200 383')
 const storm=stars([660,138,4],[728,66,8],[1102,43,3,p])+
   slope(h,'M0 425Q676 430 743 157Q804 94 869 134Q912 29 1016 78Q1084 94 1200 32')+
   slope(i,'M0 433C711 419 768 198 842 128Q947 101 1200 80')+
   f(iris,'M651 238Q770 114 837 151Q909 53 990 105Q1095 54 1200 71V276L1020 217L921 271L797 232Z')+
   f(shade,'M692 208Q763 141 860 177Q906 101 994 140Q1053 91 1200 99V204Q1093 165 1034 226Q950 257 896 205Q830 243 778 203Z')+
   slope(k,'M0 385Q374 370 682 334L830 286L914 341L996 310L1097 314L1200 214')+
   f(b,'M745 344L872 234L980 333L829 290Z')+
   slope(ridge,'M0 405L490 354L667 361L811 311L853 344L930 299L1015 355L1200 213')+
   layer(f(ice,'M999 145L878 249L947 238L868 359L1024 208L925 225Z')+
     f(light,'M990 157L892 242L972 229L870 357L1002 216L918 230Z M939 265L1058 248L1012 274L1096 270L986 287L1031 253L926 274Z')+
     sp(879,344,23,w),'fork')+
   slope(ink,'M0 432L546 368L693 389L794 344L824 376L882 338L1082 430L1200 350')
 const crystal=(x,z,q,c)=>t(x,z,rep(3,r=>t(0,0,l(c,'M-27 0H27M-21 -6L-16 0L-21 6M21 -6L16 0L21 6',2.8),r*60)),12,q)
 const snow=stars([721,97,5,p],[793,68,4],[1061,34,4],[1175,165,5])+
   e(a,964,231,184)+e(h,964,231,132)+e(iris,964,231,116)+
   slope(i,'M0 404Q460 416 633 320Q735 222 829 277Q891 208 984 295Q1081 204 1200 241')+
   slope(j,'M0 426Q640 438 789 319Q891 248 968 322Q1009 297 1085 317Q1158 261 1200 271')+
   slope(light,'M0 431Q508 388 744 368Q819 279 900 313Q932 281 1027 333Q1138 288 1200 279')+
   layer(crystal(711,206,.53,b)+crystal(837,133,.92,p)+crystal(927,218,.65,w)+crystal(1029,131,1.02,light)+crystal(1136,194,.46,b)+
     stars([664,246,3,b],[858,211,4],[972,156,4,w],[894,91,3],[1084,226,3,ice],[773,165,4]),'flurry')+
   slope(blue,'M0 416Q406 421 752 376Q971 314 1200 385')+
   slope(ink,'M0 414Q344 381 754 413Q959 434 1200 350')+
   f(light,'M0 397Q363 357 765 412Q265 375 0 427Z M890 440L1200 339V356Z')
 const front=stars([750,87,7],[878,99,3],[1140,76,9,p])+
   e(h,1029,198,98)+e(p,1029,198,74)+
   slope(a,'M0 399C762 473 765 172 924 138C779 260 1116 358 1200 165')+
   slope(j,'M0 428C740 485 736 99 940 124C1144 127 1026 281 973 256Q1042 185 944 193Q864 275 1200 225')+
   slope(blue,'M0 418C703 428 673 198 920 153C1082 123 1072 291 960 232C1023 254 1018 195 974 192C751 232 1039 384 1200 267')+
   f(w,'M745 240C922 66 1116 229 989 236Q1054 193 960 172Q850 159 745 240Z')+
   f(ice,'M546 380Q721 341 829 238C703 437 1114 395 1200 325V398H697Z')+
   layer(stars([976,220,16,w],[1039,264,5,w],[867,192,6,ice],[909,239,3,w]),'spindrift')+
   slope(iris,'M0 440Q614 475 820 314Q961 402 1200 315')+
   slope(ink,'M0 432Q607 401 789 375Q976 346 1200 370')
 const fog=stars([662,129,3],[742,84,8],[1128,71,4,p])+
   e(h,951,189,141)+e(p,951,189,103)+
   slope(i,'M0 400L650 318L702 278L853 201L918 255L1128 201L1200 229')+
   f(j,'M537 369Q771 215 913 248Q1096 304 1200 240V343Z')+
   f(ridge,'M671 370L760 206L782 176L846 284L928 361Z M951 351L1090 132L1138 194L1200 235V382Z')+
   layer(f(h,'M620 294C762 211 953 304 1200 238Q1069 289 909 277T620 294Z M571 362Q1049 211 1200 288L1200 347Z')+
     f(light,'M568 331C730 266 1079 291 1200 242Q1139 293 1001 294Q749 294 568 331Z M1058 227Q1105 202 1200 211Q1128 207 1058 227Z'),'mist')+
   pine(shade,816,358,.86)+pine(shade,838,369,1.35)+pine(shade,877,366,.9)+pine(shade,1051,325,1.12)+pine(shade,1082,318,.72)+
   slope(k,'M0 367Q537 408 796 330T1200 268')+
   slope(blue,'M0 399Q731 306 951 373T1200 327')+
   slope(ink,'M0 427C590 443 1040 422 1200 275')
 const arc=(r,c)=>l(c,'M'+(942-r)+' 330a'+r+' '+r+' 0 0 1 '+(r*2)+' 0',19)
 const rainbow=stars([678,171,4],[813,108,5],[1153,140,3,p])+
   e(h,942,330,200)+
   layer(arc(196,iris)+arc(174,b)+arc(152,ice)+arc(130,w),'bow')+
   slope(j,'M0 412Q541 337 679 301Q782 162 871 301Q950 231 1020 285Q1146 205 1200 223')+
   f(w,'M630 328Q754 187 857 298Q775 242 733 287Q779 275 802 280Z')+
   slope(i,'M0 394Q653 327 751 325Q871 245 939 347Q1000 263 1070 293Q1122 226 1200 273')+
   slope(k,'M0 400Q487 395 676 353Q817 307 952 382Q1087 316 1200 325')+
   f(light,'M828 440Q950 379 965 297Q974 377 1118 440Z')+
   f(p,'M931 440Q976 373 973 313L1011 440Z')+
   slope(shade,'M0 427Q527 461 773 367Q881 410 899 440H1099Q1125 369 1200 340')
 // The eye opens at the turn of a coastline seen from above.
 const spiral=stars([663,174,3],[769,99,7,b],[1054,42,3])+
   f(a,'M0 405Q581 435 875 136Q1054 -7 1200 114V440H0Z')+
   f(k,'M0 409C614 467 823 103 1053 164Q1148 175 1200 85V440H0Z')+
   f(ink,'M0 440Q541 363 701 355L822 279L833 282L769 361L784 378L724 381L749 399L616 413L601 440Z M1200 440H973L1054 397L1109 381L1132 310L1154 323L1200 195Z')+
   f(ice,'M715 369L813 288L741 369L769 383Z M1132 310L1111 377L1097 388L1102 361Z')+
   t(947,214,
    layer(f(iris,'M-15 -15C96 -105 212 17 143 163C191 32 108 -26 11 11Z M-15 6C-118 -81 -225 54 -214 128C-277 -16 -128 -130 -11 -28Z')+
     f(blue,'M19 11C-6 164 -161 100 -175 7Q-142 175 4 136Q111 86 19 11Z M-15 -13C-10 -141 165 -147 208 -48Q136 -216 -21 -128Q-80 -85 -15 -13Z')+
     f(w,'M8 32C94 8 18 -114 -77 -16Q12 -126 73 -45Q105 -2 8 32Z M7 -35Q-97 -34 -19 44Q-112 4 -50 -35Z')+
     e(ink,0,0,22)+sp(0,0,15,ice),'eye'),-17)
 const gust=stars([671,106,7,p],[1086,92,3],[1171,194,5])+
   slope(h,'M0 391C620 416 719 251 837 241Q1050 254 1200 55')+
   slope(j,'M0 390Q487 408 740 261C903 234 977 352 1200 126')+
   l(blue,'M695 308C710 174 851 182 895 149C995 79 873 68 881 123',7)+
   l(iris,'M577 338C628 198 853 276 1063 155',5)+
   l(w,'M663 316C768 227 978 330 1157 160',3)+
   layer(leaf(b,662,286,56,.41)+leaf(p,795,230,78,.59)+leaf(iris,990,198,63,.37)+leaf(blue,1099,173,23,.5),'leaves')+
   slope(k,'M0 415Q464 447 712 329Q898 332 1200 225')+
   f(shade,'M629 415Q830 429 897 307Q928 259 1080 230L1001 281L1072 275L923 323Q914 375 839 404Z M883 342Q919 274 855 252Q926 265 944 297Z M931 304Q1053 247 1038 198Q1068 251 1029 274Z')+
   f(ink,'M845 392Q893 317 912 302L939 287L863 409Z')+
   slope(ink,'M0 409Q400 376 756 391Q1052 370 1200 305')
 const haze=stars([686,140,6],[1104,175,3],[1004,68,4,p])+
   e(a,891,161,145)+e(h,891,161,108)+moon(891,161,83,p)+
   layer(f(i,'M589 248L833 219L1137 234L842 236Z M989 166L1136 144L1200 146L1114 161Z')+
     f(w,'M744 186L833 174L966 177L872 192Z M907 245L1040 257L824 253Z'),'haze')+
   slope(j,'M0 371L633 329L775 275L1031 289L1200 238')+
   slope(k,'M0 400L594 364L778 306L1200 273')+
   f(ridge,'M782 351L987 308L957 346L887 335Z M578 376L829 335L774 375L676 383Z')+
   f(shade,'M1018 322L1113 186L1128 187L1200 280V440H1037Z M723 388L788 319L837 357Z')+
   f(light,'M540 420L1200 268V302L976 344Z M1017 303L1200 226L1200 241Z')+
   slope(ink,'M0 400Q340 412 663 374L745 397L827 440H912L1200 328')
 const fan=stars([612,199,5,b],[716,75,3],[1002,93,4],[1090,131,6,p],[1137,66,3])+
   f(h,'M0 411Q542 432 711 249Q860 110 1029 221Q1110 224 1200 92V440H0Z')+
   f(k,'M0 432Q885 372 914 202Q1138 311 1200 136V440H0Z')+
   layer(f(iris,'M696 317L742 110L758 194L822 58L802 213L838 141L849 330Z')+
    f(b,'M782 337L868 203L997 175L1031 79L1052 193L1176 74L1046 325Z')+
    f(ice,'M720 341L824 155L801 256L930 128L902 234L1050 115L989 280L1167 141L1069 328Z')+
    f(w,'M746 351L833 243L812 315L985 183L933 301L1068 240L1008 321Z'),'curtain')+
   slope(blue,'M0 404L593 344L738 289L853 341L973 293L1048 342L1200 237')+
   slope(shade,'M0 415Q766 385 902 354Q1050 319 1200 290')+
   f(ice,'M710 440L881 356L1009 343L943 375L988 372L836 440Z')+
   f(ink,'M0 429L651 354L830 395L647 440H0Z M998 440L1200 274V440Z')
 return ['weather','Cosmic weather','Kosmisches Wetter',[
  plate('rain','Star shower','Sternenschauer','A shower of stars breaks the still surface of a blue lake.','Ein Schauer aus Sternen durchbricht die stille Oberfläche eines blauen Sees.',rain,'pulse','shower'),
  plate('storm','Across the ravine','Über der Schlucht','A fork of light connects two cloud banks to the ridge below.','Ein Blitz verbindet zwei Wolkenbänke mit dem Kamm darunter.',storm,'soft','fork'),
  plate('snow','Between the clouds','Zwischen den Wolken','Snow crystals fall from a violet moon into an ocean of clouds.','Schneekristalle fallen vor einem violetten Mond in ein Wolkenmeer.',snow,'rise','flurry'),
  plate('front','Cloud breaker','Wolkenbrecher','A curling wave of cloud nearly hides a violet sun.','Eine aufrollende Wolkenwelle verdeckt fast die violette Sonne.',front,'pulse','spindrift'),
  plate('fog','Above the fog','Über dem Nebel','Pine tips and a distant moon emerge from rolling banks of mist.','Kiefernwipfel und ein ferner Mond ragen aus rollenden Nebelbänken.',fog,'wash','mist'),
  plate('rainbow','Bridge of colour','Farbenbrücke','A band of colour arches over a gap in the clouds.','Ein Farbband spannt sich über eine Lücke in der Wolkendecke.',rainbow,'soft','bow'),
  plate('spiral','A quiet eye','Das stille Auge','A spiral storm turns in the channel between two headlands.','Ein Wirbelsturm dreht sich in der Meerenge zwischen zwei Landspitzen.',spiral,'turn','eye'),
  plate('gust','Against the wind','Gegen den Wind','Leaves rise on a gust above the wind-bent trunk of a tree.','Eine Böe hebt Blätter über den windgebeugten Stamm eines Baums.',gust,'glide','leaves'),
  plate('haze','The last crescent','Die letzte Sichel','Strips of mist cross a crescent moon and a narrow peak.','Dunststreifen ziehen vor einer Mondsichel und einem schmalen Gipfel vorbei.',haze,'wash','haze'),
  plate('fan','Northern curtain','Vorhang im Norden','A fan of polar light bathes an icy channel in turquoise.','Ein Fächer aus Polarlicht taucht eine eisige Fahrrinne in Türkis.',fan,'soft','curtain')
 ]]
}

function distance({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,moon}) {
 // The river catches the light in a sequence of widening bends.
 const valley=stars([745,127,7,b],[674,198,2],[1141,153,3],[1074,92,7,p])+
   e(a,928,242,179)+e(h,928,242,143)+e(i,928,242,106)+e(iris,928,242,85)+
   f(light,'M689 191H880L753 197Z M928 214L1142 218L1012 222Z')+
   slope(j,'M0 374L579 344L763 214L870 263L928 248L1010 270L1128 195L1200 170')+
   slope(k,'M0 424L581 326L705 296L796 248L873 281L926 276L1072 305L1200 232')+
   slope(blue,'M0 432L755 323L946 285L1200 304')+
   f(ice,'M919 285C1016 287 910 301 889 308Q826 326 937 332C1064 350 911 380 791 440H603C707 389 1027 352 884 340Q764 328 880 304Q955 290 919 285Z')+
   layer(fleck(w,921,299,49)+fleck(light,862,322,55)+fleck(w,936,352,78)+fleck(w,809,399,141),'silt')+
   slope(ridge,'M0 415L614 310L720 297L840 339L567 389L363 440H987L1078 364L1017 312L1168 254L1200 257')+
   slope(shade,'M0 380L483 373L681 344L758 352L582 402L501 440H864L1030 393L1200 304')+
   pine(ink,638,378,.7)+pine(ink,667,370,1.08)+pine(ink,698,373,.68)+
   slope(ink,'M0 397Q332 393 707 365L538 440H990L1200 375')
 const canyon=stars([704,123,7],[1002,56,4],[777,59,2])+
   e(a,933,184,158)+e(h,933,184,111)+moon(933,184,73,p)+
   slope(j,'M0 419L558 349L685 223L802 249L864 307L922 267L963 310L1082 221L1200 161')+
   slope(i,'M0 405L571 322L723 233L797 296L843 279L886 319L961 312L1200 264')+
   f(ridge,'M441 437L683 247L722 140L800 138L842 182L851 266L901 298L862 440Z M1007 294L1044 214L1082 167L1200 164V440H944Z')+
   f(b,'M700 243L812 158L840 187L858 283L829 257L814 222L807 316Z M1058 246L1138 186L1117 310L1078 358L995 331Z')+
   slope(shade,'M0 399L571 357L652 246L731 156L762 210L717 237L784 244L758 262L810 270L872 339L822 368L604 440H913L982 378L1013 274L1092 238L1098 119L1153 59L1200 61')+
   f(ice,'M885 325L916 318L960 332L920 342L887 359L907 365L879 368L853 370L922 335Z')+
   f(ink,'M0 416L546 356L679 282L678 333L714 320L736 354L798 382L758 440H0Z M1099 203L1168 143L1200 148V440H865L981 388L1062 334Z')+
   layer(stars([850,233,6,w],[916,172,8,b],[976,262,4],[950,130,3]),'rift')
 const towers=stars([686,97,5,p],[801,168,2],[1035,78,8,b],[1101,114,3])+
   e(h,944,217,154)+e(w,944,217,128)+
   slope(j,'M0 418L563 328L719 236L769 261L923 235L985 215L1200 278')+
   slope(ridge,'M0 437L627 344L699 284L774 133L821 229L853 257L887 195L926 43L984 186L1027 242L1095 137L1200 315')+
   f(shade,'M774 133L749 242L770 231L723 335L842 291L819 231Z M928 44L933 192L894 253L836 344L1018 311L983 201Z M1095 137L1074 247L1104 235L1043 324L1169 309Z')+
   f(light,'M738 206L774 133L810 207L777 181L785 216L765 180L764 193Z M886 195L926 43L982 190L934 132L948 186L921 148L903 176L908 148Z M1062 191L1095 137L1134 199L1097 174L1105 204L1084 175Z')+
   f(ice,'M926 43L919 112L885 192Z M744 196L774 133L766 175Z M1072 175L1095 137L1084 170Z')+
   layer(f(j,'M746 266Q966 198 1178 252L902 234Z')+f(light,'M600 318L846 255L1009 258L863 264Z'),'veil')+
   slope(blue,'M0 410C589 407 696 240 878 311L992 351L1200 242')+
   slope(shade,'M0 418Q506 379 772 351Q924 322 1133 374L1200 325')+
   slope(ink,'M0 394L572 373L692 354L944 395L1200 386')
 const fjord=stars([735,148,5],[862,71,3],[1004,74,7,p],[1127,130,4])+
   slope(a,'M0 371C773 411 673 210 995 96Q1061 83 1200 31')+
   slope(h,'M0 389L708 306L802 170L937 211L997 172L1200 143')+
   slope(i,'M0 425L640 332L768 217L930 246L1074 178L1200 265')+
   f(k,'M506 440L683 302L1200 290V440Z')+
   f(ice,'M721 259L816 203L916 226L980 174L1091 258L1054 316L988 306L928 317L830 301L740 316Z')+
   f(light,'M722 259L817 201L921 220L991 180L1078 257L1046 252L977 270L949 264L921 277L846 253L810 271Z')+
   f(blue,'M811 271L832 300L835 259L848 313L895 266L868 314L928 304L947 268L953 316L1049 257L1048 299L1011 319L1066 306L1068 322L721 320L728 263Z')+
   f(ice,'M720 322L1086 318L994 355L1010 348L923 366L932 353L809 387L855 367Z')+
   layer(fleck(w,886,331,113)+fleck(blue,934,356,68)+fleck(light,873,381,148)+fleck(light,757,402,110),'calving')+
   slope(ridge,'M0 383L624 337L751 189L793 247L834 323L663 361L773 374L679 440H1037L1108 367L1020 330L1090 272L1160 157L1200 129')+
   slope(ink,'M0 417L561 370L695 282L733 346L629 382L702 399L580 440H981L1158 349L1096 322L1200 220')
 const lakes=stars([642,113,7],[909,74,3],[1099,89,6,p])+
   e(h,815,204,115)+e(p,815,204,85)+e(j,1026,157,68)+e(b,1026,157,51)+
   slope(i,'M0 375L607 341L719 262L820 284L916 205L977 264L1063 247L1200 163')+
   slope(k,'M0 412L642 325L750 285L849 315L945 244L1068 285L1200 224')+
   f(j,'M475 440L647 316L920 311L966 282L1200 281V440Z')+
   f(iris,'M762 319L875 315L862 333L881 336L844 352L858 354L817 378L789 368L811 355L778 352L784 344L734 334Z')+
   f(blue,'M989 287H1064L1044 298L1060 302L1024 313L994 305L1001 298Z')+
   layer(fleck(w,806,336,113)+fleck(ice,827,355,78)+fleck(w,1027,300,67),'reflections')+
   f(shade,'M608 326L725 315L608 352L733 394L616 440H0V385Z M918 313L965 299L982 315L1125 334L931 346L968 372L1187 389L1200 295L1153 271L1200 213V440H979L899 368L928 339L884 324Z')+
   pine(shade,918,336,.43)+pine(shade,930,334,.55)+pine(shade,943,333,.31)+
   slope(ink,'M0 402L514 363L726 379L822 440H962L1184 333L1200 342')
 // The last sunlight fits inside the opening in the basalt.
 const arch=stars([714,172,5],[836,71,3],[1138,105,6,p])+
   slope(a,'M0 438Q700 383 819 161Q971 76 1200 108')+
   slope(h,'M0 391L649 316L829 231L944 263L1200 171')+
   e(iris,944,279,67)+
   slope(k,'M0 430L633 355L818 322L1200 315')+
   f(ice,'M913 324L971 322L932 339L964 354L892 422L799 440L939 356L913 341Z')+
   f(ridge,'M651 368L753 271L763 197L845 126L951 86L1047 101L1117 178L1149 275L1200 266V440H1038L1041 230L1001 189L948 165L892 181L847 255L822 361Z')+
   f(blue,'M750 199L842 126L951 86L1047 101L1106 168L987 129L888 173L822 177L743 258Z')+
   f(shade,'M657 339L778 273L786 227L866 181L966 143L1068 186L1138 316L1200 271V440H1018L1039 262L1007 207L957 181L908 196L872 220L839 297L805 352Z')+
   f(ink,'M0 440V382L430 403L605 344L757 315L803 237L828 238L794 330L859 347L796 369L591 405L744 440Z M935 440L1011 337L1082 310L1044 253L1166 315L1200 284V440Z')+
   layer(fleck(light,944,327,52)+fleck(w,915,367,67)+fleck(b,845,403,84),'sundown')
 const desert=stars([679,155,8],[826,72,3],[992,26,3],[1109,139,7,p])+
   e(a,998,177,128)+e(h,998,177,108)+moon(998,177,84,p)+
   layer(f(i,'M612 297Q868 185 1042 250L825 231Z M921 194L1220 123V146Z')+
    l(w,'M738 256Q878 207 1080 233',2),'sand')+
   slope(j,'M0 418Q529 395 691 304Q862 206 980 294Q1078 326 1200 173')+
   slope(k,'M0 389Q425 388 650 329Q765 299 901 349Q1042 257 1200 233')+
   f(blue,'M784 278Q773 306 988 344L714 389L858 344Z M1014 385Q1133 360 1200 233V440H882Z')+
   slope(ridge,'M0 403Q638 479 853 317Q1073 350 1200 291')+
   f(shade,'M850 318Q757 387 1003 408L842 440H458Q768 397 850 318Z')+
   f(ice,'M593 440Q896 365 964 381Q754 408 729 440Z')+
   slope(ink,'M0 377Q473 349 741 440H835Q1061 389 1200 322')
 const needles=stars([754,113,7],[817,88,3],[940,46,3],[987,134,6,p],[1143,83,4])+
   slope(a,'M0 421C606 449 655 269 854 173Q1017 97 1200 111')+
   f(h,'M554 402C789 330 803 141 1200 152V226Q988 130 919 301Z')+
   f(ice,'M684 391C775 361 846 169 1200 161Q862 224 828 392Z')+
   layer(trail(b,870,165,64,1.19)+sp(870,165,23,w)+sp(944,135,6,w)+sp(1022,107,9,w),'meteor')+
   slope(i,'M0 374L485 362L656 292L750 304L975 323L1200 212')+
   pine(ridge,717,346,1.18)+pine(ridge,759,335,.73)+pine(ridge,1043,291,.97)+pine(ridge,995,324,.82)+
   slope(blue,'M0 387L543 358L748 318L902 356L1200 244')+
   pine(shade,666,374,1.9)+pine(shade,807,363,1.29)+pine(shade,955,372,1.13)+pine(shade,1097,300,1.62)+
   slope(shade,'M0 381L483 367L671 352L846 380L1033 318L1200 237')+
   pine(ink,722,410,1.53)+pine(ink,1148,354,2.4)+
   slope(ink,'M0 426L470 382L855 423L1146 319L1200 336')+
   f(j,'M778 440L934 399L919 375L863 371L930 369L978 406L918 440Z')
 const mesa=stars([762,101,6,b],[937,157,3],[1140,68,6,p])+
   e(i,1069,172,102)+e(iris,1069,172,85)+
   slope(h,'M0 409L660 310L869 238L1024 297L1072 240L1200 259')+
   slope(j,'M0 427L609 332L861 279L1012 319L1200 283')+
   f(ridge,'M512 412L735 284L774 161L926 155L965 184L993 293L1111 346L813 413Z')+
   f(light,'M760 155L926 148L970 183L904 168L809 189Z')+
   f(blue,'M920 164L910 287L959 339L1005 307L987 192Z')+
   f(ink,'M707 313L762 166L877 170L829 195L793 297L882 271L886 172L911 172L924 260L953 314L925 345Z')+
   layer(f(i,'M608 277L713 262L876 279L680 276Z M1010 194L1160 186L1200 194L1179 201Z')+fleck(w,1100,195,103),'cirrus')+
   slope(shade,'M0 421L480 360L601 370L788 284L969 337L1062 363L1200 296')+
   f(ice,'M501 440L989 364L934 341L1117 311L985 344L1042 365L636 440Z')+
   f(ink,'M0 440V386L667 376L832 336L662 410L421 440Z M821 440L1165 338L1200 361V440Z')
 const limb=stars([636,206,6],[776,143,3],[958,62,7,p],[1124,102,3],[1011,192,6])+
   f(a,'M0 432C821 470 703 75 1200 41Q910 -13 793 138Q693 431 0 371Z')+
   e(h,886,209,111)+e(p,886,209,81)+e(light,886,209,57)+
   layer(f(ice,'M626 264L885 211L1127 189L886 217Z')+sp(886,214,119,w),'sunrise')+
   slope(j,'M0 440C636 455 733 98 1200 248')+
   slope(blue,'M0 440C646 461 755 113 1200 258')+
   slope(ink,'M0 440C670 458 762 126 1200 283')+
   f(shade,'M372 440Q780 254 946 246L876 258L932 276L793 318L810 335L636 369L539 440Z M1024 359L1111 286L1200 315V440H1144Z')+
   f(iris,'M457 440Q716 307 875 261L806 292L799 309L733 332L664 355Z M786 308L997 282L1054 302L996 307L965 298Z')+
   f(ice,'M728 251Q1014 236 1120 285L948 258Z')+
   stars([622,336,3,w],[641,333,2,ice],[660,345,3,ice],[904,292,2,w],[913,291,3,ice],[950,287,2,w])
 return ['distance','Horizons','Horizonte',[
  plate('valley','The first bend','Die erste Biegung','A river carries the first light of dawn through layers of blue hills.','Ein Fluss trägt das erste Morgenlicht durch die blauen Hügel.',valley,'wash','silt'),
  plate('canyon','The blue cleft','Die blaue Schlucht','A thin crescent shines between steep walls above a silvery stream.','Eine schmale Mondsichel leuchtet zwischen steilen Wänden über einem silbrigen Bach.',canyon,'wink','rift'),
  plate('towers','Three pinnacles','Drei Zinnen','A white sun silhouettes three jagged snow-capped peaks.','Vor der weißen Sonne zeichnen sich drei schneebedeckte Gipfel ab.',towers,'wash','veil'),
  plate('fjord','The glacier mouth','Das Gletschertor','An ice shelf sends blue reflections across the water of a fjord.','Eine Eiskante wirft blaue Reflexe auf das Wasser eines Fjords.',fjord,'wash','calving'),
  plate('lakes','Two reflections','Zwei Spiegelbilder','Each of two moons lights up a separate lake beyond a pine-covered spit.','Zwei Monde beleuchten je einen See beiderseits einer Landzunge mit Kiefern.',lakes,'wash','reflections'),
  plate('arch','Through the basalt','Durch den Basalt','The sun shines through a basalt arch onto the water below.','Durch einen Basaltbogen fällt das Sonnenlicht auf das Wasser.',arch,'pulse','sundown'),
  plate('desert','The moving ridge','Der wandernde Kamm','Wind carries a veil of sand across a crescent above the dunes.','Über den Dünen zieht der Wind einen Sandschleier vor die Mondsichel.',desert,'sail','sand'),
  plate('needles','Pine window','Waldlichtung','A meteor lights a clearing between tall pines.','Ein Meteor erhellt eine Lichtung zwischen hohen Kiefern.',needles,'glide','meteor'),
  plate('mesa','The high table','Der Tafelberg','A river bends around the foot of a steep plateau at moonrise.','Bei Mondaufgang windet sich ein Fluss um den Fuß eines steilen Hochplateaus.',mesa,'wash','cirrus'),
  plate('sphere','Beyond the night side','Jenseits der Nachtseite','A sun rises over the blue atmosphere of a world still dotted with lights.','Eine Sonne steigt über der blauen Atmosphäre einer Welt auf, auf deren Nachtseite noch Lichter brennen.',limb,'pulse','sunrise')
 ]]
}
