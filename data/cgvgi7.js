// CGV Grand Indonesia · Audi 7 (Regular)
(function(){const {rg}=KR;
const f=n=>22-n;   // nomor naik ke kanan; kursi 1 di kiri
const m=rg(6,20),lo=[1,2,3,...m];
KR.add('cgvgi7',{n:'CGV Grand Indonesia · Audi 7 (Regular)',w:13,h:5.5,d:5,pit:1.1,ns:22,x:'Regular',rk:()=>.3,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x8f2430,wc:0x1a1214,fc:0x17161a,lc:0xff7a7a,ui:'#8f2430'},
 rows:[['L',[...rg(6,11),13,14,...rg(16,20)],0,0,f],...[...'KJHGFED'].map(l=>[l,m,0,0,f]),['C',lo,0,0,f],['B',lo,0,0,f],['A',rg(1,22),0,0,f]]});})();
