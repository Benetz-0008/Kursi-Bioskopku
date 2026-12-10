// XXI Gandaria City · Studio 2 (Regular) — denah asli, layar & tribun estimasi
(function(){const {rg}=KR;
const sl=n=>n-1+(n>=7?1:0)+(n>=16?1:0);   // 2 lorong antar blok (7|6 dan 15|16)
const full=rg(1,19),mid=rg(3,19);
KR.add('xxigc2',{n:'XXI Gandaria City · Studio 2',w:12,h:5,d:4,pit:1,ns:21,x:'Regular',rk:()=>.25,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x9a7b2a,wc:0x16130c,fc:0x14130f,lc:0xe0b84a,ui:'#e0b84a'},
 rows:[...'NMLKJHGFED'].map(l=>[l,mid,0,0,sl]).concat(['C','B','A'].map(l=>[l,full,0,0,sl]))});})();
