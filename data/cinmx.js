// Cinépolis Senayan Park · Macro XE (baris C-D tengah = Magnify8)
(function(){
const mk2=(l,sg,tag)=>{const Ls=[],mp={};sg.forEach(([a,b])=>{for(let i=a;i<=b;i++)Ls.push(i)});const N=Ls.length;Ls.forEach((v,i)=>mp[N-i]=v);return [l,Ls.map((_,i)=>N-i),0,0,n=>35-mp[n],tag]};
const wide=[[0,5],[8,27],[30,35]],mid=[[3,5],[8,27],[30,32]],mg=n=>n>=4&&n<=23?'mg':'';
KR.add('cinmx',{n:'Cinépolis Senayan Park · Macro XE',w:18,h:8,cr:45,d:6,pit:1.15,ns:36,x:'Macro XE',rk:()=>.32,
 note:'Denah kursi asli · layar, jarak & tribun estimasi',
 th:{sc:0x2a4a9b,wc:0x141824,fc:0x15171d,lc:0x4d8dff,ui:'#2a4a9b'},
 rows:[mk2('M',wide),mk2('L',wide),mk2('K',wide),mk2('J',mid),mk2('H',mid),mk2('G',mid),mk2('F',mid),mk2('E',mid),mk2('D',mid,mg),mk2('C',mid,mg),mk2('B',mid),mk2('A',[[3,8],[11,30]])]});})();
