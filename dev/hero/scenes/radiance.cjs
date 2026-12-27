module.exports=({dark,p,b,g,w,a,h,j,k,t,f,l,e,slate,teal,lilac,spark,ink,shade,violet,orchid,star,glints,scene})=>[
 scene('accretion-splice','Accretion splice','Glühende Akkretionsbrücke',
  'A stream of matter links a large star to a bright disc around its smaller companion.',
  'Ein Materiestrom verbindet einen großen Stern mit der leuchtenden Scheibe um seinen kleinen Begleiter.',16,
  star(p,361,63,0.42)+e(p,485,67,1.4)+e(b,536,32,1)+
  f(a,'M351 206Q366 96 542 49L600 30V220H336Z')+
  e(j,428,144,58)+e(shade,428,144,51)+e(p,429,140,45)+
  f(lilac,'M389 153Q390 118 421 104Q449 99 466 122Q443 119 420 138Q398 161 389 153Z')+
  f(b,'M455 157Q498 124 532 110L556 104Q516 130 482 156Z')+
  f(slate,'M512 116C485 102 534 72 572 72C612 76 569 108 545 118Q524 125 512 116Z')+
  l(k,'M505 111Q550 102 579 78M519 116Q565 108 588 81')+
  l(b,'M505 107Q526 73 579 74M483 150Q520 119 537 117',2.2)+
  l(teal,'M508 117Q537 126 584 79')+
  f(lilac,'M389 159Q425 206 464 151Q425 225 389 159Z')+
  glints(star(w,545,96,1.25)+star(w,469,149,0.38)+star(spark,494,126,0.32)+e(w,546,77,2.1)+e(w,412,122,1.3))),

 scene('blue-echo','Blue light echo','Blaues Lichtecho',
  'Broken rings of light spread around a bright star.',
  'Unterbrochene Lichtringe breiten sich um einen hellen Stern aus.',12,
  star(p,364,94,0.42)+e(p,410,40,1.4)+e(b,541,40,1)+
  f(a,'M278 220Q413 186 432 117Q478 61 600 42V220Z')+
  f(j,'M393 149C354 101 432 40 501 50C572 47 615 111 569 159C514 216 420 187 393 149ZM407 135C426 177 514 187 554 146C590 104 548 67 496 65C449 64 386 104 407 135Z')+
  f(lilac,'M438 147C397 130 423 82 474 75C534 56 574 118 537 152C511 178 463 167 438 147ZM446 134C452 153 505 160 524 141C551 115 513 81 476 88Q432 96 446 134Z')+
  l(b,'M393 149C417 184 510 203 554 170M458 99C491 81 531 105 524 129M407 95Q425 69 456 63',1.75)+
  e(p,482,119,23)+e(k,482,119,17)+
  l(teal,'M388 143C354 38 563 14 580 109M443 145Q459 162 498 157')+
  l(b,'M417 147Q388 107 435 79')+
  glints(star(w,482,119,1.75)+star(w,450,143,0.48)+star(spark,530,130,0.48)+e(w,566,108,2.1)+e(w,407,127,1.3))),

 scene('coronal-arcade','Coronal arcade','Koronabögen',
  'Three arches of light span two dark spots on the surface of a star.',
  'Drei Lichtbögen überspannen zwei dunkle Flecken auf der Oberfläche eines Sterns.',13,
  star(p,338,120,0.42)+e(p,386,64,1.4)+e(b,513,50,1)+
  f(a,'M344 220Q376 190 489 116Q557 62 600 67V220Z')+
  f(slate,'M302 220Q457 148 600 144V220Z')+
  f(lilac,'M336 220Q472 161 600 159V220Z')+
  f(p,'M377 201C393 41 476 34 543 164C472 59 411 70 396 198Z')+
  f(b,'M380 199C437 107 505 50 548 162C499 83 464 98 389 199Z')+
  l(teal,'M389 198C405 116 509 100 549 162M385 196Q497 137 549 162')+
  e(ink,387,199,24,8)+e(ink,546,164,22,6)+
  l(w,'M387 199Q443 177 546 164',3)+
  glints(star(w,387,198,1.2)+star(w,545,163,0.9)+star(spark,448,96,0.5))),

 scene('five-minute-light','Five-minute light','Fünf-Minuten-Licht',
  'A four-pointed star shines through concentric halos above a low horizon.',
  'Ein vierzackiger Stern leuchtet durch mehrere Lichtringe über einem flachen Horizont.',12,
  star(p,388,90,0.42)+e(p,560,56,1.4)+e(b,487,28,1)+
  f(a,'M228 220Q371 200 474 154Q542 143 600 86V220Z')+
  f(j,'M307 219Q400 182 456 162Q542 158 600 116L600 151Q548 181 471 179Q427 185 360 220Z')+
  e(j,471,122,76)+e(lilac,471,122,58)+e(p,471,122,46)+e(b,471,122,29)+
  e(dark?'#55458F':'#302A63',471,122,18)+
  glints(star('#FDFBFF',471,122,5.4))+
  f(slate,'M183 220Q379 211 471 171Q530 146 600 134V220Z')+
  f(b,'M316 220Q470 167 600 151V163Q482 179 403 220Z')+
  f(lilac,'M443 220Q550 197 600 187V220Z')+
  l(teal,'M333 207Q458 186 498 159L569 140',3)+
  glints(star(b,531,67,0.7)+star(p,347,143,0.6)+star(w,499,159,0.8))),

 scene('flareside','Flareside','Flammensaum',
  'Two loops of plasma rise from the curved edge of a star.',
  'Zwei Plasmaschleifen steigen vom gewölbten Rand eines Sterns auf.',15,
  star(p,368,95,0.42)+e(p,504,39,1.4)+e(b,585,46,1)+
  f(a,'M326 220C395 150 491 83 600 81V220Z')+
  f(slate,'M428 220Q473 143 600 135V220Z')+
  f(p,'M438 220C478 174 543 155 600 156V220Z')+
  f(orchid,'M456 220C502 189 548 171 600 173V220Z')+
  t(-21,8,f(lilac,'M471 181C428 112 460 69 503 72C548 80 511 144 530 158Q497 140 511 109Q517 84 494 88Q458 93 479 170Z'))+
  f(b,'M524 157C470 30 608 6 573 146L561 146C598 35 493 72 535 153Z')+
  l(teal,'M522 139C494 52 567 32 569 82M573 145L566 150',1.6)+
  l(w,'M449 184L476 165M530 155L570 145',1.6)+
  glints(star(w,451,95,0.6)+star(w,535,69,0.6)+star(w,571,146,0.6))),

 scene('gravitational-caustic','Gravitational caustic','Gravitative Lichtfalte',
  'Two bright arcs bend around a dark disc with a pinpoint of light at its centre.',
  'Zwei helle Bögen krümmen sich um eine dunkle Scheibe mit einem Lichtpunkt in der Mitte.',16,
  star(p,382,98,0.42)+e(p,460,58,1.4)+e(b,564,57,1)+
  f(a,'M338 220Q367 143 442 118Q510 72 600 41V220Z')+
  e(h,476,132,62)+e(slate,476,132,42)+e(ink,476,132,32)+
  f(j,'M391 185C363 149 404 95 460 80C506 63 569 64 588 103C546 80 505 80 460 94C421 107 382 148 391 185Z')+
  f(lilac,'M406 176C389 144 434 103 469 93C513 80 558 84 580 112C532 93 504 98 480 107C433 124 419 151 406 176Z')+
  f(p,'M473 168Q501 132 568 132Q588 133 600 143Q545 139 473 168Z')+
  l(w,'M417 147Q451 107 504 101M504 153Q552 137 579 139',1.5)+
  l(teal,'M401 169Q418 116 490 96M473 168Q502 137 564 136')+
  e(b,477,137,6.84)+star(w,477,137,0.9)+
  glints(star(w,442,120,0.71)+star(w,481,148,0.34)+star(spark,543,103,0.39)+star(w,552,138,0.51)+
   e(w,566,82,1.4))),

 scene('heliopause','The heliopause','Die Heliopause',
  'A stellar wind meets a curved boundary marked by bands of light.',
  'Ein Sternwind trifft auf eine bogenförmige Grenze aus Lichtbändern.',10,
  star(p,360,80,0.42)+e(p,396,54,1.4)+e(b,524,32,1)+
  f(a,'M292 220Q335 65 466 53L600 49V220Z')+
  f(j,'M311 220C358 49 462 57 600 65V220Z')+
  f(b,'M335 220C385 57 467 65 600 84V220Z')+
  f(slate,'M356 220C393 77 487 70 600 94V220Z')+
  f(p,'M380 220Q442 55 600 120V220Z')+
  f(g,'M405 220C430 110 533 98 600 129V220Z')+
  f(teal,'M495 173L389 177 503 186Z')+
  f(lilac,'M516 169L427 125 518 153Z')+
  e(p,527,176,49)+e(b,527,176,36)+star(w,527,176,3.1)+
  l(teal,'M350 175Q406 43 586 79')+
  glints(star(w,385,151,0.6)+star(spark,425,84,0.6)+star(spark,487,64,0.6))),

 scene('ion-tail','Ion tail','Ionenschweif',
  'Bright tails fan out behind a small, rocky comet.',
  'Hinter einem kleinen felsigen Kometen fächern sich leuchtende Schweife auf.',16,
  star(p,372,133,0.42)+e(p,440,64,1.4)+e(b,518,35,1)+
  f(a,'M300 220C407 184 484 75 600 26V220Z')+
  f(j,'M400 181Q467 42 581 17Q497 77 470 137Z')+
  f(b,'M411 173Q497 35 600 23Q530 50 496 109Q462 144 411 173Z')+
  f(lilac,'M414 177Q475 93 600 81Q546 105 501 142Q462 171 414 177Z')+
  f(p,'M420 176Q504 130 586 121Q506 151 475 168Q446 183 420 176Z')+
  l(teal,'M429 163Q498 70 568 43M445 166Q511 123 586 98',1.4)+
  f(slate,'M391 192L399 177 414 169 426 176 429 187 413 200 395 198Z')+
  l(teal,'M392 191L399 177 417 169M431 169Q480 100 534 63')+
  f(p,'M301 220Q356 207 384 181L365 204Z')+
  glints(star(w,423,175)+star(spark,525,88,0.34)+e(w,552,127,2)+star(spark,574,50,0.31)+e(w,404,186,1.6))),

 scene('magnetar-jets','Magnetar jets','Magnetarstrahlen',
  'Opposing jets of light cross a cluster of tilted rings around a dense star.',
  'Zwei gegenläufige Lichtstrahlen durchqueren die geneigten Ringe um einen dichten Stern.',10,
  star(p,350,129,0.42)+e(p,428,73,1.4)+e(b,481,51,1)+
  f(a,'M340 220Q409 130 473 118L600 60V220Z')+
  f(j,'M358 220L463 159 481 136 499 96 600 33 531 113 512 137 490 169 425 220Z')+
  f(lilac,'M393 220L476 153 486 132 502 119 600 49 525 129 509 144 495 167 420 220Z')+
  e(slate,496,142,38,29)+e(shade,496,142,26,19)+e(b,496,142,14)+
  l(b,'M365 209Q429 166 457 182Q482 201 531 171Q569 150 542 136M446 134Q458 101 493 98Q529 94 558 65',1.3)+
  l(p,'M440 123C527 32 616 156 506 189M488 90C391 99 387 215 512 191',2.3)+
  l(teal,'M468 105C559 94 563 167 518 172')+
  glints(f(w,'M435 202L492 141 553 91 503 147Z')+
   star(violet,496,142,1.06)+star(w,558,83,0.35)+star(w,443,191,0.32))),

 scene('microflare','Microflare','Mikroeruption',
  'A small eruption sends a fan of light above a jagged ridge.',
  'Eine kleine Eruption schleudert einen Lichtfächer über einen zerklüfteten Grat.',13,
  star(p,375,98,0.42)+e(p,464,48,1.4)+e(b,536,78,1)+
  f(a,'M304 220Q402 169 503 107L600 88V220Z')+
  f(j,'M350 220L435 186 470 147 489 154 505 133 536 143 569 120 600 126V220Z')+
  f(slate,'M0 220L368 220 430 206 453 207 472 184 495 197 520 163 544 168 576 151 600 146V220Z')+
  t(-167.02,-65.67,f(p,'M493 199Q471 161 431 134Q482 147 493 199ZM493 199Q507 142 488 98Q524 143 493 199ZM493 199Q531 168 575 166Q539 179 493 199Z')+
   f(b,'M493 199Q485 151 468 120Q498 138 493 199ZM493 199Q523 155 550 145Q525 164 493 199Z'),0,1.33)+
  f(lilac,'M302 220Q449 214 494 195Q531 207 574 199Q531 219 473 212Z')+
  l(teal,'M491 198Q531 168 560 154')+
  glints(t(-167.02,-65.67,star(w,493,198,1.5)+star(w,469,154,0.38)+star(w,522,167,0.29)+e(w,505,147,2)+e(w,546,154,1.5),0,1.33)))
]
