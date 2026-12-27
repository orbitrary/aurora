module.exports=({p,b,w,a,h,j,k,t,f,l,e,slate,teal,lilac,spark,ink,shade,steel,violet,orchid,star,glass,glints,scene})=>[
 scene('aerogel-cube','Aerogel cube','Aerogelwürfel',
  'A ray of light widens as it passes through a translucent cube.',
  'Ein Lichtstrahl fächert sich in einem durchscheinenden Würfel auf.',15,
  star(p,375,68,0.42)+e(p,447,76,1.4)+e(b,547,41,1)+
  f(a,'M278 220Q405 190 472 104Q539 61 600 70V220Z')+
  f(j,'M316 220Q479 180 600 145V220Z')+
  glass(0.63,f(p,'M403 117L500 75 564 112 470 151Z'))+
  glass(0.67,f(b,'M403 117L470 151 470 208 403 171Z'))+
  glass(0.64,f(lilac,'M470 151L564 112 564 164 470 208Z'))+
  l(steel,'M403 117L470 151 564 112 500 75ZM403 117V171L470 208 564 164V112M470 151V208',1.5)+
  l(shade,'M425 143L510 108 542 123 458 159ZM456 169L544 131M476 175L549 144',1.25,'2 4')+
  l(teal,'M403 117L470 151V207M470 151L564 112')+
  l(b,'M325 164L411 159',1.8)+
  glints(f(w,'M379 161L469 151 586 115 567 130 473 160Z')+
   star(violet,470,155,0.75)+star(violet,534,137,0.48)+star(violet,430,156,0.31))),

 scene('brittle-rain','Brittle rain','Kristallregen',
  'A large crystal breaks into a shower of angular fragments.',
  'Ein großer Kristall zerbricht in einen Schauer kantiger Splitter.',14,
  star(p,347,92,0.42)+e(p,415,52,1.4)+e(b,548,47,1)+
  f(a,'M268 220Q386 180 600 42V220Z')+
  f(j,'M300 220L600 79V122Q458 163 370 220Z')+
  f(slate,'M301 220L450 192 600 152V220Z')+
  f(b,'M387 220L507 172 600 168V181L504 196Z')+
  f(lilac,'M397 102L447 49 484 58 469 98 483 118 456 157 425 138Z')+
  f(p,'M397 102L447 102 469 98 482 121 455 157 421 136Z')+
  f(slate,'M397 102L424 136 456 157 447 102Z')+
  f(b,'M492 64L531 79 518 110 488 118 480 95Z')+
  f(k,'M536 85L551 95 556 124 532 109Z')+
  f(p,'M499 124L523 116 545 136 520 161 501 154Z')+
  f(lilac,'M523 116L545 136 537 144 519 135Z')+
  f(b,'M480 146L490 129 497 149 488 163Z')+
  f(k,'M551 131L572 129 561 146Z')+
  f(p,'M540 169L553 155 557 170Z')+
  f(teal,'M569 112L579 85 585 98Z')+
  f(lilac,'M456 174L475 155 474 176Z')+
  l(w,'M448 103L468 98 483 118 456 157M493 123L520 116',1.6)+
  glints(star(spark,489,120,1.1)+star(w,447,104,0.6)+star(w,537,140,0.6))),

 scene('double-refraction','Double refraction','Doppelbrechung',
  'A tilted crystal splits a single beam into two diverging rays.',
  'Ein geneigter Kristall spaltet einen Lichtstrahl in zwei auseinanderlaufende Strahlen.',16,
  star(p,399,77,0.42)+e(p,455,39,1.4)+e(b,535,65,1)+
  f(a,'M303 220Q401 162 483 118Q550 78 600 82V220Z')+
  f(j,'M297 220L392 180 436 188 536 157 600 162V220Z')+
  f(slate,'M0 220H310L426 205 476 215 600 182V220Z')+
  f(p,'M452 149L478 78 535 114 535 163 484 182Z')+
  f(lilac,'M452 149L478 78 499 123 484 182Z')+
  f(shade,'M499 123L535 114 535 163 484 182Z')+
  f(b,'M499 131L600 151V163L500 143Z')+
  f(orchid,'M498 138L600 202V211L496 145Z')+
  f(p,'M359 126L494 130 501 145 374 141Z')+
  e(p,367,133,7.6)+star(w,367,133)+
  l(teal,'M455 148L478 78 500 123')+
  glints(f(w,'M367 131L497 134 508 143 376 138Z')+
   star(violet,497,138,0.91)+star(spark,541,152,0.3)+star(w,574,187,0.3))),

 scene('fluorite-raft','Fluorite raft','Fluoritfloß',
  'Three faceted crystals cluster above a narrow reflection.',
  'Drei geschliffene Kristalle stehen dicht über einem schmalen Spiegelbild.',14,
  star(p,385,95,0.42)+e(p,484,62,1.4)+e(b,556,69,1)+
  f(a,'M259 220Q412 173 600 109V220Z')+
  f(j,'M253 220Q385 177 480 177Q542 172 600 147V220Z')+
  f(p,'M337 220Q445 181 600 186V203Q500 201 408 220Z')+
  f(slate,'M325 220L456 176 600 165V220Z')+
  f(lilac,'M422 194L463 181 484 188 509 186 600 176V189L507 203 477 194 458 201Z')+
  f(teal,'M557 186L582 178 591 183 571 191Z')+
  f(slate,'M426 156L434 124 466 103 491 123 485 158 460 177Z')+
  f(k,'M434 124L466 103 491 123 456 143Z')+
  f(k,'M456 143L491 123 485 158 460 177Z')+
  f(b,'M486 171L493 142 525 118 551 138 549 166 517 184Z')+
  f(lilac,'M493 142L525 118 551 138 517 155Z')+
  f(p,'M539 161L558 129 581 128 597 151 579 174Z')+
  l(w,'M445 194L465 191M491 198L531 189M551 182H568',1.6)+
  glints(star(w,457,143,0.6)+star(w,522,139,0.6)+star(w,573,142,0.6))),

 scene('fracture-lantern','Fracture lantern','Licht im Gesteinsbruch',
  'A luminous shard rises from a split in dark rock.',
  'Ein leuchtender Splitter ragt aus einem Spalt im dunklen Fels.',12,
  star(p,396,99,0.42)+e(p,472,73,1.4)+e(b,559,71,1)+
  f(a,'M273 220L390 166 457 118 516 110 600 65V220Z')+
  f(j,'M310 220L391 172 421 178 468 142 530 141 600 107V220Z')+
  f(slate,'M0 220H340L414 179 460 180 494 220ZM506 220L546 168 600 139V220Z')+
  e(lilac,504,165,52)+e(h,504,165,41)+
  f(lilac,'M462 211L466 148 503 91 517 146 492 216Z')+
  f(b,'M503 91L495 158 492 216 517 146Z')+
  f(p,'M507 210L530 158 562 141 559 177 537 219Z')+
  f(k,'M439 212L429 177 448 151 466 179 468 216Z')+
  f(teal,'M503 89L506 32 511 94 508 156 490 207Z')+
  f(ink,'M309 220L414 195 461 209 489 204 557 190 600 195V220Z')+
  l(w,'M506 62L505 152 491 201L478 207',2.4)+
  glints(star(w,503,108,0.7)+star(w,548,157,0.48)+star(w,443,167,0.54)+
   l(teal,'M458 217L490 198 502 156',1))),

 scene('frost-dendrite','Frost dendrite','Frostzeichnung',
  'A six-armed frost crystal branches out from a bright centre.',
  'Sechs verzweigte Arme eines Eiskristalls gehen von einer hellen Mitte aus.',11,
  star(p,372,72,0.42)+e(p,416,46,1.4)+e(b,572,54,1)+
  f(a,'M274 220Q378 168 600 72V220Z')+
  f(j,'M314 220L477 121 600 102V220Z')+
  f(slate,'M337 220L470 140 600 124V220Z')+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),12)+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),72)+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),132)+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),192)+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),252)+
  t(484,126,f(b,'M0 0L-6 -54 0 -89 6 -54Z')+
   f(p,'M0 0L-9 -32 -27 -50 -6 -37 0 -61 6 -37 28 -52 6 -21Z')+
   l(teal,'M0 -47L-16 -66M0 -47L19 -65',3)+
   l(w,'M0 -74V-5',1.6),312)+
  e(p,484,126,16)+e(teal,484,126,11)+
  glints(star(w,484,126,1.1)+star(spark,511,43,0.6)+star(spark,564,105,0.6)),'glimmer'),

 scene('geode-tide','Geode tide','Drusengezeiten',
  'Crystals hang from the roof of a geode above rippling water.',
  'Kristalle hängen vom Gewölbe einer Druse über leicht bewegtem Wasser.',13,
  star(p,366,138,0.42)+e(p,414,71,1.4)+e(b,514,42,1)+
  f(a,'M294 220Q385 143 452 97Q547 66 600 73V220Z')+
  f(j,'M370 220L389 141 441 83 524 69 591 103 600 170V220Z')+
  f(slate,'M397 220L414 149 450 105 517 89 575 115 600 179V220Z')+
  f(lilac,'M414 149L452 109 473 101 471 138 490 109 510 91 521 136 544 115 560 112 555 145 580 135 600 179 571 169 548 173 520 147 499 165 471 145 444 169Z')+
  f(b,'M400 220L461 185 523 168 600 180V220Z')+
  f(k,'M411 211L449 183 473 198 491 176 521 199 550 171 571 186 600 179V189L529 208Z')+
  l(w,'M440 201L479 192M507 190L555 186 590 189',1.6)+
  l(p,'M415 148L450 109 511 92')+
  glints(l(teal,'M433 205L476 186 526 176 582 183M451 212L518 191 568 194',1.75)+
   star(w,471,140,0.58)+star(w,520,138,0.6)+star(w,554,151,0.42)+star(w,514,180,0.6))),

 scene('halite-steps','Halite steps','Halitstufen',
  'Three salt crystals form a staircase on a slope.',
  'Drei Salzkristalle bilden eine Treppe an einem Hang.',13,
  star(p,375,106,0.42)+e(p,492,81,1.4)+e(b,551,55,1)+
  f(a,'M235 220Q411 181 600 111V220Z')+
  f(j,'M249 220Q391 175 600 150V220Z')+
  f(b,'M309 220L423 197 600 178V196L447 210 403 220Z')+
  f(lilac,'M249 220L383 159 600 77V189Z')+
  f(slate,'M374 193L400 173 450 177 450 200 401 212Z')+
  f(lilac,'M374 193L400 173 450 177 420 196Z')+
  f(slate,'M447 174L477 147 522 150 522 181 476 197Z')+
  f(p,'M447 174L477 147 522 150 498 177Z')+
  f(k,'M516 160L550 116 595 123 600 159 558 184Z')+
  f(k,'M516 160L550 116 595 123 571 158Z')+
  f(slate,'M516 160L565 157 595 116 599 164 555 183Z')+
  f(b,'M516 160L565 157 555 183Z')+
  l(w,'M516 160L565 157 595 116',1.6)+
  glints(star(w,415,187,0.56)+star(w,482,165,0.69)+star(w,558,137,0.75)+e(w,544,177,1.8)+
   l(teal,'M456 204L502 194M526 193L564 187',1))),

 scene('interference-sheets','Interference sheets','Interferenzschichten',
  'Overlapping translucent plates form a narrow strip of light.',
  'Überlappende, durchscheinende Platten bilden einen schmalen Lichtstreifen.',14,
  star(p,369,134,0.42)+e(p,418,59,1.4)+e(b,539,52,1)+
  f(a,'M309 220Q406 181 453 102Q547 71 600 61V220Z')+
  f(lilac,'M398 173L457 56 532 111 478 198Z')+
  glass(0.75,f(b,'M426 202L469 91 551 72 562 171 481 214Z'))+
  glass(0.78,f(p,'M470 208L504 106 591 121 555 183Z'))+
  f(slate,'M458 194L489 114 515 133 489 188Z')+
  l(steel,'M398 173L478 198 532 111 457 56ZM426 202L481 214 562 171M504 106L555 183 591 121',1.75)+
  l(teal,'M426 202L469 91 551 73M469 207L504 106 589 121',1.6)+
  l(w,'M456 73L495 104',1.6)+
  glints(f(teal,'M486 181L514 124 532 128 500 182Z')+
   star(w,510,143,0.75)+star(w,531,129,0.42)+star(w,479,174,0.39))),

 scene('mica-fan','Mica fan','Glimmerfächer',
  'Four thin sheets of mica fan out from a single bright point.',
  'Vier dünne Glimmerblättchen fächern sich von einem hellen Punkt aus auf.',11,
  star(p,386,87,0.42)+e(p,455,52,1.4)+e(b,527,35,1)+
  f(a,'M284 220Q412 183 493 111Q549 78 600 82V220Z')+
  f(j,'M359 220L397 182 471 188 520 161 600 173V220Z')+
  f(slate,'M338 220L446 198 496 202 545 190 600 196V220Z')+
  f(p,'M483 204L406 139 466 146 496 199Z')+
  f(b,'M488 204L443 91 496 118 504 202Z')+
  f(lilac,'M496 204L503 72 533 119 511 205Z')+
  f(k,'M503 207L571 101 581 151 518 208Z')+
  l(steel,'M485 197L467 148M497 194L483 127M507 191L517 118M518 193L562 147',1.4)+
  f(slate,'M355 220L459 191 497 206 534 192 600 183V220Z')+
  f(teal,'M432 220L488 206 498 211 552 192 508 220Z')+
  l(p,'M503 72L533 119 504 193')+
  glints(star(w,500,203,0.94)+star(w,478,148,0.4)+star(w,516,122,0.38)+star(w,568,146,0.4)))
]
