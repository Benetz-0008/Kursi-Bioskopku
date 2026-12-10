// XXI Djakarta · Studio 1 (Regular) — denah asli, layar & tribun estimasi
(function(){const {rg}=KR;
const sl=n=>n-1+(n>=5?1:0)+(n>=15?1:0);   // 2 lorong: antara 4|5 dan 14|15
const top=rg(3,18),mid=rg(1,18),bk=rg(1,14);
KR.add('xxidj1',{n:'XXI Djakarta · Studio 1 (Regular)',w:11,h:4.6,d:4,pit:1,ns:20,x:'Regular',rk:()=>.25,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x9a7b2a,wc:0x16130c,fc:0x14130f,lc:0xe0b84a,ui:'#e0b84a'},
 rows:[...'MLKJH'].map(l=>[l,top,0,0,sl]).concat([...'GFEDCB'].map(l=>[l,mid,0,0,sl]),[['A',bk,0,0,sl]])});})();
