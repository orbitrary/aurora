module.exports=({p,b,w,a,j,k,t,f,l,e,o,slate,teal,lilac,spark,ink,shade,star,glints,scene})=>[
 scene('bow-resonance','Bow resonance','Bugresonanz',
  'A wave curls over an angular rock and dips steeply behind it.',
  'Eine Welle wölbt sich über einen kantigen Felsen und fällt dahinter steil ab.',11,
  star(p,359,103,0.42)+e(p,432,62,1.4)+e(b,511,78,1)+
  f(a,'M273 220Q395 167 600 86V220Z')+
  f(j,'M298 220Q431 173 600 126V220Z')+
  f(b,'M363 220C352 162 421 100 486 120C543 137 499 188 536 194Q560 200 600 169V185Q548 222 521 205C475 185 523 141 485 132C429 110 382 174 394 220Z')+
  f(lilac,'M420 203L454 145 487 136 503 171 478 200Z')+
  f(slate,'M454 145L487 136 503 171 469 167Z')+
  f(p,'M420 203L454 145 465 171Z')+
  f(ink,'M285 220L435 207 511 220Z')+
  l(teal,'M350 201Q366 116 425 115M481 117Q537 143 533 178')+
  glints(l(w,'M378 207Q367 162 420 132M515 172Q501 194 529 201Q550 209 576 193',1.75)+
   star(w,422,132,0.65)+star(w,530,199,0.52))),

 scene('crosscurrent','Crosscurrent','Gekreuzte Strömungen',
  'Two streams of light cross a broad rising wave.',
  'Zwei Lichtströme kreuzen eine breite aufsteigende Welle.',12,
  star(p,384,43,0.42)+e(p,469,69,1.4)+e(b,534,42,1)+
  f(a,'M282 220Q394 172 600 79V220Z')+
  f(j,'M290 220L450 140 600 127V220Z')+
  f(slate,'M334 220L440 169 600 145V220Z')+
  f(k,'M332 220Q436 98 600 81V107Q478 107 385 220Z')+
  f(p,'M358 220Q440 106 600 107V128Q466 129 380 220Z')+
  f(b,'M346 98C481 60 461 229 600 163V187C453 238 460 74 346 98Z')+
  f(teal,'M390 70C467 61 475 164 592 132C463 183 486 82 390 70Z')+
  l(b,'M415 220Q467 148 600 137M480 220Q540 171 600 166',3)+
  l(w,'M374 211Q439 117 600 116M394 102C468 126 474 194 600 177',2.2)+
  glints(star(w,453,144,0.9)+star(w,486,131,0.8)+star(w,511,167,0.6)+star(w,472,160,0.6))),

 scene('cymatic-island','Cymatic island','Klangmusterinsel',
  'A flower-shaped pattern fills the centre of a circular plate.',
  'Ein blütenförmiges Muster füllt die Mitte einer runden Platte.',15,
  star(p,370,104,0.42)+e(p,436,51,1.4)+e(b,549,48,1)+
  f(a,'M274 220Q402 171 600 84V220Z')+
  f(j,'M303 220L390 187 470 192 600 155V220Z')+
  e(b,476,185,77,31)+
  f(slate,'M301 220L387 211 421 169 516 161 552 201 600 220Z')+
  f(lilac,'M456 220L483 167 516 176 527 210Z')+
  t(-4,-35,e(slate,486,158,104,47)+e(lilac,483,151,94,42)+
   l(p,'M481 150C413 131 419 172 481 150C475 111 504 112 481 150C546 129 543 171 481 150C487 190 459 192 481 150Z')+
   l(b,'M482 150C454 116 425 138 482 150C544 139 509 119 482 150C451 183 497 197 482 150Z',1.5))+
  o(teal,481,116,76,34,2)+o(w,481,116,64,28,1.3)+
  glints(t(-4,-35,star(w,482,150,0.8)+star(w,432,148,0.45)+star(w,487,120,0.48)+star(w,531,151,0.5)+star(w,477,180,0.52)))),

 scene('delayed-echo','Delayed echo','Verzögertes Echo',
  'Three pairs of curved echoes spread out from a light beside a steep wall.',
  'Drei Paare gebogener Echowellen breiten sich von einem Licht neben einer Steilwand aus.',15,
  star(p,323,115,0.42)+e(p,406,62,1.4)+e(b,513,38,1)+
  f(a,'M280 220Q404 163 600 64V220Z')+
  f(j,'M307 220L452 160 600 110V220Z')+
  f(slate,'M600 25Q540 65 546 143Q538 180 504 220H600Z')+
  f(p,'M600 25Q564 116 600 161Q561 116 577 51Z')+
  f(b,'M314 220Q459 184 540 196Q483 204 432 220Z')+
  t(527,148,f(p,'M-12 -104Q-177 -39 -88 59Q-159 -39 -12 -104Z')+
   f(b,'M-88 59Q-148 20 -131 -18Q-127 26 -88 59Z'),0,1.24)+
  t(527,148,f(p,'M-12 -104Q-177 -39 -88 59Q-159 -39 -12 -104Z')+
   f(b,'M-88 59Q-148 20 -131 -18Q-127 26 -88 59Z'),-8,0.92)+
  t(527,148,f(p,'M-12 -104Q-177 -39 -88 59Q-159 -39 -12 -104Z')+
   f(b,'M-88 59Q-148 20 -131 -18Q-127 26 -88 59Z'),-16,0.6)+
  e(b,516,149,25)+e(p,517,149,17)+
  l(teal,'M444 168L517 149 554 108',2,'3 6')+
  glints(star(w,517,149,1.3)+star(w,548,107,0.6)+star(spark,419,96,0.6))),

 scene('harmonic-bowls','Harmonic bowls','Schwingungsschalen',
  'A fine wave runs along the rims of three bowls of different sizes.',
  'Eine feine Welle verläuft über die Ränder dreier unterschiedlich großer Schalen.',13,
  star(p,356,86,0.42)+e(p,442,61,1.4)+e(b,534,36,1)+
  f(a,'M279 220Q389 168 600 86V220Z')+
  f(j,'M314 220L397 182 475 187 600 147V220Z')+
  f(slate,'M274 220L455 186 600 89V220Z')+
  f(p,'M352 171Q451 224 492 132Q454 257 352 171Z')+
  f(b,'M445 135Q523 185 553 92Q541 202 445 135Z')+
  f(lilac,'M514 101Q557 128 594 60Q576 162 514 101Z')+
  l(b,'M341 163C383 184 415 108 456 133C488 155 511 84 536 97Q559 111 591 59',4)+
  l(w,'M341 163C383 184 415 108 456 133C488 155 511 84 536 97Q559 111 591 59',0.85)+
  glints(star(w,443,128,0.6)+star(w,521,96,0.6)+star(w,572,83,0.6))),

 scene('phase-slip','Phase slip','Phasensprung',
  'Parallel waves shift as they pass a pointed rock.',
  'Parallele Wellen versetzen sich an einer spitzen Felsnadel.',16,
  star(p,424,76,0.42)+e(p,503,49,1.4)+e(b,534,92,1)+
  f(a,'M274 220Q407 172 600 68V220Z')+
  f(j,'M303 220L600 96V170L405 220Z')+
  l(p,'M347 205Q423 183 455 145Q471 121 505 127Q550 137 600 109M380 211Q449 188 474 158Q493 137 523 145Q558 153 600 129M413 220Q472 198 495 173Q514 155 542 164Q570 173 600 154')+
  f(p,'M308 209Q437 176 472 112L490 122Q432 196 308 209Z')+
  f(b,'M492 142Q546 167 600 137V151Q536 187 492 159Z')+
  f(slate,'M323 220L486 193 600 179V220Z')+
  f(slate,'M466 178L479 133 510 104 515 153 494 191Z')+
  f(b,'M479 133L510 104 500 144 475 159Z')+
  l(teal,'M478 133L510 104 501 141',1.6)+
  glints(star(w,479,135,0.75)+star(w,497,161,0.5)+star(spark,472,187,0.48)+star(w,533,146,0.3)+e(w,559,129,1.9))),

 scene('spectrum-prism','Spectrum bands','Spektralbänder',
  'A single wave splits into a fan of narrow bands at a small prism.',
  'An einem kleinen Prisma fächert sich eine einzelne Welle in schmale Bänder auf.',16,
  star(p,395,81,0.42)+e(p,467,64,1.4)+e(b,551,55,1)+
  f(a,'M282 220Q417 166 600 82V220Z')+
  f(j,'M313 220L402 177 460 185 526 152 600 151V220Z')+
  f(slate,'M215 220L600 88V220Z')+
  f(slate,'M420 190L473 144 517 149 496 191 457 209Z')+
  f(b,'M473 144L517 149 485 169 444 169Z')+
  f(lilac,'M479 155L600 73V89L490 161Z')+
  f(p,'M490 161L600 100V118L492 167Z')+
  f(b,'M493 167L600 128V145L493 174Z')+
  f(k,'M497 172L600 157V172L497 179Z')+
  f(teal,'M299 165C353 98 364 246 410 151Q426 131 478 158C395 115 436 217 362 199Q323 140 299 165Z')+
  l(b,'M305 160C341 109 367 235 410 165Q425 138 481 158',3.3)+
  l(w,'M305 160C341 109 367 235 410 165Q425 138 481 158',0.85)+
  glints(star(w,479,159,0.9)+star(w,345,158,0.6)+star(w,566,112,0.6))),

 scene('standing-nodes','Standing nodes','Schwingungsknoten',
  'Two waves cross at four bright nodes between two supports.',
  'Zwischen zwei Stützen kreuzen sich zwei Wellen an vier leuchtenden Knoten.',13,
  star(p,366,91,0.42)+e(p,452,61,1.4)+e(b,526,51,1)+
  f(a,'M272 220Q397 177 600 91V220Z')+
  f(j,'M293 220L390 179 455 184 518 160 600 164V220Z')+
  f(slate,'M0 220H340L412 207 472 216 600 190V220Z')+
  f(slate,'M316 220L357 131 374 127 387 220Z')+
  f(ink,'M519 220L566 126H583L600 220Z')+
  f(b,'M342 201L358 143 369 135 360 195Z')+
  f(p,'M555 206L576 136 579 201Z')+
  l(lilac,'M367 144H577',2,'3 4')+
  l(b,'M367 144Q400 39 435 144Q470 218 505 144Q540 39 577 144',4)+
  l(p,'M367 144Q400 222 435 144Q470 66 505 144Q540 222 577 144',4)+
  e(teal,367,144,7)+e(teal,435,144,7)+e(teal,505,144,7)+e(teal,577,144,7)+
  glints(star(w,367,144,0.6)+star(w,435,144,0.6)+star(w,505,144,0.6)+star(w,577,144,0.6))),

 scene('transverse-gate','Transverse gate','Wellentor',
  'A wave rises and falls between two tilted pillars.',
  'Eine Welle steigt und fällt zwischen zwei geneigten Pfeilern.',12,
  star(p,384,113,0.42)+e(p,446,59,1.4)+e(b,524,45,1)+
  f(a,'M280 220Q394 166 600 73V220Z')+
  f(j,'M323 220L402 178 487 182 600 139V220Z')+
  f(ink,'M225 220L398 173 468 203 542 146 600 170V220Z')+
  f(b,'M361 220L407 188 433 196Z')+
  f(slate,'M388 195L428 113 442 118 411 202Z')+
  f(shade,'M513 165L552 85 568 96 537 174Z')+
  f(p,'M345 199Q380 179 409 183Q433 188 458 162Q472 143 488 143Q507 142 530 155Q566 163 600 126V144Q566 180 527 168Q502 151 487 158Q466 188 446 197Q428 205 406 194Q378 185 345 207Z')+
  l(teal,'M388 195L428 113 442 118M513 165L552 85 568 96',2.6)+
  glints(l(k,'M374 194Q405 186 428 192Q452 190 472 167Q489 149 507 159Q537 181 575 150')+
   star(w,486,159,0.69)+star(w,432,192,0.4)+star(w,539,167,0.54))),

 scene('wake-train','Wake train','Wellenzug',
  'A pointed crest leaves several smaller waves in its wake.',
  'Eine spitze Wellenkrone zieht mehrere kleinere Wellen hinter sich her.',13,
  star(p,390,98,0.42)+e(p,448,53,1.4)+e(b,508,76,1)+
  f(a,'M269 220Q388 173 600 80V220Z')+
  f(j,'M293 220Q414 168 600 111V151Q498 174 419 220Z')+
  t(0,-36,f(p,'M329 220Q409 161 498 159Q538 156 600 113V134Q546 176 497 170Q427 175 385 220Z')+
   f(lilac,'M396 220Q446 189 509 185Q555 185 600 149V164Q565 198 515 196Q468 196 437 220Z')+
   f(b,'M461 220Q506 208 548 203Q576 199 600 176V189Q577 217 529 220Z'))+
  f(slate,'M247 220C445 156 504 209 600 136V220Z')+
  f(p,'M327 220C427 180 527 218 600 158C553 220 438 187 413 220Z')+
  f(lilac,'M498 111Q556 108 577 38Q594 110 517 136Z')+
  f(b,'M517 117Q535 122 577 38Q554 124 517 143Z')+
  l(w,'M514 116Q565 82 575 57')+
  glints(t(0,-36,l(w,'M379 207Q430 168 484 169M483 197Q548 191 580 166',1.6)+
    star(w,483,168,0.6)+star(w,578,164,0.45)+star(w,558,208,0.41))))
]
