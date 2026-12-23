// Botanical and animal scenes, followed by mineral optics. The sky is part of each drawing.
const inks=require('./nature-ink.cjs')
module.exports=art=>[gardens(inks(art)),wildlife(inks(art)),facets(inks(art))]

function gardens({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,moon}) {
 // The fissure in the planet continues as a stem. Leaves reach into its halo.
 const seedling=stars([680,191,2],[813,107,8],[1110,92,3],[1145,189,2])+
   e(a,931,219,179)+e(h,931,219,132)+e(i,931,219,92)+
   slope(k,'M0 398Q417 411 715 307Q938 232 1200 315')+
   slope(shade,'M0 432Q406 436 740 328L870 303L909 310L965 287L1062 296L1200 276')+
   f(ink,'M0 440L467 416L816 333L913 316L887 345L972 378L954 440Z M1200 440V319L1010 332L958 359L1014 384L967 440Z')+
   f(ice,'M927 309L948 311L913 345L981 378L926 440H885L963 381L899 344Z')+
   l(blue,'M937 310Q910 221 944 161',7)+
   f(iris,'M929 282Q821 288 752 183Q916 169 929 282Z')+
   f(p,'M927 277Q926 178 753 183L848 211Z')+
   f(blue,'M927 242Q924 141 1093 134Q1023 225 927 242Z')+
   l(light,'M788 201Q885 222 925 273M930 235Q978 182 1053 150',2.4)+
   layer(sp(953,127,47,p)+sp(953,127,22,light)+e(b,984,99,3),'first-light')
 // Petals grow longer along the prevailing wind. The falling petals become the stream.
 const flower=t(974,202,
   rep(12,z=>t(0,0,f([iris,blue,p][z%3],'M0 0Q-31 -71 0 -138Q31 -79 0 0Z')+f(light,'M-2 -25L0 -107L3 -54Z'),19+z*30,[.91,1.14,1.2,1.24,1.02,.92,.78,.74,.98,.87,1,1.02][z]))+
   e(ink,0,0,35)+e(ice,0,0,22)+sp(0,0,19,w))
 const bloom=stars([652,100,7],[814,207,2],[1099,43,2])+
   slope(a,'M0 346C425 377 719 390 866 210Q984 66 1200 35')+
   slope(h,'M0 389Q588 430 822 285Q984 191 1200 235')+
   slope(i,'M0 423C620 362 693 410 920 317Q1060 250 1200 267')+
   l(shade,'M967 210Q987 296 1121 375',9)+leaf(blue,1048,335,54,.96)+flower+
   slope(shade,'M0 437Q630 341 795 395Q1041 411 1200 306')+
   slope(ink,'M0 408Q315 371 750 425Q960 441 1200 359')+
   layer(f(iris,'M843 263Q760 272 746 323Q812 310 843 263Z M724 334Q674 323 621 354Q704 351 724 334Z')+f(b,'M624 366L587 359L546 377Z'),'petals')
 const fern=stars([720,176,3],[764,103,7],[1107,161,7],[1149,205,2])+
   slope(a,'M0 389C555 445 762 325 808 198S1048 104 1200 20')+
   slope(j,'M0 410Q449 440 709 303Q875 188 1019 258T1200 224')+
   slope(i,'M0 406Q409 454 764 311Q891 249 1056 294T1200 264')+
   e(w,1027,168,77)+
   l(shade,'M751 397Q906 369 913 211C925 44 1088 109 1051 193C1025 243 962 206 982 165Q998 143 1013 169',9)+
   leaf(blue,822,359,-70,1.16)+leaf(shade,862,326,-52,1.4)+leaf(iris,889,288,-37,1.15)+
   leaf(p,905,252,-32,.92)+leaf(iris,913,212,-21,1.02)+leaf(b,927,167,0,.7)+
   leaf(shade,858,332,105,1.42)+leaf(blue,887,296,87,1.2)+leaf(iris,903,266,72,.82)+
   layer(sp(1013,171,15,ice)+sp(1098,265,14,w)+sp(766,206,11,p),'pearl')+
   slope(shade,'M0 401C279 441 539 385 708 372S972 400 1200 326')+
   slope(ink,'M0 435Q476 397 732 411Q994 435 1200 346')
 const petal=(x,z,rot,q,c)=>t(x,z,f(c,'M0 0C-49 -43 -32 -89 0 -145C32 -86 47 -52 0 0Z')+f(w,'M-1 -15L0 -116L3 -43Z'),rot,q)
 const lotus=stars([674,121,2],[757,193,7],[1133,78,3],[1068,174,6])+
   e(h,914,167,116)+e(w,914,167,93)+
   slope(j,'M0 361L635 313L762 240L840 275L1015 273L1200 211')+
   slope(k,'M0 375Q547 314 849 306L1200 302')+
   f(h,'M557 440L842 318H1031L792 440Z')+
   e(shade,926,312,157,12)+e(blue,777,354,89,10)+e(shade,1106,368,101,15)+
   petal(924,306,0,1.1,p)+petal(923,306,32,1,iris)+petal(927,306,-38,1.05,iris)+
   petal(925,306,-67,1,b)+petal(925,306,69,1.03,b)+petal(925,306,3,.68,blue)+
   layer(fleck(light,925,339,121)+fleck(light,931,354,78)+fleck(p,887,374,95)+fleck(w,842,390,129),'ripples')+
   slope(ink,'M0 373Q469 344 765 440L1044 440L1200 399')+
   l(shade,'M1178 440L1158 291M1169 413Q1122 360 1120 337M1193 439L1199 264',5)
 const husk=stars([657,121,3],[858,77,5],[1087,177,7],[1080,63,2])+
   slope(a,'M0 385Q643 409 810 245C953 100 1099 270 1200 136')+
   slope(i,'M0 386Q468 496 823 317C960 248 1078 307 1200 229')+
   l(j,'M736 263C888 141 1134 202 1189 90',9)+
   slope(shade,'M0 379Q461 404 776 340Q988 309 1200 390')+
   l(ink,'M744 364Q910 309 843 180',8)+leaf(blue,819,302,63,.92)+leaf(p,825,299,-41,.7)+
   f(iris,'M841 227Q792 174 791 112Q830 143 864 187L931 140Q888 221 841 227Z')+
   f(blue,'M841 227Q823 160 851 94Q886 201 841 227Z')+
   f(light,'M842 198L850 128L853 186Z')+sp(842,214,11,ice)+
   layer(stars([892,146,11,p],[941,121,8],[972,110,3],[1020,102,13,p],[1051,90,3],[1131,53,8]),'seed-light')+
   slope(ink,'M0 438L373 398Q718 348 829 353Q1050 371 1200 438')
 // Moons hang at the weight-bearing tips of the old tree.
 const orchard=stars([742,89,6],[620,230,3],[828,257,2],[1115,45,2])+
   slope(h,'M0 412Q686 415 781 246C845 136 1100 187 1200 72')+
   slope(j,'M0 403Q617 447 864 285Q963 232 1200 217')+
   slope(k,'M0 400L448 363L726 386L969 314L1200 295')+
   f(dark?ridge:shade,'M854 392C978 334 916 264 886 222Q818 165 680 221Q781 143 894 207Q811 135 808 67Q844 165 935 189Q924 131 979 56Q942 135 955 169Q1016 78 1176 112Q1008 114 956 207Q1002 165 1177 203Q1056 191 967 241Q988 349 1032 391Z')+
   f(ink,'M893 375Q981 340 915 218Q963 248 956 300Q948 357 980 374Z')+
   l(dark?ridge:shade,'M728 197V231M850 137V172M1040 134V224M1137 194V238M982 147V168',3)+
   moon(728,230,28,blue)+moon(850,171,18,b)+moon(1137,239,24,p)+moon(982,168,19,w)+
   layer(moon(1040,223,43,iris)+sp(1056,206,12,w),'moon-fruit')+
   slope(shade,'M0 418Q414 456 792 377Q988 321 1200 399')+
   slope(ink,'M0 435Q478 417 833 388L971 365L1200 425')
 const vine=stars([697,238,8],[754,113,3],[1040,64,3],[1099,138,8,p])+
   e(h,937,234,121)+e(w,937,234,96)+
   slope(j,'M0 426Q420 441 690 308T1200 285')+
   f(ridge,'M771 373L781 168L823 96L901 65L1013 70L1077 128L1103 346L1030 351L1028 171L988 124L921 114L866 139L835 196L840 372Z')+
   f(shade,'M778 336L795 166L822 130L783 301Z M837 205L873 130L958 99L1029 125L1060 179L1060 341L1023 359L1017 193L993 157L931 129L882 148Z')+
   l(blue,'M687 401C701 216 878 373 860 285S708 246 819 151Q934 30 1018 86',8)+
   leaf(shade,757,305,-58,.92)+leaf(iris,808,306,42,.61)+leaf(blue,783,219,-56,.81)+
   leaf(p,814,153,-8,.75)+leaf(shade,925,86,-66,.7)+
   layer(stars([737,316,24,p],[847,294,19,ice],[780,197,17,w],[877,108,27,b],[1014,84,17,ice]),'blossoms')+
   slope(ink,'M0 420L542 385L678 323L757 315L864 358L921 413L1025 326L1200 278')+
   f(i,'M719 440L889 372L873 346L930 307L895 349L942 374L850 440Z')
 const fan=stars([647,176,3],[950,92,8],[1135,242,3],[700,102,5])+
   e(p,1039,224,79)+
   slope(h,'M0 373Q466 381 756 291L1200 308')+
   slope(j,'M0 387L672 351L810 313L1200 312')+
   f(w,'M1004 312H1094L1056 324H1091L989 340L1058 348L903 384L943 353L980 335L936 331Z')+
   layer(fleck(iris,1039,320,72)+fleck(w,998,356,80)+fleck(ice,983,367,110),'salt')+
   f(ink,'M661 402Q801 324 841 251L852 255Q806 365 720 401Z')+
   t(848,257,rep(12,z=>t(0,0,f([blue,ridge,shade,b][z%4],'M0 0L-21 -146L-5 -167L0 -142L6 -166L21 -146Z'),-123+z*16,1.15-(Math.abs(6-z)*.083))))+
   sp(849,252,11,w)+
   slope(shade,'M0 432Q368 372 681 372Q887 363 966 440')+
   slope(ink,'M0 440Q433 357 728 403L894 440')
 const sail=(x,z,r,q)=>t(x,z,l(shade,'M0 0Q-12 32 0 78',3)+e(iris,0,81,8,17)+rep(9,m=>t(0,0,l(blue,'M0 0L0 -61',2)+e(b,0,-61,4),m*20-80)),r,q)
 const pollen=stars([669,143,6],[833,203,3],[1080,237,2],[1121,71,7,p])+
   slope(h,'M0 397Q713 387 870 177Q936 88 1200 5')+
   f(g,'M581 395C939 281 920 98 1200 72V440Z')+
   slope(j,'M0 404Q570 373 749 321Q1041 261 1200 122')+
   l(w,'M827 302Q1097 233 1199 100',3)+
   layer(sail(781,258,54,.67)+sail(934,170,41,1.12)+sail(1073,101,29,.52),'parachutes')+
   slope(ridge,'M0 431Q369 392 762 381Q897 371 1200 250')+
   slope(shade,'M0 440Q270 421 542 368Q730 313 862 440L1022 440L1200 326')+
   f(ink,'M541 390Q622 347 653 286L639 344L692 289L673 355L745 338L691 396Z')
 const bouquet=stars([660,246,3],[717,139,8],[983,65,3],[1083,114,9],[1163,181,4])+
   slope(a,'M0 420Q617 418 799 237T1200 77')+
   slope(j,'M0 418Q554 455 796 303T1200 169')+
   slope(k,'M0 389Q631 444 858 323T1200 263')+
   f(blue,'M903 375L766 175L864 230L938 98L970 238L1098 184L993 370Z')+
   f(shade,'M903 375L849 222L932 272L980 210L993 370Z')+
   l(ink,'M928 360Q900 228 789 197M945 360Q956 192 938 123M961 360Q967 241 1081 204',6)+
   layer(sp(789,197,51,p)+sp(938,123,62,iris)+sp(1081,204,41,b)+stars([789,197,22,w],[938,123,29,w],[1081,204,18,w]),'constellation')+
   slope(ink,'M0 403C402 441 595 416 844 356Q1004 308 1200 396')+
   f(ridge,'M662 440L882 351L997 348L940 370L970 374Z')
 return ['flora','Celestial gardens','Himmelsgärten',[
  plate('sprout','First light','Erstes Licht','Two leaves unfold above a luminous crack in the crust.','Über einem leuchtenden Spalt in der Kruste entfalten sich zwei Blätter.',seedling,'pulse','first-light'),
  plate('bloom','The last petals','Die letzten Blütenblätter','A stellar flower sheds two petals into a valley of light.','Eine Sternblume verliert Blütenblätter über einem Tal aus Licht.',bloom,'drift','petals'),
  plate('fern','A curl of sky','Himmelsspirale','A fern curls around the light at the heart of a moon.','Ein Farn rollt sich um das Licht im Herzen eines Mondes.',fern,'wink','pearl'),
  plate('lotus','Moon pond','Mondteich','A lotus casts violet ripples across the moon’s reflection.','Ein Lotos zieht violette Kreise durch das Spiegelbild des Mondes.',lotus,'wash','ripples'),
  plate('seed','Leaving the pod','Aufbruch','A seed pod opens onto a trail of stars.','Aus der offenen Samenkapsel steigt ein Strom kleiner Sterne.',husk,'track','seed-light'),
  plate('orchard','Crescent harvest','Sichelernte','Five crescent moons hang from the branches of a bent tree.','Fünf Mondsicheln hängen an den Ästen eines gebogenen Baums.',orchard,'swing','moon-fruit'),
  plate('vine','The old gateway','Das alte Tor','A flowering vine winds around a ruined arch over a stream.','Eine blühende Ranke umschlingt den Torbogen über einem Bach.',vine,'soft','blossoms'),
  plate('fan','Palm at low tide','Palme bei Ebbe','A fan palm leans out over the bright tidal flats.','Eine Fächerpalme neigt sich über das helle Watt.',fan,'wash','salt'),
  plate('pollen','On the updraft','Im Aufwind','Three winged seeds rise from a slope on a blue current.','Drei Flugsamen steigen vom Hang mit einem blauen Luftstrom auf.',pollen,'glide','parachutes'),
  plate('trio','Three starflowers','Drei Sternblumen','Three long stems lift bright stars above a violet ridge.','An drei langen Stängeln leuchten Sterne über einem violetten Kamm.',bouquet,'pulse','constellation')
 ]]
}

