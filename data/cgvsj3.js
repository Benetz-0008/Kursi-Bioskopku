// CGV Slipi Jaya · Audi 3 (Regular)
(function(){const {rg}=KR;
const sl=n=>18-n,R=(l,s,dz,t)=>[l,s,dz||0,0,sl,t];
const a=[...rg(1,13),...rg(15,18)],b=[...rg(5,13),...rg(15,18)],c=[1,2,3,...b];
KR.add('cgvsj3',{n:'CGV Slipi Jaya · Audi 3 (Regular)',w:13,h:5.5,d:5,pit:1.1,ns:18,x:'Regular',rk:()=>.3,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x8f2430,wc:0x1a1214,fc:0x17161a,lc:0xff7a7a,ui:'#8f2430'},
 rows:[R('L',a),R('K',a),R('J',a),R('H',b,1),...[...'GFED'].map(l=>R(l,b)),R('C',c),R('B',c),R('A',rg(1,18),0,'sb')]});})();
