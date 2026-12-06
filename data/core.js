window.KR={studios:{},base:'',add(id,o){this.studios[id]=o}};
(function(){const rg=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const mk=(l,sg)=>{const Ls=[],mp={};sg.forEach(([a,b])=>{for(let i=a;i<=b;i++)Ls.push(i)});const N=Ls.length;Ls.forEach((v,i)=>mp[N-i]=v);return [l,Ls.map((_,i)=>N-i),0,0,n=>36-mp[n]]};
const sX=[[0,9],[11,25],[27,32]],sY=[[0,9],[12,25],[27,32]],sXW=[[0,9],[11,25],[27,36]],sYW=[[0,9],[12,25],[27,36]];
KR.rg=rg;KR.mk=mk;KR.sX=sX;KR.sY=sY;KR.sXW=sXW;KR.sYW=sYW})();
