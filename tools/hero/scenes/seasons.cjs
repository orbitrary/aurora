module.exports=({dark,p,b,g,w,a,j,k,t,f,l,e,o,slate,teal,lilac,spark,ink,shade,violet,orchid,star,glints,scene})=>[
 scene('eclipse-penumbra','Penumbra','Halbschatten',
  'A small moon crosses a bright disc and casts a widening cone of shadow.',
  'Ein kleiner Mond zieht vor eine helle Scheibe und wirft einen breiten Schattenkegel.',16,
  star(p,368,81,0.42)+e(p,434,46,1.4)+e(b,502,73,1)+
  f(a,'M295 220Q345 150 450 140Q526 137 600 72V220Z')+
  e(j,433,137,41)+e(p,433,137,32)+
  f(lilac,'M451 125L600 49V179L451 152Z')+
  f(shade,'M461 119L600 69V169L452 150Z')+
  f(slate,'M456 132L600 93V158L455 138Z')+
  l(b,'M466 103L600 56M461 151L600 174')+
  t(-39.36,-10.96,e(slate,467,137,35)+e(shade,467,137,30)+
   l(w,'M438 123Q452 100 476 105M451 166Q469 178 487 158',1.2),0,1.08)+
  l(teal,'M430 139Q429 116 452 103')+
  glints(star(w,443,115,0.62)+star(w,491,151,0.41)+e(w,553,115,1.5)+e(w,577,163,1.8))),

 scene('grazing-transit','Grazing transit','Streifender Transit',
  'A small moon grazes the rim of a bright star on a tilted path.',
  'Auf einer geneigten Bahn streift ein kleiner Mond den Rand eines hellen Sterns.',14,
  star(p,375,62,0.42)+e(p,495,39,1.4)+e(b,564,44,1)+
  f(a,'M293 220C402 207 402 105 471 64Q549 36 600 51V220Z')+
  e(lilac,497,129,88,71)+e(p,497,129,78,64)+e(orchid,497,129,68,55)+e(w,497,129,57,45)+
  t(-32.36,-12.84,e(slate,459,96,24)+
   l(w,'M450 91Q459 81 472 86M508 158Q529 153 541 141',1.25),0,1.04)+
  l(b,'M365 142Q452 101 568 76L600 65',1.25,'2 4')+
  l(teal,'M434 68Q453 57 466 77')+
  l(p,'M343 151L395 130',1.8,'2 5')+
  glints(star(violet,477,103,0.4)+star(w,428,113,0.3)+e(teal,551,80,2.1)+e(teal,580,71,1.7))),

 scene('moonlet-shepherd','Shepherd moonlet','Hirtenmond',
  'A small moon sits in a clear gap between bands of planetary rings.',
  'Ein kleiner Mond liegt in einer Lücke zwischen den Ringen eines Planeten.',13,
  star(p,376,103,0.42)+e(p,450,59,1.4)+e(b,562,44,1)+
  f(a,'M262 220Q424 187 600 28V220Z')+
  f(j,'M329 211Q449 103 600 65V83Q452 133 352 217Z')+
  f(p,'M354 220Q453 144 600 93V115Q518 144 452 182L397 220Z')+
  f(b,'M410 220Q493 159 600 135V150Q525 166 457 220Z')+
  e(g,496,145,54,39)+e(slate,496,145,38,28)+
  f(k,'M465 151Q473 123 499 120Q522 121 530 136Q496 129 465 151Z')+
  l(p,'M407 166Q482 64 600 69')+
  l(teal,'M398 201Q432 168 444 166M539 129L598 109')+
  glints(star(w,493,122,0.75)+star(spark,454,148,0.4)+star(w,529,131,0.4)+e(w,562,132,2)+e(w,407,197,1.4))),

 scene('moonrise-parallax','Moonrise parallax','Mondaufgang mit Parallaxe',
  'Two moons of different sizes overlap above a jagged mountain range.',
  'Zwei unterschiedlich große Monde überlagern sich über einer gezackten Bergkette.',13,
  star(p,374,97,0.42)+e(p,419,64,1.4)+e(b,559,46,1)+
  f(a,'M311 220Q398 186 424 116Q483 60 600 70V220Z')+
  e(j,492,110,67)+e(b,492,110,58)+e(slate,477,117,47)+e(lilac,547,125,36)+e(shade,540,129,29)+
  f(ink,'M0 220Q255 219 357 203L412 170 453 196 489 188 536 199 571 164 600 174V220Z')+
  l(lilac,'M453 197L489 188 536 199M521 62Q550 82 550 108',1.75)+
  l(teal,'M432 113Q432 66 481 54M518 116Q538 85 571 107')+
  f(p,'M302 220L412 170 453 197 412 187Z')+
  f(b,'M493 220L566 164 600 182 574 181Z')+
  glints(star(w,549,109,0.62)+star(w,568,139,0.41)+star(w,460,67,0.3)+e(w,411,148,1.3))),

 scene('polar-midnight','Polar midnight','Polarmitternacht',
  'A thin arc of daylight follows the curve of a planet above a dark plain.',
  'Ein schmaler Bogen aus Tageslicht folgt dem Planetenrand über einer dunklen Ebene.',14,
  star(p,387,92,0.42)+e(p,474,67,1.4)+e(b,543,48,1)+
  f(a,'M330 220Q357 98 600 48V220Z')+
  f(j,'M358 220Q394 118 472 98Q524 80 600 98V220Z')+
  f(p,'M386 220Q420 114 518 107Q559 105 600 122V220Z')+
  f(slate,'M393 220Q438 125 518 118Q557 117 600 132V220Z')+
  f(lilac,'M438 161Q470 128 520 126Q555 125 578 141Q540 133 501 141Q469 149 438 161Z')+
  f(ink,'M0 220Q236 217 368 208L508 213 600 200V220Z')+
  f(b,'M387 211Q449 79 600 122L600 130Q453 87 387 211Z')+
  f(slate,'M221 220L351 214 411 207 492 216 600 198V220Z')+
  l(w,'M413 169Q473 89 583 120',3)+
  star(w,504,115)+
  glints(star(w,513,112,0.62)+star(spark,425,141,0.39)+star(w,553,124,0.38)+e(w,455,85,1.1))),

 scene('red-moon-night','Umbral moon','Mond im Kernschatten',
  'A reddish moon hangs in a broad band of shadow above a distant ridge.',
  'Ein rötlicher Mond steht in einem breiten Schattenband über einem fernen Bergrücken.',15,
  star(p,357,121,0.42)+e(p,403,83,1.4)+e(b,484,49,1)+
  f(a,'M295 220Q404 194 600 41V220Z')+
  f(j,'M434 108L600 23V129L482 179Z')+
  f(lilac,'M431 114Q552 62 600 35V120L480 177Z')+
  f(slate,'M444 116Q541 87 600 46V111Q514 134 466 173Z')+
  t(-153.76,-52.84,e(dark?'#F58FA5':'#DE819F',468,137,42)+
   f(dark?'#854365':'#744067','M426 135Q452 111 506 117Q523 161 485 177Q432 186 426 135Z')+
   l(lilac,'M432 135Q463 115 502 123M442 162Q464 173 491 164',1.25),0,1.32)+
  f(ink,'M0 220L201 216 308 202 394 207 455 189 534 201 600 177V220Z')+
  l(p,'M324 219L403 206 440 210',1.6)+
  l(w,'M417 121Q443 97 513 119',1.3)+
  glints(t(-153.76,-52.84,star(w,450,110,0.48)+star(w,528,92,0.3)+e(w,580,148,1.4)+e(w,410,149,1.3),0,1.32))),

 scene('terminator-chain','The three dawns','Dreifacher Morgen',
  'Three moons in different phases follow a diagonal path.',
  'Drei Monde in unterschiedlichen Phasen folgen einer schrägen Bahn.',11,
  star(p,378,100,0.42)+e(p,461,62,1.4)+e(b,503,38,1)+
  f(a,'M257 220Q370 205 419 157Q498 97 600 59V220Z')+
  f(j,'M317 220Q423 139 514 117L600 81V116Q516 144 414 181L349 220Z')+
  e(b,395,181,29)+e(slate,391,177,25)+e(lilac,471,136,42)+e(slate,464,126,37)+e(p,551,85,51)+
  e(slate,534,78,32)+
  l(teal,'M310 210L364 191M417 166L434 155M508 115L519 107',1.5,'3 6')+
  o(p,550,86,50,50,2)+
  glints(star(w,408,193,0.5)+star(w,493,147,0.52)+star(w,580,107,0.62)+e(w,524,141,1.5)+e(w,437,150,1.7))),

 scene('vernal-node','Vernal node','Frühlingspunkt',
  'Two tilted orbits cross at bright markers above the curve of a planet.',
  'Zwei geneigte Umlaufbahnen kreuzen sich an leuchtenden Markierungen über dem Rand eines Planeten.',12,
  star(p,351,81,0.42)+e(p,423,51,1.4)+e(b,509,40,1)+
  f(a,'M311 220Q366 140 471 132L600 58V220Z')+
  f(j,'M360 220Q454 168 600 151V220Z')+
  f(b,'M410 220Q487 163 600 180V220Z')+
  l(p,'M347 183C347 153 407 105 469 82C518 62 563 56 569 74C576 91 526 133 478 156C424 184 347 203 347 183Z')+
  l(k,'M380 96C420 60 495 88 524 136C549 180 517 200 481 188C438 177 356 120 380 96Z')+
  e(b,457,85,11)+e(p,457,85,6.84)+e(teal,516,136,6)+
  l(b,'M426 77L459 85 478 94',2.2)+
  glints(star(w,457,85,0.8)+star(w,516,136,0.5))),

 scene('waxing-limb','Waxing limb','Zunehmende Sichel',
  'Small craters dot the illuminated edge of a waxing moon.',
  'Kleine Krater zeichnen sich am beleuchteten Rand eines zunehmenden Mondes ab.',16,
  star(p,373,88,0.42)+e(p,431,46,1.4)+e(b,540,36,1)+
  f(a,'M320 220C408 163 442 65 600 55V220Z')+
  e(j,493,121,93,76)+e(lilac,493,121,82,68)+e(slate,470,119,61,63)+
  f(p,'M493 55Q561 57 574 121Q564 146 541 158L533 132 547 117 526 103 535 83Z')+
  f(b,'M516 173L538 158 561 156Q567 154 573 146Q552 187 508 188Z')+
  f(ink,'M0 220H344L390 203 456 209 500 197 565 202 600 188V220Z')+
  o(teal,535,88,5,3,1.4)+o(b,552,126,9,6,1.6)+o(teal,526,150,4,2,1.4)+
  l(w,'M499 56Q531 58 555 81')+
  glints(star(w,569,109,0.6)+star(w,543,165,0.38)+star(w,526,68,0.34)+e(w,382,158,1.2)+o(k,545,97,8,4,1,true))),

 scene('winter-terminator','Winter terminator','Winterliche Schattengrenze',
  'A row of sunlit peaks follows the edge of night on a frozen moon.',
  'Eine Reihe sonnenbeschienener Gipfel säumt die Nachtgrenze eines Eismondes.',14,
  star(p,370,71,0.42)+e(p,433,42,1.4)+e(b,561,66,1)+
  f(a,'M291 220Q365 172 442 118Q535 90 600 44V220Z')+
  e(j,481,125,86)+e(b,481,125,78)+e(slate,491,117,67)+
  f(p,'M412 157L430 146 442 164 464 158 476 174 499 167 527 176 498 199Q441 208 412 157Z')+
  f(ink,'M0 220Q237 216 329 203Q449 197 514 207L600 197V220Z')+
  f(teal,'M419 157L430 146 442 158 430 153Z')+
  f(w,'M453 163L464 158 477 176 465 169Z')+
  f(lilac,'M490 172L501 168 514 173 505 178Z')+
  l(b,'M373 215L431 201 480 217')+
  l(w,'M412 122Q410 87 445 70',1.6)+
  glints(f(w,'M415 155L430 146 441 164 432 159 426 161ZM463 159L476 174 484 171 478 177Z')+
   star(w,526,164,0.62)+e(w,436,61,2)))
]
