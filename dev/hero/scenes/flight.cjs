module.exports=({dark,p,b,w,a,j,k,t,f,l,e,slate,teal,lilac,ink,shade,steel,violet,star,glints,scene})=>[
 scene('aerobrake','Aerobrake','Aerobremsung',
  'A small capsule skims the atmosphere, trailing broad ribbons of light.',
  'Eine kleine Kapsel streift die Atmosphäre und zieht breite Lichtbänder hinter sich her.',12,
  star(p,397,73,0.42)+e(p,472,78,1.4)+e(b,516,42,1)+
  f(a,'M309 220Q348 161 451 134Q532 109 600 107V220Z')+
  f(j,'M340 220Q406 181 502 169Q560 169 600 147V220Z')+
  f(slate,'M355 220Q460 192 600 184V220Z')+
  f(lilac,'M378 151Q451 85 535 87Q510 107 476 118Q424 136 378 151Z')+
  f(p,'M344 172Q452 126 519 105L542 100Q508 127 449 143Z')+
  f(b,'M410 156Q489 122 535 115Q494 143 453 154Z')+
  f(ink,'M510 105Q522 85 548 82L565 105Q543 124 510 105Z')+
  f(k,'M542 86L555 91 561 101 548 103Z')+
  l(teal,'M428 108Q516 58 572 103M520 106L541 89',1.6)+
  f(b,'M390 220Q494 180 600 149V176Q494 184 390 220Z')+
  glints(star(w,523,108,0.7)+star(w,486,122,0.38)+star(w,458,138,0.29)+
   l(teal,'M403 151Q458 130 493 121',1))),

 scene('arrowhead-formation','Arrowhead formation','Pfeilformation',
  'Three arrowhead-shaped spacecraft climb above a ridge on separate paths.',
  'Drei pfeilförmige Raumschiffe steigen auf getrennten Bahnen über einem Bergkamm auf.',13,
  star(p,372,90,0.42)+e(p,480,63,1.4)+e(b,544,40,1)+
  f(a,'M275 220Q394 180 600 32V220Z')+
  f(j,'M323 220Q406 159 494 142Q553 130 600 114V220Z')+
  f(slate,'M0 220H249L354 190 432 212 515 185 600 165V220Z')+
  l(p,'M382 181Q437 111 545 76M378 198Q423 141 480 126M430 211Q483 149 564 124',1.5,'2 4')+
  f(b,'M520 83L562 60 549 84 538 81 529 93Z')+
  f(lilac,'M296 202Q392 119 480 117Q395 137 296 202Z')+
  t(-391.6,-108.2,f(p,'M457 135L499 109 489 130 475 132 471 144Z'),0,1.8)+
  f(b,'M544 132L583 108 574 129 560 128 554 140Z')+
  f(slate,'M432 133L507 91 458 134Z')+
  f(ink,'M521 83L562 60 534 84Z')+
  f(p,'M544 132L583 108 560 134Z')+
  glints(star(w,476,121,0.6)+star(w,548,79,0.4)+star(w,570,123,0.4))),

 scene('buoyant-entry','Buoyant entry','Abstieg am Ballon',
  'A probe hangs beneath a balloon as thin lines trace the air currents.',
  'Eine Sonde hängt unter einem Ballon. Feine Linien zeichnen die Luftströmung nach.',15,
  star(p,388,120,0.42)+e(p,501,31,1.4)+e(b,551,69,1)+
  f(a,'M280 220Q374 176 420 166Q544 157 600 112V220Z')+
  f(j,'M291 220Q373 196 425 195C491 197 530 170 600 146V175Q544 202 494 202Q426 199 365 220Z')+
  f(lilac,'M445 96C445 43 518 40 531 84Q537 113 493 141Q447 119 445 96Z')+
  f(p,'M464 81Q477 51 501 56Q513 78 504 103L493 141Q468 109 464 81Z')+
  l(b,'M465 111L483 154M506 128L497 154M498 167Q541 175 574 155M496 171Q553 184 592 163',1.75)+
  f(slate,'M478 151L502 151 505 168 481 172Z')+
  f(b,'M478 151H502L505 168 493 170 490 157 478 158Z')+
  f(slate,'M290 220Q480 217 600 183V220Z')+
  l(w,'M479 151H502L505 168',1.6)+
  l(p,'M347 198Q415 166 457 182',1.6)+
  glints(star(w,474,79,0.75)+star(w,523,105,0.3)+star(w,490,158,0.42))),

 scene('courier-burn','Courier burn','Kurierzündung',
  'A slender courier ship climbs above the horizon with a bright trail behind it.',
  'Ein schlankes Kurierschiff steigt mit einer hellen Leuchtspur über den Horizont.',16,
  star(p,375,98,0.42)+e(p,453,90,1.4)+e(b,556,51,1)+
  f(a,'M242 220Q383 188 497 114L600 93V220Z')+
  f(j,'M252 220C379 179 473 157 600 139V162Q485 186 408 220Z')+
  f(slate,'M309 220Q450 210 600 162V220Z')+
  t(-121.25,-51.56,f(lilac,'M337 202L459 143 538 124 490 157Z')+
   f(b,'M376 190L467 147 522 133 466 164Z')+
   f(slate,'M485 143L528 111 565 106 548 126 511 144 484 153Z')+
   l(steel,'M488 142L528 111 566 106',1.25)+
   f(k,'M522 118L545 110 535 124 517 131Z')+
   l(b,'M489 141L528 111 565 106 548 122')+
   l(teal,'M472 143L538 104 565 106',1.6),0,1.23)+
  glints(t(-121.25,-51.56,f(w,'M427 172L483 145 495 145 456 167Z')+
    star(violet,471,157,0.52)+star(w,433,168,0.3)+star(w,564,107,0.28),0,1.23))),

 scene('hangar-lock','Hangar lock','Hangarschleuse',
  'Guide lights lead a small ship into the dark opening of a hangar.',
  'Leitlichter weisen einem kleinen Schiff den Weg in die dunkle Öffnung eines Hangars.',13,
  star(p,383,100,0.42)+e(p,464,67,1.4)+e(b,552,51,1)+
  f(a,'M287 220Q380 184 478 76L600 55V220Z')+
  f(j,'M339 220L421 105 547 67 600 83V220Z')+
  f(slate,'M390 220L467 99 568 92 600 142V220Z')+
  f(p,'M443 173L481 109 554 103 580 145 548 180Z')+
  f(ink,'M457 167L491 118 548 114 566 145 544 168Z')+
  f(b,'M345 220L482 161 540 163 600 220Z')+
  l(w,'M363 220L482 161M417 220L495 163M590 220L541 162',1.25)+
  l(teal,'M469 148L488 116 545 112M437 215L488 166',1.6)+
  l(w,'M470 202L489 170',2,'6 4')+
  glints(star(w,485,164,0.5)+star(w,518,161,0.5)+star(w,548,162,0.5)+
   f(w,'M497 156L528 133 526 151 514 155 509 163Z'))),

 scene('lander-hop','Lander hop','Landersprung',
  'A lander fires its engine above a jagged ridge, its legs extended.',
  'Eine Landefähre zündet mit ausgefahrenen Stützen das Triebwerk über einem gezackten Grat.',11,
  star(p,379,87,0.42)+e(p,441,62,1.4)+e(b,514,50,1)+
  f(a,'M277 220Q366 159 452 142Q543 98 600 107V220Z')+
  f(j,'M300 220L381 185 430 185 458 162 505 178 549 150 600 158V220Z')+
  t(-266.2,-88.4,f(slate,'M454 125L481 109 515 125 510 141 461 145Z')+
   f(p,'M461 125L487 115 501 127 475 131Z')+
   l(b,'M468 142L456 159 443 158M503 140L514 155 528 154',3)+
   l(b,'M455 124L481 109 515 125',1.6),0,1.55)+
  glints(f(teal,'M472 133L495 131 519 207 472 188Z')+
   f(w,'M479 136L487 134 493 189 480 176Z')+
   f(ink,'M0 220H283L376 205 427 211 468 190 515 210 575 178 600 186V220Z')+
   star(w,468,190,0.6)+star(w,506,205,0.6))),

 scene('mining-run','Mining run','Flug durch den Trümmerstrom',
  'A wedge-shaped craft flies between two tumbling rocks.',
  'Ein keilförmiges Raumschiff fliegt zwischen zwei taumelnden Felsbrocken hindurch.',16,
  star(p,374,110,0.42)+e(p,478,68,1.4)+e(b,416,90,1)+
  f(a,'M281 220Q441 162 600 55V220Z')+
  f(j,'M311 220Q455 161 600 87V126Q494 184 389 220Z')+
  f(slate,'M508 87L531 52 564 62 573 89 548 110 521 106Z')+
  f(shade,'M508 87L531 52 542 81 521 106Z')+
  f(lilac,'M542 81L564 62 573 89 548 110Z')+
  f(slate,'M426 193L445 172 474 184 480 210 457 220 438 216Z')+
  f(k,'M426 193L445 172 462 196 438 216Z')+
  f(p,'M373 220Q362 150 469 142Q378 160 373 220Z')+
  f(teal,'M410 220Q380 171 466 149Q398 174 410 220Z')+
  f(b,'M450 143L525 116 507 145 480 143 464 157Z')+
  f(w,'M485 133L512 122 502 134Z')+
  l(b,'M531 52L564 62 573 89M446 173L473 184 480 210',1.6)+
  glints(star(w,474,147,0.58)+star(w,551,81,0.31)+e(w,571,144,2))),

 scene('sail-release','Sail release','Segelentfaltung',
  'A diamond-shaped solar sail opens above a small probe.',
  'Über einer kleinen Sonde entfaltet sich ein rautenförmiges Sonnensegel.',13,
  star(p,365,83,0.42)+e(p,435,71,1.4)+e(b,543,63,1)+
  f(a,'M288 220Q385 196 438 132Q493 71 600 91V220Z')+
  f(j,'M319 220Q459 171 600 170V220Z')+
  f(p,'M419 135L485 65 565 122 473 172Z')+
  f(lilac,'M419 135L485 65 484 130 473 172Z')+
  f(b,'M485 65L565 122 484 130Z')+
  l(w,'M419 135L484 130 565 122M485 65L473 172M451 101L522 147',1.25)+
  f(slate,'M469 169L484 157 504 168 491 184 470 177Z')+
  f(b,'M469 169L484 157 504 167 479 170Z')+
  f(slate,'M396 220L530 206 600 183V220Z')+
  l(teal,'M419 135L469 169 486 136 504 167 565 122')+
  glints(star(w,484,132,0.75)+star(w,523,103,0.44)+star(w,449,123,0.31)+
   l(teal,'M450 197L469 178M462 204L478 184',1.5))),

 scene('slingshot','Gravity slingshot','Gravitationsmanöver',
  'A spacecraft leaves a bright, curved trail as it swings around a small planet.',
  'Ein Raumschiff zieht bei seinem Manöver um einen kleinen Planeten eine gebogene Leuchtspur.',10,
  star(p,379,100,0.42)+e(p,453,42,1.4)+e(b,513,50,1)+
  f(a,'M288 220Q398 202 464 130Q502 74 600 64V220Z')+
  e(j,475,144,60)+e(b,475,144,50)+e(slate,467,152,39)+
  f(lilac,'M439 171Q450 193 479 192Q505 182 514 164Q489 177 439 171Z')+
  f(p,'M349 211C446 235 541 201 551 153C561 112 531 89 495 79C551 78 587 124 560 171C520 240 428 237 349 211Z')+
  l(w,'M390 217C482 233 557 191 562 149Q563 110 521 88',1.5)+
  f(ink,'M502 78L539 81 529 87 529 96Z')+
  f(p,'M438 151Q482 159 500 124Q490 149 438 151Z')+
  l(teal,'M404 132Q422 79 477 76M528 81L557 88',1.6)+
  glints(star(w,518,87,0.69)+star(w,563,127,0.38)+star(w,554,174,0.38)+e(w,429,217,1.4))),

 scene('tether-walk','Tether walk','Am Sicherungsseil',
  'A loose tether connects a floating astronaut to a brightly lit hatch.',
  'Ein locker gespanntes Seil verbindet eine schwebende Person im Raumanzug mit einer hell erleuchteten Luke.',11,
  star(p,349,63,0.42)+e(p,448,39,1.4)+e(b,525,59,1)+
  f(a,'M299 220Q376 178 422 110Q522 90 600 68V220Z')+
  f(j,'M334 220Q502 179 600 137V220Z')+
  f(slate,'M487 146L519 94 600 78V154L518 179Z')+
  f(p,'M508 142L530 110 577 103 550 151 521 159Z')+
  f(b,'M526 141L538 122 559 119 548 141Z')+
  l(b,'M540 132C532 197 459 194 438 127',4)+
  l(w,'M540 132C532 197 459 194 438 127',0.85)+
  f(p,'M407 108L424 105 458 120 452 145 427 138 418 168 402 162 406 146 383 159 373 147 405 124Z')+
  f(p,'M429 135L425 167 408 168 408 148 381 166 368 149 404 123Z')+
  f(b,'M412 108L389 120 374 107 365 115 386 138 408 130 423 143 442 118 464 113 461 98 437 104Z')+
  f(w,'M406 108L434 111 429 130 409 127Z')+
  f(dark?'#458BDB':'#171634','M404 155L425 157 423 176 395 173Z')+
  f(dark?'#458BDB':'#171634','M375 143L389 160 374 172 356 155Z')+
  f(teal,'M394 146L402 155 408 141Z')+
  e(slate,417,89,25)+e(lilac,417,87,23)+e(ink,409,85,17)+e(b,404,84,11)+e(teal,464,105,8)+
  e(teal,369,110,8)+
  l(teal,'M507 142L529 109 578 103',1.6)+
  l(p,'M411 116L425 118',1.6)+
  glints(star(w,538,132,0.6)+star(w,406,79,0.7)))
]
