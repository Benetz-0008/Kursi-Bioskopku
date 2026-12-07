// Cinépolis The Pejaten Park (Reguler)
(function(){const {rg,mk,sX,sY,sXW,sYW}=KR;
KR.add('cinpp',{n:'Cinépolis Pejaten Park (Reguler)',w:11,h:5,cr:30,d:4.5,pit:1.1,ns:24,x:'Studio reguler',rk:()=>.25,
 note:'Denah kursi asli (nomor sebagian buram) · layar, jarak & tribun estimasi',
 th:{sc:0x2a4a9b,wc:0x141824,fc:0x15171d,lc:0x4d8dff,ui:'#2a4a9b'},
 rows:[['F',rg(1,18),0,0,n=>n],
  ...['E','D','C','B'].map(l=>[l,[...rg(1,18),19,20],0,0,n=>n<=18?n:n+2]),
  ['A',rg(1,22),0,0,n=>n<=20?n-1:n+1]]});})();