function wildlife({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,y,t,f,l,e,o,rep,sp,moon}) {
 const halfMoth=f(iris,'M0 -21Q69 -102 149 -93C143 -34 75 -1 46 3C124 23 64 74 59 107Q27 80 0 20Z')+
   f(blue,'M130 -77Q116 -16 11 -3Q24 -35 130 -77Z M22 11Q98 35 50 78Z')+
   moon(72,-43,18,w)+e(ice,53,36,10)+l(light,'M21 -18L50 -38M50 4Q88 34 68 55',2)
 const moth=stars([740,77,2],[664,142,8],[1150,123,3],[841,284,2])+
   e(h,1003,146,111)+e(w,1003,146,88)+
   slope(i,'M0 419Q524 389 810 325C935 296 1124 259 1200 176')+
   slope(ridge,'M0 427Q625 444 843 312Q1102 199 1200 293')+
   l(blue,'M596 348Q666 287 832 284Q971 283 980 183',1.8,'2 8')+
   layer(t(945,194,halfMoth+'<g transform="scale(-1 1)">'+halfMoth+'</g>'+
    l(ink,'M0 -27Q4 -55 37 -81M-1 -27Q-7 -61 -34 -73',3)+
    e(ink,0,9,10,47)+e(ink,0,-29,12)+f(w,'M0 -22L3 15L0 41L-3 15Z'),22),'visitor')+
   slope(shade,'M0 389Q569 474 799 371Q1090 287 1200 308')+
   l(ink,'M521 440Q677 376 731 278M1200 395Q1090 376 1070 246',5)+
   leaf(ink,670,361,-42,.84)+leaf(ink,703,318,64,.55)+leaf(ink,731,278,-17,.48)+leaf(ink,1106,338,-65,1.05)+leaf(ink,1082,290,43,.86)+leaf(ink,1071,251,-23,.63)
 const bird=(x,z,q,c)=>t(x,z,f(c,'M-49 -7Q-12 -13 -3 0Q15 -15 41 -25Q8 -1 -2 8Q-15 -4 -49 -7Z'),-15,q)
 const swallow=e(a,1002,155,126)+e(dark?i:h,1002,155,105)+
   slope(i,'M0 380C456 378 792 275 902 278Q1073 283 1200 177')+
   slope(blue,'M0 377Q435 428 683 327Q926 257 1200 259')+
   f(ice,'M290 440C609 306 773 404 928 300Q904 337 825 349C636 386 687 378 577 440Z')+
   l(w,'M489 428Q528 405 691 378M769 361Q886 343 915 319',3)+
   slope(ink,'M0 390L315 399L616 333L748 352L538 386L363 440H1200V317L992 399L735 403L605 440')+
   stars([700,212,7,b],[807,98,2],[1068,43,3,p])+bird(705,138,.67,iris)+bird(765,165,.38,blue)+
   layer(f(ink,'M928 189Q867 131 852 53Q915 113 979 155Q997 131 1023 145L1041 145L1029 157Q1029 170 1011 186Q1088 190 1168 248Q1071 208 987 228Q943 219 913 211L781 265L885 192L765 180Z')+
     f(b,'M928 189Q905 151 879 103L977 178L1006 175L974 196Z')+
     f(w,'M909 204Q981 200 1028 157L985 207Z')+e(light,1012,152,3),'swift')
 // The whale surfaces through the low edge of the nebula. The second crest cuts its jaw.
 const whale=stars([684,119,6],[847,45,2],[1108,257,2],[1050,182,6])+
   slope(a,'M0 371Q703 391 980 232Q1127 148 1200 58')+
   slope(h,'M0 430C744 379 1035 370 1200 80')+
   e(i,832,217,112)+e(w,832,217,87)+
   f(blue,'M664 265C689 149 876 162 986 219Q1056 244 1088 130L1111 128Q1087 282 959 309C826 334 702 309 664 265Z')+
   f(dark?shade:ink,'M664 264Q670 167 816 174Q901 173 990 221Q902 203 817 216L766 243Z M1087 145Q1076 107 1013 90Q1083 84 1102 112Q1130 70 1193 74Q1123 100 1108 144Z')+
   f(ice,'M674 267Q745 269 819 242L815 288L715 300Z')+
   f(iris,'M827 233Q918 242 948 310Q880 304 827 233Z')+
   e(w,780,221,5)+l(w,'M672 261Q745 271 777 248',3)+
   layer(f(b,'M771 169Q759 118 702 117Q762 101 772 150Q760 88 821 72Q783 97 771 169Z')+stars([695,106,3],[732,88,7],[783,74,3],[829,66,8,p]),'spray')+
   slope(k,'M0 389Q470 389 651 290Q711 270 844 298C994 333 1014 250 1200 275')+
   f(light,'M521 344Q633 293 685 282Q756 273 861 306Q765 293 711 298L631 313Z')+
   slope(shade,'M0 413C636 409 574 238 939 345Q1080 382 1200 295')+
   f(ink,'M0 437Q561 421 748 342Q632 406 1028 440Z')+fleck(ice,978,376,121)+fleck(w,844,338,62)
 const tentacles=f(iris,'M802 209C765 131 878 91 916 158Q950 216 904 247L865 270L802 266Z')+
   f(blue,'M806 184Q822 150 870 154Q830 170 830 201Z')+
   e(light,889,221,16)+e(ink,894,222,10)+e(w,896,218,3)+
   l(iris,'M817 251Q775 199 743 253T675 266 M823 266Q812 337 752 310Q713 293 725 336 M859 254Q833 374 907 347Q922 334 910 317 M884 258C896 333 1004 302 974 254Q956 235 945 263 M903 245Q962 210 989 236T1046 235',20)+
   l(blue,'M810 264Q760 257 782 223 M845 262Q862 306 823 331T831 374 M872 269C892 349 975 304 1001 346',14)+
   l(light,'M830 277Q815 339 753 315 M895 279C904 302 962 307 974 276',3,'2 9')
 const octopus=f(a,'M0 403Q630 420 691 181Q763 57 1085 67L1200 51V440H0Z')+
   slope(j,'M0 429Q641 431 716 172C844 102 1109 153 1200 64')+
   f(k,'M672 440L951 124L998 122L792 440Z M791 440L1011 122L1024 118L858 440Z')+
   f(blue,'M0 438Q319 412 533 379L712 289L678 380L610 440Z M1200 88L1126 208L1113 323L1000 384L1090 440H1200Z')+
   f(ink,'M976 108Q1025 95 1087 109L1070 120L993 122Z')+
   f(p,'M1018 98L1041 35V98Z M1046 46L1077 98H1046Z')+
   tentacles+layer(o(b,951,205,6,6,3)+o(ice,963,184,9,9,2)+e(w,972,152,3)+sp(934,174,10,w),'bubbles')+
   slope(shade,'M0 440L576 377L645 273L719 375L800 402L905 380L1036 351L1112 246L1200 201')+
   f(ink,'M495 440L650 395L628 342L691 396L752 440Z M925 440L1032 391L1091 389L1200 238V440Z')
 const crane=stars([724,151,3],[663,104,8],[791,81,3],[1110,222,6])+
   slope(a,'M0 388L508 379L665 326L797 149L967 290L1116 172L1200 237')+
   slope(j,'M0 377L491 354L670 301L796 368L925 278L1006 303L1200 106')+
   f(w,'M1050 258L1200 106L1150 196L1132 180L1124 202L1109 196Z M626 298L667 284L755 342L688 309L682 331Z')+
   slope(i,'M0 415L567 389L762 307L907 369L1200 259')+
   layer(f(iris,'M733 199L797 141L888 217L915 65L966 178L1132 91L974 249L864 263L792 162Z')+
   f(b,'M797 141L888 217L864 263L792 162Z M915 65L966 178L916 200Z M865 263L1004 151L974 249Z')+
   f(shade,'M864 263L1090 317L1004 151Z')+
   f(p,'M864 263L1004 151L917 253Z')+l(w,'M797 145L865 251L1003 153',2),'origami')+
   slope(shade,'M0 407L488 368L597 356L730 389L867 408L993 360L1079 389L1200 306')+
   f(ink,'M693 440L1098 403L1200 342V440Z')
 const fox=e(h,915,201,146)+e(w,915,201,125)+stars([691,105,6],[1079,123,3],[775,246,2],[1121,71,7,p])+
   slope(j,'M0 375Q525 410 749 284Q1011 250 1200 216')+
   slope(i,'M0 388L504 385L842 326L952 359L1200 277')+
   pine(ridge,718,312,1.08)+pine(ridge,742,321,.8)+pine(blue,1114,302,1.34)+
   slope(ridge,'M0 418L680 359L740 287L832 356L951 376L1200 278')+
   f(ink,'M876 331L892 278L913 233L911 199L948 144L961 212C988 226 1034 292 997 338L957 354Z')+
   f(iris,'M956 220Q1033 288 986 332L936 322Q980 266 956 220Z')+
   f(light,'M905 239L927 260L909 326L896 326L899 286L882 294Z')+
   f(iris,'M907 207L884 171L913 173L950 144L959 216L911 258L864 223Z')+
   f(light,'M863 220L920 230L956 207L907 262Z')+
   f(ink,'M865 220L882 220L872 229Z M897 203L914 206L904 211Z M939 163L946 192L929 183Z')+
   layer(f(p,'M930 311C970 330 1015 276 1080 270Q1070 350 929 336Z')+f(light,'M1040 280Q1057 273 1080 270L1061 311L1057 301L1042 305Z'),'tail')+
   slope(shade,'M0 433L616 371L744 390L859 322L984 339L1200 295')+
   slope(ink,'M0 438Q589 436 792 361L845 362L971 395L1200 343')+pine(ink,1185,348,2.1)
 // The orbit turns into a second wake behind the tail.
 const ray=e(h,1084,106,92)+e(i,1084,106,65)+
   f(p,'M1022 87A65 65 0 0 0 1149 111Q1074 155 1022 87Z')+
   l(b,'M1154 72C1278 36 1020 152 826 120C676 88 655 302 804 301',2)+
   stars([712,82,9,p],[849,189,5],[1189,228,2],[648,181,2])+
   slope(j,'M0 430Q474 378 689 324C927 405 969 286 1200 212')+
   slope(k,'M0 402Q568 374 779 350C941 330 998 423 1200 292')+
   layer(l(dark?i:ink,'M932 257C840 269 769 339 711 268C665 208 762 176 838 204',4)+
   f(blue,'M943 276Q870 252 800 125Q938 202 1036 198L1075 176L1070 240L1111 272Q1034 254 979 330Q943 371 882 404Q919 297 943 276Z')+
   f(ink,'M801 125Q918 195 1040 201L1068 189L1067 240Q999 220 935 256L894 223Z')+
   f(ice,'M828 150L961 221L930 226L956 242Q899 217 828 150Z M1041 254Q949 323 907 369Q943 308 977 282Z')+
   e(w,1044,219,3)+stars([1002,207,3,w],[989,214,3,w],[980,206,2,w]),'glider')+
   slope(ridge,'M0 380Q561 470 725 389Q840 355 905 398Q1043 383 1200 333')+
   slope(shade,'M0 433Q522 394 774 420T1200 383')
 const fish=t(927,218,f(blue,'M112 -4C57 -89 -29 -41 -76 -11L-148 -77Q-115 0 -148 63L-78 7Q45 80 112 -4Z')+
   f(iris,'M-71 -13Q-18 -62 12 -84L71 -37Q35 -45 -71 -13Z M-73 7L13 57L-37 60Z')+
   f(ice,'M100 6Q40 56 -77 3Q36 22 100 6Z')+moon(12,-10,28,w)+e(ink,75,-12,9)+e(w,77,-14,3),-33)
 const leap=e(a,951,189,143)+e(w,951,189,116)+stars([698,94,5],[792,218,3],[1128,141,7,p])+
   slope(i,'M0 376Q573 421 745 282Q800 277 851 309L1096 316L1200 224')+
   slope(k,'M0 391L641 317L1200 316')+
   f(ice,'M923 316H1022L894 440H599Z')+
   l(b,'M768 331Q880 125 1029 133Q1117 143 1149 266',2,'3 9')+
   fish+layer(stars([794,279,9,w],[777,283,4,p],[751,303,7,p],[816,324,6,w],[753,329,3,w]),'spray')+
   e(blue,772,346,97,5)+e(w,784,343,64,3)+fleck(w,886,373,81)+fleck(blue,929,339,72)+
   slope(shade,'M0 387L560 317L719 397L555 440H1010L1200 312')+l(ink,'M1085 440Q1119 327 1118 266M1128 440L1167 255M1024 440L1078 317',5)
 const owl=e(h,937,178,153)+e(w,937,178,116)+
   stars([757,130,6],[683,163,3],[1061,47,3],[1117,111,8,p])+
   slope(i,'M0 433Q523 401 890 265L1200 211')+
   pine(ridge,675,385,1.57)+pine(ridge,750,393,1.53)+pine(ridge,1082,282,.95)+
   slope(shade,'M0 435Q699 389 854 333L1200 219')+
   f(ink,'M443 440L629 379L901 318L1004 306L1113 247L1152 0H1200V440Z')+
   f(shade,'M1132 440L1160 104L1200 41L1169 227L1185 323Z')+
   f(ridge,'M1188 61Q1071 140 1052 26Q1057 90 1188 38Z')+
   f(ink,'M817 325L1028 292L1133 216V277L947 333Z')+
   f(iris,'M894 312Q841 278 867 200L851 131L923 160L994 117L976 195Q1011 284 949 312Z')+
   f(ink,'M859 146Q928 191 985 133Q975 237 918 237Q866 230 859 146Z')+
   e(light,895,193,21)+e(light,950,187,23)+
   e(ink,901,193,12)+e(ink,957,187,14)+
   layer(e(w,904,189,4)+e(w,960,180,4)+sp(966,154,10,w),'eye')+
   f(ice,'M913 213L934 211L920 230Z')+
   f(b,'M863 221Q911 255 882 286Q852 259 863 221Z M979 208Q954 233 966 294Q996 259 979 208Z')+
   l(w,'M906 246L916 257L927 245M920 273L930 282L941 268',4)
 const swan=e(i,999,203,119)+e(iris,999,203,103)+stars([737,139,3],[844,81,6],[1143,162,9],[664,218,2])+
   slope(h,'M0 429Q685 289 912 316L1200 230')+
   slope(k,'M0 422L655 329L1200 305')+
   f(i,'M976 322H1069L1002 440H682Z')+
   e(shade,916,327,157,8)+
   f(light,'M754 217Q856 227 952 281C991 229 914 180 1005 147Q1048 141 1049 170Q1040 191 1014 176C976 169 962 212 992 253Q1041 318 944 328Q807 339 754 217Z')+
   f(j,'M781 242Q847 285 921 288L838 301Q947 318 998 290Q964 336 874 325Z')+
   f(ice,'M1038 170L1082 196L1034 181Z')+e(ink,1034,164,5)+l(blue,'M824 256Q885 303 954 289',4)+
   layer(fleck(w,914,351,170)+fleck(light,956,379,102)+fleck(b,898,401,133),'wake')+
   f(shade,'M0 416Q548 341 813 382L503 440H0Z M1028 440Q1149 385 1200 284V440Z')+
   f(ink,'M0 440L493 384L661 405L537 440Z M1190 440L1121 311L1182 367L1200 257V440Z')
 return ['fauna','Forms in the sky','Formen am Himmel',[
  plate('moth','Moon markings','Mondflecken','A moth catches the moonlight between dark leaves.','Zwischen dunklen Blättern fängt ein Falter das Mondlicht ein.',moth,'rise','visitor'),
  plate('swallow','Along the bend','Am Flussbogen','Three swallows follow a silver bend in the river.','Drei Schwalben folgen dem silbernen Bogen des Flusses.',swallow,'glide','swift'),
  plate('whale','First breath','Erster Atemzug','A whale surfaces at moonrise and sends a spray of stars into the air.','Beim Mondaufgang taucht ein Wal auf und stößt eine Fontäne aus Sternen aus.',whale,'lift','spray'),
  plate('jelly','The visitor below','Besuch aus der Tiefe','An octopus watches a sailing boat from the depths of a blue inlet.','In einer tiefblauen Bucht beobachtet ein Krake ein Segelboot von unten.',octopus,'rise','bubbles'),
  plate('crane','The folded pass','Der gefaltete Pass','The folds of a paper crane trace the slopes of an icy pass.','Die Falten eines Papierkranichs folgen den Hängen eines vereisten Passes.',crane,'glide','origami'),
  plate('fox','Forest lookout','Am Waldrand','A violet fox sits on a ridge between the pines at moonrise.','Ein violetter Fuchs sitzt bei Mondaufgang auf einem Kamm zwischen Kiefern.',fox,'soft','tail'),
  plate('ray','Cloud rider','Wolkenreiter','A ray trails a loop of light from a planet into the clouds.','Ein Rochen zieht eine Leuchtspur vom Planeten in die Wolken.',ray,'drift','glider'),
  plate('fish','Over the moon','Mondsprung','A silver-finned fish leaps through an arc of droplets over the reeds.','Ein Fisch mit silbernen Flossen springt durch einen Bogen aus Tropfen über dem Schilf.',leap,'pulse','spray'),
  plate('owl','The last watch','Die letzte Wache','A wide-eyed owl perches on a branch against the silver moon.','Vor dem silbernen Mond sitzt eine Eule mit großen Augen auf einem Ast.',owl,'wink','eye'),
  plate('swan','Violet wake','Violette Spur','A white swan glides across the violet reflection of a moon.','Ein weißer Schwan gleitet durch das violette Spiegelbild eines Mondes.',swan,'wash','wake')
 ]]
}

