module.exports=({p,b,w,a,j,k,t,f,l,e,slate,teal,lilac,spark,shade,star,glints,scene})=>[
 scene('atmospheric-wake','Atmospheric wake','Atmosphärischer Nachlauf',
  'A small planet leaves three sweeping trails in its wake.',
  'Ein kleiner Planet zieht drei geschwungene Spuren hinter sich her.',10,
  star(p,376,113,0.42)+e(p,445,68,1.4)+e(b,494,51,1)+
  f(a,'M277 220Q396 168 600 74V220Z')+
  f(j,'M391 185Q471 89 600 78V109Q478 124 436 180Z')+
  f(lilac,'M456 168Q502 143 600 136V154Q502 157 456 179Z')+
  f(b,'M460 114Q541 105 552 42Q567 90 481 136Z')+
  f(p,'M468 158C495 112 537 155 600 69Q570 135 493 157Z')+
  e(b,452,156,48)+e(slate,440,162,38)+
  f(p,'M421 183Q449 204 479 185Q456 219 430 199Z')+
  l(teal,'M472 112C539 102 538 65 579 56')+
  glints(star(w,478,119,0.72)+star(w,492,134,0.4)+star(spark,531,105,0.29)+e(w,560,98,2.1)+
   l(teal,'M482 139Q525 121 581 114',1))),

 scene('basin-planet','Basin planet','Beckenplanet',
  'A bright, oval sea fills a basin on the lower half of a planet.',
  'Ein helles, ovales Meer füllt ein Becken auf der unteren Hälfte eines Planeten.',13,
  star(p,384,83,0.42)+e(p,442,41,1.4)+e(b,569,54,1)+
  f(a,'M273 220Q415 175 600 58V220Z')+
  e(j,493,124,90)+e(b,493,124,81)+
  f(slate,'M418 96Q473 5 571 103Q562 142 530 124Q500 139 465 121Q443 113 418 96Z')+
  f(lilac,'M431 154Q451 102 495 132Q512 145 551 120L567 143Q530 202 483 194Q444 184 431 154Z')+
  e(p,495,161,49,26)+e(teal,495,162,39,19)+
  l(w,'M454 142Q480 133 493 147Q525 164 556 139')+
  glints(star(w,474,155,0.6)+star(w,541,146,0.6)+star(w,470,82,0.6))),

 scene('frozen-terminus','Frozen terminus','Gefrorener Weltrand',
  'Faceted ice rises beneath the thin, curved rim of an atmosphere.',
  'Kantige Eisflächen ragen unter dem dünnen Bogen einer Atmosphäre auf.',13,
  star(p,363,123,0.42)+e(p,448,92,1.4)+e(b,547,61,1)+
  f(a,'M300 220Q381 145 600 96V220Z')+
  f(j,'M346 220C358 147 436 107 521 106Q566 106 600 118V220Z')+
  f(b,'M371 220C389 149 446 119 523 119Q571 122 600 132V220Z')+
  f(slate,'M384 220L435 154 470 157 490 142 530 155 557 140 600 157V220Z')+
  f(lilac,'M396 220L438 160 473 164 490 147 526 162 558 145 600 164V220Z')+
  l(k,'M441 160L461 185 448 220M475 164L502 181 532 170 559 191 578 180 600 192M502 181L516 210 507 220')+
  l(teal,'M371 210Q411 100 549 120M473 177L502 163 529 189')+
  f(p,'M391 220L435 154 442 169 412 220Z')+
  f(k,'M528 220L553 170 588 188 563 182Z')+
  glints(star(w,461,186,0.62)+star(w,503,182,0.72)+star(w,558,190,0.56)+star(w,521,120,0.51))),

 scene('lagrangian-siblings','Lagrangian siblings','Lagrange-Gefährten',
  'Two small worlds flank a larger planet along a curved path.',
  'Zwei kleine Welten begleiten einen größeren Planeten auf einer gekrümmten Bahn.',12,
  star(p,364,100,0.42)+e(p,473,53,1.4)+e(b,543,32,1)+
  f(a,'M285 220Q398 163 600 51V220Z')+
  f(j,'M316 220Q363 160 456 170Q558 170 600 110V154Q546 203 451 195Q398 195 371 220Z')+
  l(teal,'M368 175Q484 55 584 79',2,'3 6')+
  e(slate,502,134,61)+
  f(p,'M447 123Q467 74 516 75Q540 83 552 101Q517 91 493 110Q465 129 447 123Z')+
  e(b,408,180,24)+e(slate,401,174,19)+e(lilac,567,79,24)+e(shade,559,74,17)+
  l(k,'M378 182Q403 199 429 188Q465 172 489 185Q534 200 580 154',1.7)+
  l(lilac,'M450 139Q467 170 541 167M545 85L557 95M388 187L401 196',1.6)+
  glints(star(w,417,190,0.52)+star(w,577,89,0.59)+star(w,515,78,0.52)+star(w,519,190,0.34))),

 scene('lava-hemisphere','Lava hemisphere','Lavahalbkugel',
  'Glowing fissures branch across the night side of a planet.',
  'Leuchtende Risse verzweigen sich über die Nachtseite eines Planeten.',15,
  star(p,366,98,0.42)+e(p,419,56,1.4)+e(b,481,25,1)+
  f(a,'M283 220Q377 154 600 61V220Z')+
  e(j,510,118,91)+e(slate,510,118,81)+
  f(lilac,'M431 137Q464 132 476 104Q489 78 519 77Q552 75 574 101Q559 50 511 42Q460 42 437 83Z')+
  f(p,'M450 157L471 132 492 132 516 110 547 117 577 94 582 108 548 130 522 123 499 149 477 145 458 171Z')+
  l(b,'M461 178L498 169 516 145 539 151 555 139 571 147M500 169L514 188 536 191M518 110L524 88 548 72')+
  l(teal,'M462 173L476 152 493 152 519 130 549 137 576 119M484 157L473 173M518 131L524 113',1.8)+
  l(p,'M448 137Q464 132 478 115')+
  glints(star(w,493,133,0.52)+star(w,549,121,0.64)+star(w,518,117,0.76)+star(w,517,146,0.48)+
   star(w,538,151,0.48))),

 scene('ocean-plates','Ocean plates','Ozeanplatten',
  'Angular plates of ice drift apart on an ocean world.',
  'Kantige Eisplatten treiben auf einer Ozeanwelt auseinander.',11,
  star(p,390,109,0.42)+e(p,449,54,1.4)+e(b,528,35,1)+
  f(a,'M300 220Q387 147 459 113Q535 78 600 80V220Z')+
  e(j,506,136,89)+e(b,506,136,79)+
  f(slate,'M437 106Q489 47 543 68Q570 85 579 110L541 126 513 113 483 135 454 122Z')+
  f(lilac,'M435 145L465 135 487 152 479 176 457 179 443 165Z')+
  f(j,'M486 143L518 124 548 138 537 167 507 177Z')+
  f(p,'M543 178L567 141 578 152Q567 177 539 193Z')+
  f(k,'M473 185L499 181 524 191 510 203Q492 204 473 185Z')+
  l(teal,'M467 131L495 149 514 174M523 180L554 148M435 145L457 131')+
  l(w,'M471 135L485 145 518 124 552 136',1.6)+
  glints(star(spark,518,125,0.6)+star(w,457,136,0.6)+star(w,561,160,0.6))),

 scene('pale-gas-giant','Pale gas giant','Blasser Gasriese',
  'Two storm eyes punctuate the wavy cloud bands of a gas giant.',
  'Zwei Sturmaugen unterbrechen die gewellten Wolkenbänder eines Gasriesen.',13,
  star(p,379,72,0.42)+e(p,434,47,1.4)+e(b,547,32,1)+
  f(a,'M284 220Q404 163 600 59V220Z')+
  e(j,500,119,95)+e(lilac,500,119,87)+
  f(p,'M417 95Q462 104 499 75Q525 54 555 53Q574 72 583 92Q551 82 524 100Q469 128 413 120Z')+
  f(b,'M415 125Q473 143 516 114Q559 94 585 110V134Q546 125 518 144Q465 167 426 157Z')+
  f(slate,'M426 159Q471 173 510 155Q539 142 581 147Q560 198 514 206Q455 204 426 159Z')+
  e(teal,536,134,16,7)+
  f(b,'M424 85Q443 70 477 83Q503 94 544 60Q494 110 469 91Z')+
  e(p,461,85,23,10)+e(teal,461,85,13,5)+
  l(w,'M425 85C434 74 481 74 476 86C469 93 436 91 453 84',1.6)+
  glints(l(w,'M458 138Q498 140 529 119Q553 109 574 118M518 137Q537 124 551 133Q545 142 534 140',1.55)+
   star(w,535,135,0.56))),

 scene('ring-in-shadow','Ring in shadow','Ring im Schatten',
  'A planet\'s shadow breaks the near side of its ring into two bright arcs.',
  'Der Schatten eines Planeten teilt die Vorderseite seines Rings in zwei helle Bögen.',14,
  star(p,377,107,0.42)+e(p,472,37,1.4)+e(b,560,39,1)+
  f(a,'M267 220Q407 173 600 65V220Z')+
  t(-20,-6,f(j,'M323 206C284 173 481 58 572 69Q654 81 559 147C500 191 356 229 323 206ZM344 199Q408 209 538 153Q623 110 592 88Q552 68 452 121Q363 169 344 199Z')+
   f(lilac,'M332 190Q384 154 446 119Q558 57 592 80Q558 72 482 114Q396 153 342 199Z')+
   e(slate,492,127,63)+
   f(b,'M439 106Q457 66 492 64Q531 67 551 101Q513 84 483 95Z')+
   f(p,'M327 203Q386 210 471 180L489 183Q392 224 327 210ZM529 159Q604 119 604 96L600 125Q582 146 540 169Z')+
   l(teal,'M438 102Q488 35 544 88M327 204Q372 216 465 184',1.6))+
  glints(t(-20,-6,star(w,491,74,0.69)+star(w,469,181,0.56)+star(w,544,163,0.56)+star(w,367,204,0.32)))),

 scene('tidal-rift-world','Tidal rift world','Welt der Gezeitenrisse',
  'A bright rift cuts across a moon surrounded by broken rings and drifting fragments.',
  'Ein heller Riss durchzieht einen Mond zwischen unterbrochenen Ringen und schwebenden Bruchstücken.',12,
  star(p,367,102,0.42)+e(p,468,68,1.4)+e(b,541,69,1)+
  f(a,'M283 220Q407 169 600 62V220Z')+
  f(j,'M314 220Q440 151 600 89V220Z')+
  f(lilac,'M347 183C423 123 515 87 600 74V92Q478 107 382 190Z')+
  e(b,480,143,53)+
  f(slate,'M425 139Q428 114 455 97Q477 89 509 100L491 122 473 129 449 147Z')+
  f(p,'M428 152L450 147 474 130 493 127 519 111Q550 169 498 191Q448 209 428 152Z')+
  f(lilac,'M397 208Q457 168 548 149L600 141V155Q522 164 437 213Z')+
  f(p,'M344 180L365 169 396 186 373 191Z')+
  f(lilac,'M390 206L406 197 438 203 416 216Z')+
  f(b,'M317 170L340 163 335 179Z')+
  f(slate,'M355 212L369 194 383 205Z')+
  f(teal,'M432 151L458 146 474 130 481 134 506 103 493 133 474 145 451 152Z')+
  f(p,'M293 201L313 191 325 202 310 209Z')+
  l(w,'M447 150L475 134 482 137 498 121',1.6)+
  glints(star(w,477,134,0.69)+star(w,533,160,0.5)+star(w,553,149,0.38)+e(w,581,142,2)+star(w,415,199,0.31))),

 scene('unbound-world','Unbound world','Heimatlose Welt',
  'A thin crescent of light crowns a solitary planet above a faint trail of gas.',
  'Eine schmale Lichtsichel krönt einen einsamen Planeten über einer blassen Gasspur.',12,
  star(p,358,113,0.42)+e(p,432,60,1.4)+e(b,546,42,1)+
  f(a,'M285 220Q398 183 461 116Q538 55 600 52V220Z')+
  f(j,'M291 220C365 185 419 180 453 160Q520 128 600 138V220Z')+
  e(b,493,130,83,75)+e(slate,493,130,81,73)+
  f(b,'M420 105Q439 60 495 57Q549 65 568 111Q534 88 491 91Q448 96 420 133Z')+
  l(teal,'M422 117Q459 25 557 105')+
  f(p,'M295 220Q347 185 404 169Q362 192 329 220Z')+
  glints(l(w,'M421 118Q441 72 484 66M511 68Q546 75 559 101',1.45)+
   star(w,488,66)+star(w,553,91,0.45)))
]
