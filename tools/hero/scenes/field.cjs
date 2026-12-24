module.exports=({p,b,g,w,a,j,k,t,f,l,e,o,slate,teal,lilac,spark,ink,shade,steel,violet,star,glass,glints,scene})=>[
 scene('bathymetry-plate','Bathymetry plate','Reliefkarte',
  'Contour lines on a tilted survey plate show the hollow beneath it.',
  'Höhenlinien auf einer schrägen Messplatte zeigen die Senke darunter.',13,
  star(p,363,57,0.42)+e(p,514,40,1.4)+e(b,579,67,1)+
  f(a,'M282 220Q395 167 600 80V220Z')+
  f(j,'M307 220L386 191 437 194 523 159 561 167 600 150V220Z')+
  f(b,'M255 220L382 181 503 186 600 147V220Z')+
  f(slate,'M364 220L436 187 552 188 600 171V220Z')+
  f(k,'M381 206Q456 169 548 191Q470 223 381 206Z')+
  f(shade,'M407 202Q471 181 513 194Q462 216 407 202Z')+
  glass(0.5,f(teal,'M400 124L381 206 467 215 548 191 533 85Z'))+
  t(-25,-45,f(slate,'M419 166L478 91 563 114 533 184 467 199Z')+
   f(lilac,'M431 161L482 104 548 122 524 173 471 183Z')+
   l(b,'M445 160Q460 116 509 119C551 126 538 164 506 170Q470 182 445 160ZM464 156Q478 130 511 135Q526 143 510 155Q482 169 464 156Z',1.65))+
  l(w,'M456 153V201M521 131L548 191M395 121L381 206',1.25,'4 5')+
  glints(t(-25,-45,star(w,501,147,0.75)+star(w,485,164,0.39)+star(w,530,125,0.31)+
    l(teal,'M501 147L557 167 590 162',1,'2 4'))+
   star(w,456,201,0.6))),

 scene('camera-obscura','Camera obscura','Camera obscura',
  'Light passes through a pinhole and projects an inverted crescent onto the far wall.',
  'Licht fällt durch ein winziges Loch und wirft eine umgekehrte Mondsichel an die gegenüberliegende Wand.',16,
  star(p,329,44,0.42)+e(p,406,38,1.4)+e(b,478,66,1)+
  f(a,'M0 198Q176 196 292 177L363 140 439 136 499 95 600 98V220H0Z')+
  f(j,'M0 212L253 209 327 188 407 183 466 158 528 164 600 148V220H0Z')+
  e(k,398,107,39)+e(g,383,97,33)+
  f(slate,'M0 220H293L374 201 451 198 512 207 600 188V220Z')+
  f(ink,'M408 172L439 125 529 79 581 105 595 169 541 203 461 209Z')+
  f(p,'M408 172L439 125 529 79 553 96 462 144 461 209Z')+
  f(k,'M408 172L439 125 462 144 461 209Z')+
  f(shade,'M462 144L553 96 581 105 595 169 541 203 461 209Z')+
  f(b,'M474 151L547 108 573 119 585 163 537 192 474 197Z')+
  f(slate,'M493 153L541 124 561 132 567 159 537 180 500 182Z')+
  f(lilac,'M525 159Q528 142 548 141Q547 157 556 158Q548 176 531 176Q523 169 525 159Z')+
  e(teal,459,143,5.2)+
  l(steel,'M425 175L448 137M480 199L542 195 589 167',1.55)+
  l(teal,'M448 152L431 174M509 197H542L576 170',1.6)+
  e(teal,458,143,4.56)+
  glints(l(teal,'M411 75L460 144 549 167M416 134L460 144 550 141',1.65)+
   star(w,458,143,0.84)+star(w,549,160,0.6)+star(w,418,126,0.44))),

 scene('gimbal-maps','Gimbal maps','Kardanische Karten',
  'An instrument suspended in two tilted frames projects a triangle of light onto the ground.',
  'Ein Messgerät in zwei geneigten Rahmen wirft ein Lichtdreieck auf den Boden.',16,
  star(p,376,82,0.42)+e(p,412,39,1.4)+e(b,570,57,1)+
  f(a,'M289 220Q384 160 600 73V220Z')+
  f(j,'M320 220L600 131V220Z')+
  f(slate,'M242 220L430 188H600V220Z')+
  f(b,'M365 220L407 193H537L578 220Z')+
  t(0,-20,l(p,'M394 148L466 75 550 103 569 153 494 195ZM417 100L506 68 564 140 511 191 438 180Z',3)+
   f(slate,'M458 124L499 103 527 128 506 160 469 158Z')+
   f(b,'M470 125L498 114 515 129 502 146 474 147Z'))+
  glass(0.8,f(lilac,'M486 114L408 202 531 202Z'))+
  l(teal,'M414 201L467 189 524 201Z',1.6)+
  glints(t(0,-19,star(w,497,129,0.91)+star(w,450,197,0.42)+star(w,518,203,0.48)+
    l(k,'M421 214L502 205 528 219',1.3)))),

 scene('long-exposure','Long exposure','Langzeitbelichtung',
  'A camera points towards the curved trails of stars above the horizon.',
  'Eine Kamera ist auf die gebogenen Sternspuren über dem Horizont gerichtet.',13,
  star(p,452,41,0.42)+e(p,553,28,1.4)+e(b,345,115,1)+
  f(a,'M0 188Q169 187 274 176L341 154 419 141 479 104 534 110 600 78V220H0Z')+
  f(j,'M0 211L228 203 311 187 364 181 437 177 499 151 600 132V220H0Z')+
  f(slate,'M0 220H281L355 205 391 208 455 190 512 194 570 176 600 185V220Z')+
  f(lilac,'M361 220L426 206 478 207 523 195 600 194V220Z')+
  f(ink,'M413 163L455 125 529 105 572 131 584 165 529 192 459 200Z')+
  f(p,'M413 163L455 125 529 105 509 151 459 200Z')+
  f(lilac,'M455 125L529 105 572 131 516 154 465 151Z')+
  f(slate,'M465 151L516 154 572 131 584 165 529 192 459 200Z')+
  e(k,544,152,33,23)+e(b,545,151,25,17)+e(slate,545,151,18,12)+e(p,546,151,10,7)+
  l(k,'M517 154Q539 124 571 144M528 162Q548 169 566 154M424 165L455 141 465 150M472 199L524 186',1.4)+
  l(steel,'M382 129Q420 65 502 48M401 112Q445 59 543 49M434 114Q466 69 568 67M474 113Q519 79 588 81',1.65)+
  l(b,'M388 126Q449 48 544 49',2.4)+
  l(p,'M417 115Q467 64 565 67',2.4)+
  e(p,388,126,3.8)+star(w,388,126,0.5)+e(p,417,115,3.8)+star(w,417,115,0.5)+
  glints(star(w,401,112,0.51)+star(spark,434,114,0.58)+star(spark,474,113,0.48)+star(w,545,151,0.91)+
   star(w,565,143,0.42)+star(w,472,198,0.3))),

 scene('parallax-rule','Parallax rule','Parallaxmaßstab',
  'Two sight lines from a graduated scale meet at a bright star.',
  'Zwei Peillinien von einer Messskala treffen sich an einem hellen Stern.',11,
  star(p,384,92,0.42)+e(p,525,39,1.4)+e(b,510,91,1)+
  f(a,'M0 191L184 191 286 178 359 154 413 146 477 103 600 87V220H0Z')+
  f(j,'M0 214L219 209 314 191 369 187 451 161 513 158 600 127V220H0Z')+
  f(slate,'M0 220H287L373 202 424 209 473 191 541 197 600 173V220Z')+
  f(ink,'M351 201L552 147 594 160 592 174 399 220 351 214Z')+
  f(p,'M351 201L552 147 594 160 389 211Z')+
  f(b,'M351 201L389 211 594 160 592 174 399 220 351 214Z')+
  l(w,'M379 198L390 203M397 193L407 198M415 188L426 194M433 184L444 189M449 178L461 185M468 174L479 181M485 170L497 176M503 165L514 172M521 160L533 167M537 156L549 162M555 152L566 158',1.6)+
  glass(0.65,f(lilac,'M391 198L554 63 546 158Z'))+
  l(b,'M391 198L554 63 546 158',1.65,'2 4')+
  l(steel,'M497 124Q518 134 536 139M517 107L536 116 550 111',1.45)+
  e(p,554,63,7.6)+star(w,554,63)+
  l(teal,'M372 213L391 217 517 184',1.6)+
  l(slate,'M402 196L420 202M455 179L470 185M507 164L519 169',1.6)+
  glints(star(w,554,63,1.06)+star(w,391,198,0.65)+star(w,546,158,0.65)+star(w,530,110,0.4)+star(w,481,124,0.38)+
   star(spark,568,104,0.3))),

 scene('polar-calipers','Polar calipers','Polarmesszirkel',
  'A pair of dividers spans a tilted scale beneath a bright pivot.',
  'Ein Stechzirkel mit leuchtendem Gelenk überspannt eine geneigte Skala.',13,
  star(p,369,65,0.42)+e(p,544,55,1.4)+e(b,417,106,1)+
  f(a,'M293 220Q415 156 600 74V220Z')+
  f(j,'M322 220L469 151 600 135V220Z')+
  f(lilac,'M374 215L450 174 535 181 600 163V220Z')+
  f(slate,'M233 220L395 190 600 153V220Z')+
  f(lilac,'M319 220L392 205 600 177V199L404 220Z')+
  f(ink,'M416 206L481 72 496 72 561 188 540 192 486 109 432 206Z')+
  f(shade,'M406 210L419 195 441 202 555 185 576 189 524 198Z')+
  f(p,'M411 205L474 74 485 89 425 204Z')+
  f(b,'M488 90L497 75 564 189 547 192Z')+
  l(teal,'M419 205L555 189M449 146L529 137',3)+
  l(w,'M440 204L438 198M466 200L463 194M488 198L486 189M510 196L507 191M534 193L531 187',1.6)+
  e(slate,486,76,23)+e(lilac,486,76,16)+e(b,486,76,10)+
  glints(star(w,486,76,0.7)+star(w,419,205,0.6)+star(w,555,189,0.6))),

 scene('seismic-foot','Seismic foot','Seismometerfuß',
  'A ground sensor stands over concentric rings from a tremor.',
  'Ein Bodensensor steht über den kreisförmigen Wellen einer Erschütterung.',12,
  star(p,393,101,0.42)+e(p,454,70,1.4)+e(b,550,93,1)+
  f(a,'M0 181L168 189 282 181 373 137 465 123 539 89 600 93V220H0Z')+
  f(j,'M0 206L200 205 304 193 397 165 462 169 532 129 600 131V220H0Z')+
  f(slate,'M0 220H261L318 201 376 183 428 174 484 155 528 159 582 132 600 136V220Z')+
  f(lilac,'M300 220L372 191 419 186 458 171 512 170 556 142 600 143V157L567 160 530 188 479 188 434 203 396 207 361 220Z')+
  f(b,'M356 216C386 194 476 183 548 178Q587 180 592 191Q609 209 572 220H402Z')+
  e(slate,489,202,81,15)+e(k,490,201,65,12)+e(slate,490,201,43,7)+
  f(ink,'M432 168L456 113 490 107 526 137 543 173 506 192 459 190Z')+
  f(p,'M432 168L456 113 490 107 471 147 459 190Z')+
  f(b,'M471 147L490 107 526 137 543 173 506 192 459 190Z')+
  f(slate,'M437 172L449 164 464 175 450 189ZM496 179L522 164 540 174 511 188Z')+
  l(steel,'M454 179L432 201 414 201M497 186L492 204 504 207M525 170L550 188 563 193',2.6)+
  l(teal,'M375 198H415L429 183 435 214 447 203H479')+
  l(w,'M486 116L475 134 470 153',1.6)+
  glints(o(k,489,202,79,15,1.5,true)+o(k,489,201,62,12,1.45,true)+
   l(teal,'M467 138L480 128 487 130 501 125 514 136',1.5)+
   star(w,488,129,0.72)+star(w,431,200,0.51)+star(w,489,201,0.59)+star(w,558,192,0.48))),

 scene('stereo-baseline','Stereo baseline','Stereobasis',
  'Beams from two tilted frames converge on a single point below.',
  'Strahlen aus zwei schrägen Rahmen treffen sich in einem Punkt am Boden.',15,
  star(p,493,92,0.42)+e(p,415,65,1.4)+e(b,562,79,1)+
  f(a,'M295 220Q409 161 600 88V220Z')+
  f(j,'M317 220L427 183 469 200 543 178 600 146V220Z')+
  f(slate,'M210 220L365 198 447 194 488 183 517 188 600 152V220Z')+
  f(b,'M419 220L488 183 523 190 563 183 533 206Z')+
  f(p,'M397 133L442 116 470 143 429 161Z')+
  f(b,'M518 148L551 114 587 134 554 171Z')+
  f(slate,'M412 134L441 123 458 140 430 153Z')+
  f(slate,'M529 146L551 124 574 136 551 159Z')+
  glass(0.7,f(lilac,'M436 136L462 196 493 186Z'))+
  glass(0.85,f(k,'M550 143L480 172 492 197Z'))+
  e(teal,489,185,7.6)+star(w,489,185)+
  l(p,'M435 136L485 181 551 143',1.6)+
  glints(star(w,436,137,0.66)+star(w,552,140,0.69)+star(w,488,185,0.75)+
   l(teal,'M435 139L488 186 552 139',1.4))),

 scene('sun-thread','Sun thread','Sonnenfaden',
  'A ray of light passes through an aperture and hits a curved dial.',
  'Ein Lichtstrahl fällt durch eine Blende auf eine gebogene Skala.',14,
  star(p,398,106,0.42)+e(p,469,69,1.4)+e(b,557,61,1)+
  f(a,'M293 220Q398 166 410 151Q512 96 600 91V220Z')+
  f(j,'M317 220L404 182 471 185 600 147V220Z')+
  f(slate,'M244 220L443 178 600 157V220Z')+
  f(k,'M488 220L567 192 600 189V220Z')+
  f(lilac,'M410 202L435 159 500 141 562 158 581 190 533 220 450 220Z')+
  f(slate,'M471 173L491 79 531 71 539 101 521 170Z')+
  e(b,516,110,12)+e(ink,516,110,7)+
  l(steel,'M433 201Q492 155 560 178M456 203Q492 171 546 184M482 208Q509 189 545 193',1.4)+
  l(w,'M466 185L485 109 498 102M472 210L498 199',1.6)+
  o(teal,516,110,16,16,1.3)+
  glints(l(teal,'M600 66L516 110 463 200')+
   star(w,516,110,0.68)+star(w,462,201,0.6)+star(w,554,176,0.39))),

 scene('transit-circle','Transit circle','Meridiankreis',
  'A telescope points diagonally across the graduated ring of a meridian circle.',
  'Ein Fernrohr liegt schräg über der Skala eines Meridiankreises.',12,
  star(p,363,74,0.42)+e(p,419,50,1.4)+e(b,536,31,1)+
  f(a,'M291 220Q421 174 600 81V220Z')+
  f(j,'M331 220L435 172 600 161V220Z')+
  f(slate,'M0 220H340L453 204 546 207 600 191V220Z')+
  f(slate,'M403 216L476 135 502 135 572 213Z')+
  f(b,'M413 217L490 145 461 209Z')+
  f(ink,'M461 220L494 171 533 220Z')+
  e(b,488,125,70)+e(g,488,125,64)+
  t(488,125,t(0,0,l(p,'M0 -61v6',1.8))+
   t(0,0,l(p,'M0 -61v4',1.1),10)+
   t(0,0,l(p,'M0 -61v4',1.1),20)+
   t(0,0,l(p,'M0 -61v6',1.8),30)+
   t(0,0,l(p,'M0 -61v4',1.1),40)+
   t(0,0,l(p,'M0 -61v4',1.1),50)+
   t(0,0,l(p,'M0 -61v6',1.8),60)+
   t(0,0,l(p,'M0 -61v4',1.1),70)+
   t(0,0,l(p,'M0 -61v4',1.1),80)+
   t(0,0,l(p,'M0 -61v6',1.8),90)+
   t(0,0,l(p,'M0 -61v4',1.1),100)+
   t(0,0,l(p,'M0 -61v4',1.1),110)+
   t(0,0,l(p,'M0 -61v6',1.8),120)+
   t(0,0,l(p,'M0 -61v4',1.1),130)+
   t(0,0,l(p,'M0 -61v4',1.1),140)+
   t(0,0,l(p,'M0 -61v6',1.8),150)+
   t(0,0,l(p,'M0 -61v4',1.1),160)+
   t(0,0,l(p,'M0 -61v4',1.1),170)+
   t(0,0,l(p,'M0 -61v6',1.8),180)+
   t(0,0,l(p,'M0 -61v4',1.1),190)+
   t(0,0,l(p,'M0 -61v4',1.1),200)+
   t(0,0,l(p,'M0 -61v6',1.8),210)+
   t(0,0,l(p,'M0 -61v4',1.1),220)+
   t(0,0,l(p,'M0 -61v4',1.1),230)+
   t(0,0,l(p,'M0 -61v6',1.8),240)+
   t(0,0,l(p,'M0 -61v4',1.1),250)+
   t(0,0,l(p,'M0 -61v4',1.1),260)+
   t(0,0,l(p,'M0 -61v6',1.8),270)+
   t(0,0,l(p,'M0 -61v4',1.1),280)+
   t(0,0,l(p,'M0 -61v4',1.1),290)+
   t(0,0,l(p,'M0 -61v6',1.8),300)+
   t(0,0,l(p,'M0 -61v4',1.1),310)+
   t(0,0,l(p,'M0 -61v4',1.1),320)+
   t(0,0,l(p,'M0 -61v6',1.8),330)+
   t(0,0,l(p,'M0 -61v4',1.1),340)+
   t(0,0,l(p,'M0 -61v4',1.1),350))+
  l(lilac,'M427 125H550M488 64V185',1.3,'2 5')+
  t(488,125,f(p,'M-65 -13H65V11H-65Z')+
   f(slate,'M-72 1H70V12H-72Z')+
   f(b,'M55 -17H68V17H55Z')+
   f(teal,'M67 -16H72V16H67Z')+
   l(w,'M-45 -8H48',1.6),-35)+
  e(b,488,125,12)+e(w,488,125,5)+
  l(teal,'M548 84L600 48',1.6)+
  glints(star(w,547,84,0.8)+star(violet,488,125,0.6)))
]
