'use strict'

// Project the rose onto the water. Its north point stands above the plane.
function rose({t,e,f,l,o,rep,foam,sky,deep,slate,violet,indigo,teal,sea,b,p,w}) {
 const tick = i => {
  const rad = i * Math.PI / 24
  const xy = r => (Math.cos(rad)*r).toFixed(2)+' '+(Math.sin(rad)*r*.322).toFixed(2)
  return l(i%6 ? sky : foam, 'M'+xy(204)+'L'+xy(i%6 ? 193 : 179), i%6 ? 2 : 5)
 }
 return t(906,312,
  e(deep,0,9,220,72)+e(violet,0,4,220,71)+e(slate,0,0,220,71)+
  o(foam,0,0,219,71,3)+o(sea,0,0,170,54,2)+rep(48,tick)+
  f(indigo,'M-109-35L0-17L109-35L54 0L109 35L0 17L-109 35L-54 0Z')+
  f(sky,'M-109-35L0-17L0 0ZM109-35L54 0H0ZM109 35L0 17V0ZM-109 35L-54 0H0Z')+
  f(teal,'M-173 0L0-18L173 0L0 20Z')+
  f(foam,'M-173 0L0-18V0ZM173 0L0 20V0Z')+
  f(deep,'M-39 6L0 56L41 6L4-177Z')+
  f(p,'M-43 0L0-181L43 0L0 53Z')+
  f(b,'M0-181L43 0H0Z M0 0V53L-43 0Z')+
  f(foam,'M0-181L-10-28L-43 0Z M0 53L4 13L43 0Z')+
  l(w,'M-43 0L0-181L43 0',2)+
  e(deep,0,0,18)+e(foam,0,0,12)+e(b,0,0,6))
}

module.exports=function cape(c){
 const {stage,ground,mist,sky,sea,indigo,deep,slate,violet,teal,foam,f,l,p,b,w,lights,glint,layer,star,fir,wash,e}=c
 const curtain=f(mist,'M0 370Q558 395 707 209C846 34 1053 172 1200 0V440H0Z')+
  f(sky,'M579 325C757 260 702 107 962 140Q1126 161 1200 23C1132 208 1010 164 874 174Q767 181 679 303Z')+
  f(indigo,'M640 314C780 255 725 138 958 154C1034 160 1122 167 1200 80C1120 209 958 161 883 180Q810 189 777 249Z')+
  f(teal,'M750 226Q822 147 938 166Q1130 191 1194 100Q1128 195 956 174Q811 155 750 226Z')+
  l(b,'M718 226Q757 151 841 132M994 132Q1100 135 1149 81',2)
 const cliffs=ground(violet,'M0 392L534 359L670 264L736 192L779 210L836 261L955 247L1044 197L1108 226L1200 166')+
  f(sky,'M639 300L736 192L713 245L738 229L683 291Z M965 246L1044 197L1025 227Z')+
  ground(slate,'M0 388L611 326L695 249L736 260L784 285L1018 262L1080 233L1200 202')+
  f(sea,'M508 440L773 251H1036L1200 369V440Z')+
  f(teal,'M685 440L859 259L968 264L882 440Z')+
  glint(986,412,127,sky)+glint(823,405,105,w)+glint(891,429,198,foam)
 const shore=ground(deep,'M0 409L410 381L564 348L654 290L678 293L621 342L774 393L702 399L776 450H1016L1110 382L1064 365L1166 313L1107 272L1200 228')+
  f(slate,'M311 440L621 342L774 393L576 377Z M1200 360L1064 365L1166 313L1125 352Z')+
  fir(642,316,72)+fir(616,326,44)+fir(1155,257,93)+fir(1182,251,141)
 const north=lights([687,144,6,p],[758,80,3,b],[1032,52,5,p],[1098,84,2,b],[819,111,2,p])+
  l(b,'M906 98V136',2,'2 5')+wash(.16,e(p,906,67,42))+
  layer(star(906,67,36,p)+star(906,67,17,w)+glint(910,401,138,w),'north')
 return stage(curtain,cliffs,rose(c),shore,north)
}