function facets({ink,shade,ridge,blue,ice,light,iris,dark,slope,fleck,stars,pine,leaf,trail,plate,layer,p,b,n,g,w,a,h,i,j,k,d,u,v,y,t,f,l,e,o,rep,sp,moon,rock}) {
 const spike=(x,z,r,q=1,c=iris,front=blue)=>t(x,z,
  f(c,'M-40 0L-46 -159L0 -225L45 -158L39 -5Z')+
  f(front,'M-7 0L-12 -130L45 -158L39 -5Z')+
  f(ice,'M-46 -159L-3 -224L-12 -130Z')+
  f(light,'M-46 -159L-3 -224L-25 -174L-12 -130Z M-34 -139L-31 -136L-29 -40Z')+
  f(ink,'M-7 0L-11 -97L39 -8Z'),r,q)
 const quartz=stars([657,217,7,b],[803,79,3],[1117,64,5,p])+
   e(h,974,213,147)+e(w,974,213,124)+
   slope(j,'M0 413L542 350L676 313L852 344L1200 219')+
   slope(i,'M0 426L627 357L771 271L935 390L1200 262')+
   f(ridge,'M390 440L862 271L1007 302L1110 269L1200 322V440Z')+
   spike(925,336,11,1.3)+spike(873,351,-24,.9,shade,iris)+spike(971,355,37,.88,b,shade)+
   spike(797,365,-43,.46)+spike(929,359,-10,.56,p,shade)+spike(996,366,62,.44)+
   layer(sp(902,305,23,w)+sp(1005,98,15,w)+sp(1071,256,11,ice),'seams')+
   slope(shade,'M0 395L469 400L696 354L799 338L855 350L956 324L1060 357L1200 282')+
   f(ink,'M0 440L432 422L841 366L704 415L849 389L784 440Z M913 440L1200 364V440Z')
 // A geode breaks open into a cave. The far river is visible between the teeth.
 const cave=e(a,918,217,209)+e(h,918,230,177)+e(k,938,226,124)+e(iris,973,237,85)+
   slope(blue,'M0 422L598 359L787 330L885 262L938 294L1200 208')+
   f(ice,'M954 290L908 328L950 348L850 375L919 389L786 440H643L859 391L811 378L929 347L893 329Z')+
   f(ridge,'M642 359L703 181L822 86L1002 40L1200 42V440H1034L1084 278L1040 141L947 104L836 167L796 225L763 359Z')+
   f(shade,'M664 357L763 185L918 75L1068 65L1200 159V0H944L791 80L668 195Z')+
   spike(767,206,125,.31)+spike(731,244,106,.44,blue,shade)+spike(751,264,80,.25)+
   spike(1142,202,-112,.5,p,shade)+spike(1078,122,-150,.37)+spike(1082,311,-74,.36)+spike(1092,329,-62,.48)+
   slope(ink,'M0 395L610 331L649 306L671 209L790 113L743 227L780 318L852 366L601 404L476 440H965L1021 319L1107 295L1140 169L1200 110')+
   layer(sp(930,187,24,w)+stars([868,221,6,p],[960,137,3],[993,175,8,b]),'cavern')
 const drop=stars([673,102,7],[734,203,2],[1141,135,3])+
   slope(a,'M0 392Q635 418 783 259L935 160L1200 33')+
   slope(h,'M0 423L676 334L873 197L1200 290')+
   f(ridge,'M744 0L821 49L891 40L936 118L951 48L1035 76L1091 23L1200 94V0Z')+
   f(ink,'M835 0L893 32L936 118L929 43L967 19L1039 57L1140 0Z')+
   f(blue,'M911 0L937 96L970 25L991 27L965 16Z')+
   slope(k,'M0 427L435 368L761 342L1200 311')+
   e(i,932,351,192,25)+e(iris,932,349,109,14)+e(ice,932,346,75,7)+
   layer(f(iris,'M936 132L1016 252L978 313L897 313L858 252Z')+
    f(b,'M936 132L1016 252L978 313L950 247Z')+
    f(ice,'M936 132L858 252L948 247L901 225Z')+f(shade,'M858 252L950 247L978 313Z')+
    sp(906,222,21,w),'briolette')+
   slope(shade,'M0 434L600 371L741 394L613 431L1002 440L1103 389L1200 373')
 const pearl=stars([741,111,8],[1106,67,3],[819,222,2],[1164,213,7,p])+
   f(a,'M0 396C388 378 714 377 818 158Q917 43 1122 42Q983 121 995 256Q1044 323 1200 173V440H0Z')+
   f(i,'M0 428Q559 411 788 287Q922 229 1083 248T1200 164V440H0Z')+
   e(k,934,188,109)+e(blue,934,188,87)+e(light,934,188,70)+
   f(ice,'M865 179Q878 245 965 236Q990 225 1003 187Q1000 248 942 258Q853 255 865 179Z')+
   layer(sp(886,144,28,w)+e(iris,965,211,4)+e(p,954,220,2),'opalescence')+
   f(ridge,'M677 201L799 273L937 302L1072 266L1200 128V440L744 410Z')+
   f(blue,'M677 201L806 332L781 265L902 400L1009 307L1144 244L1200 128V440L827 440Z')+
   f(iris,'M775 234L935 315L1127 189L1006 342L914 391Z')+
   f(ice,'M775 234L937 339L1127 189L935 315Z')+
   slope(ink,'M0 406L534 413L676 372L851 399L803 327L930 398L1095 289L1075 347L1200 264')
 const gem=stars([715,201,3],[1095,154,7],[1130,75,2])+
   slope(h,'M0 431L543 334L776 256L1200 87')+
   slope(i,'M0 424L566 345L795 314L1200 136')+
   slope(ridge,'M0 420L546 371L750 369L1200 165')+
   t(958,210,f(p,'M-148 -42L-78 -108H78L148 -42L0 117Z')+
     f(b,'M-148 -42H148L0 117Z')+
     f(ice,'M-148 -42L-78 -108L-57 -42L0 -108L62 -42L78 -108L148 -42Z')+
     f(iris,'M-57 -42L0 117L62 -42Z')+
     f(light,'M-78 -108H0L-58 -42Z M-148 -42H-129L-43 54Z')+
     f(shade,'M69 -42L148 -42L0 117Z'),-15)+
   layer(sp(1022,72,22,w)+sp(824,198,12,w),'flashes')+
   slope(shade,'M0 421L445 394L648 364L871 305L899 294L1002 256L1115 248L1200 189')+
   f(ice,'M441 440L711 363L1010 277L898 331L957 315L673 412L810 376L548 440Z')+
   f(ink,'M715 440L1080 308L1037 342L1200 272V440Z')
 // The debris stream shares a tangent with the rim of the planet.
 const stream=stars([654,122,6],[1021,47,3],[803,65,2],[1160,251,7,p])+
   slope(a,'M0 417C736 363 765 196 1200 16')+
   slope(j,'M0 418C680 390 800 240 1200 106')+
   slope(g,'M0 428C654 410 928 296 1200 205')+
   l(iris,'M519 369C851 316 943 165 1185 56',2.4)+
   slope(i,'M0 437Q456 419 752 348Q1151 272 1200 281')+
   slope(blue,'M0 440Q668 431 840 361Q969 304 1200 292')+
   slope(shade,'M0 440Q655 440 848 364Q1004 311 1200 304')+
   layer(rock(665,320,18,i,blue)+rock(732,314,26,b,shade)+rock(804,268,16,i,iris)+
    rock(874,247,45,p,iris)+rock(942,198,11,ice,b)+rock(1021,144,72,i,blue)+rock(1143,94,33,p,shade)+
    stars([705,299,5,p],[834,291,4],[939,180,4],[977,243,9],[1131,62,4]),'shards')
 const prism=stars([762,149,3],[1060,46,6],[874,58,2],[1141,291,4])+
   slope(a,'M0 422L705 303L971 203L1200 84')+
   slope(i,'M0 403L690 300L879 291L1200 84')+
   slope(k,'M0 387L654 314L901 326L1200 185')+
   f(iris,'M701 367L908 82L1084 359Z')+
   f(b,'M908 82L1084 359L870 352Z')+
   f(ice,'M908 82L745 322L880 281Z')+
   f(shade,'M880 281L1025 347L753 346Z')+
   f(p,'M981 202L1200 115V147L993 224Z')+
   f(blue,'M994 224L1200 153V191L1007 244Z')+
   f(ice,'M1008 244L1200 199V232L1021 264Z')+
   layer(f(w,'M584 174L806 218L978 202L1020 263L802 228Z')+sp(606,181,22,w)+sp(809,225,17,w),'spectrum')+
   slope(shade,'M0 416L579 358L715 349L857 324L992 351L1200 313')+
   f(ink,'M634 440L764 378L889 360L857 393L1200 363V440Z')
 const cube=stars([735,122,6],[791,235,2],[1154,205,5,p])+
   slope(a,'M0 397L590 341L1200 87')+
   slope(j,'M0 420L778 338L1200 129')+
   slope(k,'M0 391L479 360L795 322L1200 268')+
   f(h,'M587 440L936 274L1098 305L823 440Z')+
   f(blue,'M746 287V163L938 65L1062 126V268L889 367Z')+
   f(iris,'M745 287V163L889 226V367Z')+
   f(i,'M745 163L938 65L1062 126L889 226Z')+
   f(ice,'M745 163L937 90L1051 129L888 217Z')+
   l(light,'M751 169L888 228L1058 130M888 228V358',5)+
   f(p,'M974 273L928 211L939 98L1043 130Z')+
   layer(sp(975,224,64,w)+sp(960,156,11,w)+sp(920,263,7,w),'inside')+
   f(ice,'M595 422L893 372L714 440Z')+
   slope(shade,'M0 415L460 381L598 357L773 327L829 331L808 356L876 374L759 408L524 440H853L1013 367L1124 280L1200 273')
 const iceStar=(x,z,q,c)=>t(x,z,rep(6,m=>t(0,0,l(c,'M0 0V-112 M-23 -89L0 -64L23 -89M-16 -57L0 -40L16 -57',7)+
   f(c,'M0 -105L-8 -123L0 -135L8 -123Z'),m*60)),14,q)
 const salt=stars([698,190,8],[789,95,2],[1133,167,5,p])+
   e(h,947,195,152)+e(w,947,195,126)+
   slope(j,'M0 425L612 348L818 229L909 310L1097 313L1200 178')+
   slope(i,'M0 384L575 348L799 311L956 388L1200 270')+
   f(light,'M718 351L781 253L912 331L840 309L806 282L815 314L771 296Z M982 336L1200 216L1151 264L1141 248L1101 293L1111 275Z')+
   layer(iceStar(944,186,.94,blue)+iceStar(772,221,.19,b)+iceStar(1098,253,.28,p)+sp(944,186,25,ice),'snowflake')+
   slope(blue,'M0 395L475 389L835 338L954 408L1200 312')+
   slope(shade,'M0 422L695 393L819 381L974 427L1200 378')
 const grain=stars([711,109,6],[1172,158,4],[1113,60,8,p],[831,156,3])+
   slope(h,'M0 409C776 439 760 102 923 85Q625 282 968 440')+
   slope(j,'M0 407Q769 423 824 200C798 370 1133 374 1200 264')+
   t(961,225,l(iris,'M-145 60C-466 -121 282 -168 244 -3',6)+l(b,'M-195 51C-368 -117 351 -178 235 44',2)+
    rock(0,0,96,iris,blue)+
    l(w,'M189 82C-38 119 -158 66 -231 11',5)+l(p,'M256 21C103 115 -182 92 -228 7',3)+
    layer(rock(-171,51,13,blue,shade)+rock(69,83,36,k,iris)+rock(156,61,24,ice,blue)+
     rock(-72,82,18,b,shade)+rock(102,-89,17,p,shade)+rock(-201,-4,25,k,iris)+rock(-103,-60,11,b,shade),'belt'),-21)+
   slope(ridge,'M0 398Q441 353 784 421Q1031 458 1200 298')+
   slope(ink,'M0 411Q515 399 724 440H979Q1178 391 1200 361')
 return ['prism','Crystals','Kristalle',[
  plate('quartz','Quartz ridge','Quarzkamm','Blue quartz points grow through a fissure on a lunar ridge.','Blaue Quarzspitzen sprießen aus einer Spalte auf einem Mondrücken.',quartz,'wink','seams'),
  plate('cavity','Inside the geode','In der Druse','Crystalline walls frame a stream leading towards the open sky.','Zwischen Kristallwänden schlängelt sich ein Bach ins Freie.',cave,'pulse','cavern'),
  plate('drop','A moment before','Kurz davor','A faceted drop hangs above a pool at the tip of a stalactite.','Unter einem Stalaktiten schwebt ein facettierter Tropfen über einem Becken.',drop,'rise','briolette'),
  plate('pearl','Shell of light','Lichtschale','A luminous pearl rests in a shell of folded crystal.','Eine leuchtende Perle ruht in einer Schale aus gefaltetem Kristall.',pearl,'pulse','opalescence'),
  plate('gem','Buried fire','Verborgenes Feuer','A seam of light breaks through the rocks below a violet diamond.','Unter einem violetten Diamanten bricht eine leuchtende Ader durch das Gestein.',gem,'wink','flashes'),
  plate('stream','At the edge of orbit','Am Rand der Umlaufbahn','A stream of stones arcs away from the curved limb of a planet.','Ein Strom aus Felsbrocken zieht in einem Bogen vom Planetenrand fort.',stream,'glide','shards'),
  plate('prism','Split light','Geteiltes Licht','A crystal mountain splits a star’s light into three bands.','Ein Kristallberg spaltet das Licht eines Sterns in drei Farbbänder.',prism,'pulse','spectrum'),
  plate('cube','A frozen star','Gefrorener Stern','A star shines through a cube caught in a crack in the ice.','Ein Stern leuchtet durch einen Würfel in einem Riss im Eis.',cube,'pulse','inside'),
  plate('salt','Crystal descent','Kristallfall','A large ice crystal drifts into a hollow between snowy peaks.','Ein großer Eiskristall schwebt in die Senke zwischen verschneiten Gipfeln.',salt,'turn','snowflake'),
  plate('grain','The broken ring','Der zerbrochene Ring','Small fragments orbit a violet rock above a crater rim.','Kleine Splitter umkreisen einen violetten Felsen über dem Kraterrand.',grain,'turn','belt')
 ]]
}
