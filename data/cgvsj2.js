// CGV Slipi Jaya · Audi 2 (Regular)
(function(){const {rg}=KR;
const sl=n=>n-1,R=(l,s,dz,t)=>[l,s,dz||0,0,sl,t];
const a=[...rg(1,14),...rg(17,20)],b=[...rg(3,9),...rg(14,19)];
KR.add('cgvsj2',{n:'CGV Slipi Jaya · Audi 2 (Regular)',w:13,h:5.5,d:5,pit:1.1,ns:20,x:'Regular',rk:()=>.3,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x8f2430,wc:0x1a1214,fc:0x17161a,lc:0xff7a7a,ui:'#8f2430'},
 rows:[R('L',a),R('K',a),R('J',a),R('H',b,1),...[...'GFED'].map(l=>R(l,b)),R('C',rg(3,19)),R('B',rg(3,19)),['A',rg(1,18),0,0,n=>n,'sb']]});})();
