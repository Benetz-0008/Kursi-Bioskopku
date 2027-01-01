KR.base=(document.currentScript&&document.currentScript.src||'').replace(/assets\/engine\.js.*$/,'');
document.body.insertAdjacentHTML('afterbegin',"<canvas id=\"cv\"></canvas>\n<div id=\"top\"><div id=\"pk\"><button id=\"pkb\"><span id=\"pkbr\"></span><b id=\"pkn\"></b><span>▾</span></button><div id=\"pkm\"><div id=\"pkt\"></div><input id=\"pks\" placeholder=\"Cari studio…\" autocomplete=\"off\"><div id=\"pkl\"></div></div></div><div class=\"grp\"><button id=\"mR\" class=\"on\">👁 Real View</button><button id=\"m3\">🗺 Denah 3D</button><button id=\"lt\">💡 Lampu: Nyala</button><span id=\"opt\"><select id=\"ar\" title=\"Rasio film\" aria-label=\"Rasio film\"><option value=\"1.90\">1.90:1</option><option value=\"2.39\">2.39:1 (Scope)</option><option value=\"1.85\">1.85:1 (Flat)</option><option value=\"1.43\">1.43:1 (IMAX penuh)</option></select><button id=\"tglCrowd\" title=\"Kepala penonton\">👥 Kepala: Mati</button><span id=\"vl\" style=\"display:none\"><select id=\"vs\" aria-label=\"Video di layar\"><option value=\"\">🎬 Tanpa video</option></select></span></span></div></div>\n<div id=\"hint\"></div>\n<div id=\"card\">\n <div class=\"ch\"><div><div id=\"sn\">–</div><div id=\"ss\"></div></div><div id=\"vd\"></div></div>\n <div class=\"mt\"><div><b id=\"mD\"></b><small>Jarak (m)</small></div><div><b id=\"mF\"></b><small>Lebar layar</small></div><div><b id=\"mN\"></b><small>Dongak leher</small></div><div><b id=\"mS\"></b><small id=\"mSl\">Skor umum</small></div></div>\n <div id=\"sb\"><i id=\"sbf\"></i></div>\n <div class=\"q\"><span>Lompat ke kursi</span><button data-q=\"best\">★ Terbaik</button><button data-q=\"f\">↑ Depan</button><button data-q=\"m\">◎ Sweet spot</button><button data-q=\"b\">↓ Belakang</button><button data-q=\"c\">◣ Pojok</button></div>\n <div id=\"nt\"></div>\n</div>\n<div id=\"pn\">\n <div class=\"ph\"><b>Denah kursi</b><span id=\"leg\"></span><button id=\"hide\">Sembunyikan ⌄</button></div>\n <div class=\"ctl\">\n  <label>Kriteria Kursi<select id=\"hm\"><option value=\"\">Belum dipilih</option><option value=\"d\">Bebas Distorsi</option><option value=\"l\">Ramah Leher</option><option value=\"m\">Ramah Mata Minus</option></select></label>\n </div>\n <div id=\"cx\"></div>\n <div id=\"scr\"></div><div id=\"map\"></div>\n</div>\n<button id=\"hb\">🪑 Tampilkan denah</button>\n<div id=\"err\">Three.js gagal dimuat. Periksa koneksi internet lalu muat ulang.</div>");
if(!window.THREE){document.getElementById('err').style.display='grid'}else{
const rg=KR.rg,L='ABCDEFGHIJKLMNOPQRSTUVWXYZ',C=KR.studios;
const $=id=>document.getElementById(id),SW=.55,SY=1.2,D=Math.PI/180;
let key,f,ST=[],BT=[],BM,BK,HD,showCrowd=false,scM=null,BEAM=null,lightsOn=false,videoOn=false,demoOn=false,tabOpened=false,cc=0,sk=0,mode='R',yaw=0,pit=0,th=.5,ph=1,rad=30,tgt=new THREE.Vector3(),cache=[];
const cv=$('cv'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true}),S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.1,300),G=new THREE.Group();
S.background=new THREE.Color(0x05080c);S.add(G);const amb=new THREE.AmbientLight(0xffffff,2.6);S.add(amb);
const pl=new THREE.PointLight(0xffc890,1.5,90);S.add(pl);
const sLt=[1,.6,.6,.3].map(()=>{const l=new THREE.PointLight(0xffffff,0,40,1.5);S.add(l);return l}),sCol=new THREE.Color(.5,.5,.5),sColT=new THREE.Color(.5,.5,.5),sCan=document.createElement('canvas'),sCtx=(sCan.width=16,sCan.height=10,sCan.getContext('2d',{willReadFrequently:true}));
let sLum=0,sLumT=0,adapt=.35,sFr=0,HALO=null,DUST=null,DUSTB=null;
const VGN=document.createElement('div');VGN.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 50%,rgba(0,0,0,.65) 100%);transition:opacity .8s;opacity:0';cv.insertAdjacentElement('afterend',VGN);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.35,.04,8,24),new THREE.MeshBasicMaterial({color:0xf5b82e}));ring.rotation.x=Math.PI/2;S.add(ring);
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o||{}));
function screenTex(){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
 let g=x.createRadialGradient(256,130,10,256,130,260);g.addColorStop(0,'#ffd9a0');g.addColorStop(.35,'#a0683a');g.addColorStop(1,'#14100e');x.fillStyle=g;x.fillRect(0,0,512,256);
 x.fillStyle='rgba(0,0,0,.65)';[[120,256,30],[200,256,40],[330,256,36],[410,256,28]].forEach(a=>{x.beginPath();x.ellipse(a[0],a[1],a[2],a[2]*2.2,0,0,7);x.fill()});
 x.fillStyle='rgba(255,255,255,.85)';x.font='700 26px system-ui';x.textAlign='center';x.fillText('KAPANRILIS',256,60);return new THREE.CanvasTexture(c)}
const sTex=screenTex();
let curTx=null;
function updateScreenTex(){const c=sTex.image,h=512,w=Math.round(h*f.w/f.h);c.width=w;c.height=h;const x=c.getContext('2d'),ar=parseFloat($('ar').value),base=w/h;
 x.fillStyle='#050608';x.fillRect(0,0,w,h);
 let vw=w,vh=h,vx=0,vy=0;if(ar>base){vh=w/ar;vy=(h-vh)/2}else{vw=h*ar;vx=(w-vw)/2}
 x.save();x.beginPath();x.rect(vx,vy,vw,vh);x.clip();
 const g=x.createRadialGradient(w/2,vy+vh*.48,20,w/2,vy+vh*.48,vw*.55);g.addColorStop(0,'#ffe3b3');g.addColorStop(.38,'#9e6638');g.addColorStop(1,'#161210');x.fillStyle=g;x.fillRect(vx,vy,vw,vh);
 x.fillStyle='rgba(0,0,0,.62)';[[.24,.055],[.39,.075],[.64,.068],[.79,.05]].forEach(([px,pr])=>{x.beginPath();x.ellipse(vx+vw*px,vy+vh,vw*pr,vh*.42,0,0,7);x.fill()});
 x.textAlign='center';x.fillStyle='rgba(255,255,255,.9)';x.font='700 34px system-ui';x.fillText(f.n.toUpperCase(),w/2,vy+vh*.22);
 x.fillStyle='rgba(255,255,255,.6)';x.font='600 18px system-ui';x.fillText('RASIO '+ar.toFixed(2)+':1',w/2,vy+vh*.3);
 x.fillStyle='rgba(0,0,0,.55)';x.fillRect(w/2-260,vy+vh*.88-22,520,52);x.fillStyle='#fff7d6';x.font='600 20px system-ui';x.fillText('Contoh posisi teks subtitle film',w/2,vy+vh*.88);x.fillText('untuk menguji jarak & sudut baca.',w/2,vy+vh*.88+23);
 x.restore();sTex.needsUpdate=true;if(curTx)curTx.needsUpdate=true}
function envir(W,Dp,H,cy,lc){
 const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.translate(32,64);x.scale(1,2);const gr=x.createRadialGradient(0,0,0,0,0,32);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(-32,-32,64,64);
 const bar=new THREE.MeshBasicMaterial({color:lc}),glow=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:lc,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}),
  dk=M(0x0d0d0f),cn=M(0x2b2b30),bx=new THREE.BoxGeometry(.4,.55,.35),ci=new THREE.CircleGeometry(.13,16),ty=H*.42,hs=Math.min(H*.65,12),add=o=>{G.add(o);cache.push(o);return o};
 const spk=(x,y,z,ry,rx,sc)=>{const g=new THREE.Group(),b=new THREE.Mesh(bx,dk),ce=new THREE.Mesh(ci,cn);ce.position.z=.18;g.add(b,ce);g.position.set(x,y,z);g.rotation.set(rx||0,ry||0,0,'YXZ');g.scale.setScalar(sc||1);G.add(g)};
 const st=(Dp-6)/5;
 for(let i=0;i<6;i++)[-1,1].forEach(s=>{const z=3+i*st;
  add(new THREE.Mesh(new THREE.BoxGeometry(.1,hs*.8,.22),bar)).position.set(s*(W/2-.06),ty,z);
  const g=add(new THREE.Mesh(new THREE.PlaneGeometry(3.4,hs),glow));g.position.set(s*(W/2-.03),ty,z);g.rotation.y=-s*Math.PI/2;
  if(i<5)spk(s*(W/2-.2),H*.62,z+st/2,-s*Math.PI/2)});
 for(let i=0;i<4;i++)[-1,1].forEach(s=>spk(s*W*.22,H-.28,Dp*(.2+i*.2),0,Math.PI/2));
 [-1,1].forEach(s=>{spk(s*W*.3,H*.7,Dp-.2,Math.PI);spk(s*(f.w/2+1.3),cy,.3,0,0,2.2)});
 const Hp=H-1.4,pz=Dp-.9;
 add(new THREE.Mesh(new THREE.BoxGeometry(1.1,.6,1.3),cn)).position.set(0,Hp,pz);
 add(new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,.5,12).rotateX(Math.PI/2),M(0x050505))).position.set(0,Hp,pz-.85);
 const wn=add(new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.2),M(0x030304)));wn.position.set(0,Hp,Dp-.03);wn.rotation.y=Math.PI;
 const sw=f.w/2,y0=SY,y1=SY+f.h,a=new THREE.Vector3(0,Hp,pz-1.1),p=[new THREE.Vector3(-sw,y0,0),new THREE.Vector3(sw,y0,0),new THREE.Vector3(sw,y1,0),new THREE.Vector3(-sw,y1,0)];
 const pts=[];for(let i=0;i<4;i++)pts.push(a,p[i],p[(i+1)%4]);
 BEAM=add(new THREE.Mesh(new THREE.BufferGeometry().setFromPoints(pts),new THREE.MeshBasicMaterial({color:0xcfe6ff,transparent:true,opacity:.05,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending})))}
function seatBack(){const g=new THREE.BoxGeometry(.46,.64,.16,24,18,2),p=g.attributes.position,bump=(v,w)=>Math.exp(-v*v/(w*w));
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const u=(y+.32)/.64,a=Math.abs(x)/.23,fr=z<-.07,rr=z>.07;
  if(fr){z-=.028*bump(u-.27,.15)*(1-a*a);if(u<.72)z+=.024*bump(Math.abs(x)-.077,.016);z+=.028*bump(u-.73,.035)*(1-a*a*a);if(u>.76)z-=.02*(1-a*a)*bump(u-.87,.1)}
  if(rr&&a<.8&&u>.06&&u<.9)z-=.012;
  y-=.07*Math.pow(a,3)*u+.03*(1-a)*u*u;x*=1-.08*u*u;z+=.08*u;z-=.065*Math.pow(a,4)*(.4+.6*u);if(u>.72&&rr)z+=.035*Math.sin((u-.72)/.28*Math.PI*.5)*(1-.5*a*a);p.setXYZ(i,x,y,z)}
 g.computeVertexNormals();return g}
function rbox(w,h,d,r){const g=new THREE.BoxGeometry(w,h,d,6,6,10),p=g.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r,cl=(q,m)=>Math.max(-m,Math.min(m,q));
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(cl(v.x,hw),cl(v.y,hh),cl(v.z,hd));v.sub(c).normalize().multiplyScalar(r).add(c);p.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();return g}
function merge(list){const P=[],N=[];list.forEach(([g,x,y,z,rx])=>{const h=g.toNonIndexed();if(rx)h.rotateX(rx);h.translate(x,y,z);P.push(...h.attributes.position.array);N.push(...h.attributes.normal.array);g.dispose();h.dispose()});
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return o}
// Sofa recliner Premiere: berpasangan (1-2, 3-4, ...) dengan konsol meja di tengah
function recliner(bm,bk,arm,hide,sh,n){const A=.3,back=(w,h,d,r,u,dz)=>[rbox(w,h,d,r),0,.42+u*Math.cos(A)-dz*Math.sin(A),.24+u*Math.sin(A)+dz*Math.cos(A),A];
 bm.geometry.dispose();bk.geometry.dispose();arm.geometry.dispose();
 bm.geometry=merge([[rbox(.56,.28,.62,.04),0,.14,.03],[rbox(.54,.19,.56,.085),0,.37,-.02],[rbox(.5,.3,.13,.06),0,.22,-.35,.18]]);
 bk.geometry=merge([back(.55,.22,.21,.095,.06,-.02),back(.57,.25,.18,.085,.27,.01),back(.52,.23,.23,.11,.49,-.01)]);
 arm.geometry=merge([[rbox(.19,.3,.6,.04),0,.15,.03],[rbox(.21,.25,.68,.1),0,.43,-.02]]);
 const cloth=merge([[rbox(.31,.16,.03,.012),0,0,-.118],[rbox(.31,.03,.22,.012),0,.108,-.008]]),
  ring=()=>new THREE.TorusGeometry(.048,.011,8,18).rotateX(Math.PI/2),
  mk=(g,c,o,count)=>{const q=new THREE.InstancedMesh(g,M(c,o),count);q.frustumCulled=false;G.add(q);cache.push(q);return q},
  odd=ST.map((s,i)=>i).filter(i=>ST[i].n%2),
  cl=mk(cloth,0xd9b35e,{roughness:.95},n),rg1=mk(ring(),0xc9a24a,{metalness:.7,roughness:.3},n),
  con=mk(merge([[rbox(.36,.5,.6,.035),0,.25,.03],[rbox(.34,.09,.32,.04),0,.53,.14]]),0x4a2414,{roughness:.35},odd.length),
  wood=mk(rbox(.26,.012,.23,.005),0x9a6b35,{roughness:.25},odd.length),
  rg2=mk(merge([[ring(),-.08,0,0],[ring(),.08,0,0]]),0x111111,{roughness:.3},odd.length),
  z0=new THREE.Matrix4().makeScale(0,0,0),m=new THREE.Matrix4(),one=new THREE.Vector3(1,1,1),up=new THREE.Vector3(0,1,0);
 const put=(o,j,s,ox,oy,oz,rx)=>{const cs=Math.cos(s.ya),sn=Math.sin(s.ya),q=new THREE.Quaternion().setFromAxisAngle(up,s.ya);if(rx)q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),rx));
  m.compose(new THREE.Vector3(s.x+ox*cs+oz*sn,s.top+oy,s.z-ox*sn+oz*cs),q,one);o.setMatrixAt(j,m)};
 ST.forEach((s,i)=>{const side=s.n%2?.38:-.38;put(bm,i,s,0,0,0);put(bk,i,s,0,0,0);put(arm,i,s,side,0,0);put(cl,i,s,0,.42+.5*Math.cos(A),.24+.5*Math.sin(A),A);put(rg1,i,s,side,.562,-.22);
  hide.forEach(o=>{for(let k=i;k<o.count;k+=n)o.setMatrixAt(k,z0)})});
 odd.forEach((i,j)=>{const s=ST[i];put(con,j,s,-.49,0,0);put(wood,j,s,-.49,.581,.14);put(rg2,j,s,-.49,.506,-.17)});
 [bm,bk,arm,sh,...hide].forEach(o=>o.instanceMatrix.needsUpdate=true)}

function sidePanel(){const h=new THREE.Shape();h.moveTo(-.2,0);h.lineTo(.22,0);h.lineTo(.27,.475);h.lineTo(-.25,.475);h.quadraticCurveTo(-.27,.3,-.2,0);
 return new THREE.ExtrudeGeometry(h,{depth:.045,bevelEnabled:false}).rotateY(-Math.PI/2).translate(.022,0,0)}

function setScreenLights(W,Dp,H,cy){sLt[0].position.set(0,cy,2.2);sLt[0].distance=Dp*1.3;
 sLt[1].position.set(-W*.32,cy,Dp*.28);sLt[2].position.set(W*.32,cy,Dp*.28);sLt[1].distance=sLt[2].distance=Dp*.85;
 sLt[3].position.set(0,H*.6,Dp*.82);sLt[3].distance=Dp*.9}
function carpetTex(W){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#d2d2d2';x.fillRect(0,0,64,64);
 x.strokeStyle='#a9a9a9';x.lineWidth=2;x.beginPath();x.moveTo(0,32);x.lineTo(32,0);x.lineTo(64,32);x.lineTo(32,64);x.closePath();x.stroke();
 for(let i=0;i<260;i++){const v=150+Math.random()*100|0;x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(Math.random()*64,Math.random()*64,1.5,1.5)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(W/.8,1.3);t.anisotropy=4;return t}
function panelTex(){const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,64,0);
 g.addColorStop(0,'#8a8a8a');g.addColorStop(.5,'#f2f2f2');g.addColorStop(1,'#8a8a8a');x.fillStyle=g;x.fillRect(0,0,64,8);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(18,1);t.anisotropy=4;return t}
function extras(W,Dp,H,cy){HALO=null;DUST=null;
 if(!f.cr){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,6,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  HALO=new THREE.Mesh(new THREE.PlaneGeometry(f.w*1.5,f.h*1.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  HALO.position.set(0,cy,.06);G.add(HALO);cache.push(HALO)}
 const ec=document.createElement('canvas');ec.width=128;ec.height=48;const e2=ec.getContext('2d');e2.fillStyle='#04301a';e2.fillRect(0,0,128,48);e2.strokeStyle='#3dff8a';e2.lineWidth=3;e2.strokeRect(3,3,122,42);
 e2.fillStyle='#4dff94';e2.font='700 28px system-ui';e2.textAlign='center';e2.fillText('EXIT',64,35);
 const em=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(ec)}),eg=new THREE.PlaneGeometry(.9,.34);
 [-1,1].forEach(s=>[2.2,Dp-1.5].forEach(z=>{const q=new THREE.Mesh(eg,em);q.position.set(s*(W/2-.04),H*.62,z);q.rotation.y=-s*Math.PI/2;G.add(q)}));
 const N=220,Hp=H-1.4,az=Dp-.9-1.1,sw=f.w/2,y0=SY,y1=SY+f.h;DUSTB=[];
 for(let i=0;i<N;i++){const t=.08+Math.random()*.9,u=(Math.random()*2-1)*sw,v=y0+Math.random()*(y1-y0);DUSTB.push([u*t,Hp+(v-Hp)*t,az*(1-t)])}
 DUST=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3)),new THREE.PointsMaterial({color:0xdfeaff,size:1.3,sizeAttenuation:false,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 DUST.frustumCulled=false;G.add(DUST);cache.push(DUST)}
function sampleScreen(){if(sFr++%6)return;try{sCtx.imageSmoothingQuality='high';sCtx.drawImage(sTex.image,0,0,16,10);const d=sCtx.getImageData(0,0,16,10).data;let r=0,g=0,b=0;
 for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4*255;r/=n;g/=n;b/=n;
 sLumT=Math.min(1,Math.pow((.2126*r+.7152*g+.0722*b)*2.4,.8));const m=Math.max(r,g,b,.04);sColT.setRGB(r/m,g/m,b/m)}catch(e){}}
let lastTm=0;
function lightsUpdate(tm){const dt=Math.min(.1,Math.max(0,tm-lastTm));lastTm=tm;const ks=1-Math.exp(-dt/.18);sCol.lerp(sColT,ks);sLum+=(sLumT-sLum)*ks;adapt+=(1-adapt)*(1-Math.exp(-dt/(lightsOn?.4:1.6)));
 amb.intensity=(lightsOn?(f&&f.rcl?1:2.6):.3)*adapt;pl.color.copy(sCol).lerp(new THREE.Color(1,.78,.56),.5);
 const li=(lightsOn?.3:3.2)*(.1+sLum*1.4)*adapt;sLt.forEach((l,i)=>{l.color.copy(sCol);l.intensity=li*[1,.6,.6,.15][i]});
 if(HALO){HALO.material.opacity=lightsOn?0:.5*sLum;HALO.material.color.copy(sCol)}
 if(BEAM){BEAM.material.opacity=.03+.06*sLum;BEAM.material.color.copy(sCol).lerp(new THREE.Color(.8,.9,1),.6)}
 if(DUST){DUST.visible=!lightsOn;if(!lightsOn){DUST.material.opacity=.2+.35*sLum;DUST.material.color.copy(sCol).lerp(new THREE.Color(1,1,1),.55);
  const a=DUST.geometry.attributes.position.array;for(let i=0;i<DUSTB.length;i++){const b=DUSTB[i];a[3*i]=b[0]+Math.sin(tm*.25+i*1.7)*.08;a[3*i+1]=b[1]+Math.sin(tm*.18+i*2.3)*.06;a[3*i+2]=b[2]+Math.sin(tm*.21+i*.9)*.08}
  DUST.geometry.attributes.position.needsUpdate=true}}
 VGN.style.opacity=mode==='R'?(lightsOn?.3:.9):0}

function fabricTex(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#d6d6d6';x.fillRect(0,0,N,N);
 for(let y=0;y<N;y+=4)for(let i=0;i<N;i+=4){const v=198+((i+y)/4%2?26:0)+Math.random()*22|0;x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(i,y,(i+y)/4%2?4:3,(i+y)/4%2?3:4)}
 for(let i=0;i<2600;i++){const v=165+Math.random()*90|0;x.fillStyle='rgba('+v+','+v+','+v+',.6)';x.fillRect(Math.random()*N,Math.random()*N,2,2)}
 x.lineWidth=7;x.strokeStyle='#8a8a8a';x.strokeRect(5,5,N-10,N-10);x.lineWidth=2;x.strokeStyle='#f4f4f4';x.strokeRect(5,5,N-10,N-10);
 x.setLineDash([6,5]);x.strokeStyle='#777';x.strokeRect(14,14,N-28,N-28);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(.6,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
function cushion(){const g=new THREE.BoxGeometry(.46,.2,.46,16,2,8).rotateX(.18),p=g.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.abs(x)/.23,fz=Math.max(0,-z/.23);
  if(y>0){y+=.03*Math.exp(-Math.pow((a-.85)/.17,2));y+=.025*(1-a*a)*(1-Math.min(1,Math.abs(z)/.23)**2);y-=.05*fz*fz}p.setXYZ(i,x,y,z)}
 g.computeVertexNormals();return g}
function build(k){
 key=k;f=C[k];const t=f.th||{};
 if(!f.rows){f.rows=Array.from({length:f.r},(_,i)=>[L[f.r-1-i],rg(1,f.c)]);f.ns=f.c}
 f.slot=f.slot||(n=>n-1);f.pit=f.pit||1.05;f.rk=f.rk||(()=>.28);
 cache.forEach(o=>o.geometry&&o.geometry.dispose());cache=[];while(G.children.length)G.remove(G.children[0]);
 ST=[];let z=f.d,y=.2;
 f.rows.forEach((r,i)=>{if(i){z+=f.pit+(r[2]||0);y+=f.rk(i)+(r[3]||0)}r.z=z;r.y=y;r.k0=ST.length;
  {const sf=r[4]||f.slot,X=n=>-(sf(n)-(f.ns-1)/2)*(f.sw||SW),g=f.wg&&f.wg.rows.includes(i)?f.wg:null,
   pR=g?Math.max(...r[1].filter(n=>n<=g.c0)):0,pL=g?Math.min(...r[1].filter(n=>n>=g.c1)):0,
   oR=g&&r[1].includes(g.c0)&&r[1].includes(g.c0+1)?.55:0,oL=g&&r[1].includes(g.c1)&&r[1].includes(g.c1-1)?-.55:0;
  r[1].forEach(n=>{let x=X(n),zz=z-(f.rc?x*x/(2*f.rc):0),ya=f.rc?Math.atan(x/f.rc):0;
   if(g&&(n<=g.c0||n>=g.c1)){const w=n<=g.c0,px=X(w?pR:pL);ya=(w?1:-1)*g.a*D;x=px+(x-px)*Math.cos(ya)+(w?oR:oL);zz-=(X(n)-px)*Math.sin(ya)}
   ST.push({l:r[0],n,t:typeof r[5]==='function'?r[5](n):r[5],x,s:sf(n),z:zz,ya,top:y,eye:y+(f.rcl?1.1:1),ex:x+(f.rcl?.1:.28)*Math.sin(ya),ez:zz+(f.rcl?.1:.28)*Math.cos(ya)})})}});
 const W=Math.max(f.ns*(f.sw||SW)+5,f.w+3),Dp=z+3,H=SY+f.h+y+3,cy=SY+f.h/2;
 const hall=new THREE.Mesh(new THREE.BoxGeometry(W,H,Dp+1),M(t.wc||0x0a1316,{side:THREE.BackSide,map:panelTex()}));hall.position.set(0,H/2,Dp/2-.5);G.add(hall);cache.push(hall);
 curTx=null;updateScreenTex();let sc;if(f.cr){const Rr=f.cr,tl=f.w/Rr,tx=sTex.clone();curTx=tx;tx.needsUpdate=true;tx.wrapS=THREE.RepeatWrapping;tx.repeat.x=-1;tx.offset.x=1;
 sc=new THREE.Mesh(new THREE.CylinderGeometry(Rr,Rr,f.h,64,1,true,Math.PI-tl/2,tl),new THREE.MeshBasicMaterial({map:tx,side:THREE.BackSide}));sc.position.set(0,cy,Rr);
 const fc=new THREE.Mesh(new THREE.CylinderGeometry(Rr+.08,Rr+.08,f.h+.5,64,1,true,Math.PI-(tl+.5/Rr)/2,tl+.5/Rr),new THREE.MeshBasicMaterial({color:0,side:THREE.BackSide}));fc.position.set(0,cy,Rr);G.add(fc);cache.push(fc)}
 else{sc=new THREE.Mesh(new THREE.PlaneGeometry(f.w,f.h),new THREE.MeshBasicMaterial({map:sTex}));sc.position.set(0,cy,.02)}
 G.add(sc);cache.push(sc);scM=sc.material;
 if(!f.cr){const fr=new THREE.Mesh(new THREE.BoxGeometry(f.w+.4,f.h+.4,.1),M(0x000000));fr.position.set(0,cy,-.04);G.add(fr)}
 const lc=t.lc||0x2fe0c0,tm=new THREE.MeshBasicMaterial({color:lc});
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(f.w*.5,.5),new THREE.MeshBasicMaterial({color:lc,transparent:true,opacity:.5}));sg.position.set(0,SY+f.h+.6,.05);G.add(sg);
 if(f.sx)[-1,1].forEach(s=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(9,f.h),new THREE.MeshBasicMaterial({map:sTex,color:0x9a9a9a}));q.position.set(s*(W/2-.05),cy,4.5);q.rotation.y=-s*Math.PI/2;G.add(q);cache.push(q)});
 envir(W,Dp,H,cy,lc);extras(W,Dp,H,cy);
 const FM=M(t.fc||0x0c1a1e,{map:carpetTex(W)});f.rows.forEach(r=>{const dz=r[2]||0;
  if(f.rc){const sg2=Math.ceil((W-.2)/.5),sw=(W-.2)/sg2,im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(t.fc||0x0c1a1e),sg2),mq=new THREE.Matrix4();
   for(let q=0;q<sg2;q++){const x=-(W-.2)/2+sw*(q+.5);mq.compose(new THREE.Vector3(x,r.y/2,r.z-dz/2-x*x/(2*f.rc)),new THREE.Quaternion(),new THREE.Vector3(sw+.01,r.y,f.pit+dz));im.setMatrixAt(q,mq)}
   G.add(im);cache.push(im)}
  else{const p=new THREE.Mesh(new THREE.BoxGeometry(W-.2,r.y,f.pit+dz),FM);p.position.set(0,r.y/2,r.z-dz/2);G.add(p);cache.push(p)}
  [-1,1].forEach(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.04,.5),tm);l.position.set(s*(W/2-.6),r.y+.03,r.z-(f.rc?Math.pow(W/2-.6,2)/(2*f.rc):0));G.add(l)});
  });
 const n=ST.length,R=!!f.rcl,FT=R?null:fabricTex(),FB=M(0xffffff,R?{roughness:.48,metalness:.05}:{map:FT,bumpMap:FT,bumpScale:.003,roughness:.9}),bm=new THREE.InstancedMesh(cushion(),FB,n),bk=new THREE.InstancedMesh(seatBack(),FB,n),am=new THREE.InstancedMesh(rbox(.08,.058,.5,.026),M(0x1c1c1c,{roughness:.45}),2*n),pn=new THREE.InstancedMesh(sidePanel(),M(0x17181b,{roughness:.55}),2*n),
  ba=new THREE.InstancedMesh(new THREE.BoxGeometry(.4,.24,.32),M(0x141414),n),cu=new THREE.InstancedMesh(new THREE.CylinderGeometry(.034,.034,.012,12),M(0x040404),n),
  sh=new THREE.InstancedMesh(new THREE.PlaneGeometry(.8,.9).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,opacity:.8}),n),m=new THREE.Matrix4(),lg=new THREE.InstancedMesh(new THREE.BufferGeometry(),FB,R?n:0);lg.frustumCulled=false;G.add(lg);cache.push(lg);LG=R?lg:null;
 ST.forEach((s,i)=>{const ya=s.ya,cs=Math.cos(ya),sn=Math.sin(ya),qt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ya),u1=new THREE.Vector3(1,1,1),put=(o,ox,oy,oz,q)=>{m.compose(new THREE.Vector3(s.x+ox*cs+oz*sn,s.top+oy,s.z-ox*sn+oz*cs),q||qt,u1);o.setMatrixAt(i,m)};put(bm,0,.3,0);const rc2=(f.rec==null?(R?38:30):f.rec)*D,qb=qt.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),rc2));put(bk,0,.32+.32*Math.cos(rc2),.2+.32*Math.sin(rc2),qb);put(am,.26,.5,0);put(pn,.26,0,.02);const lx=s.x-.52*cs,lz=s.z+.52*sn;if(ST.some(o=>Math.hypot(o.x-lx,o.z-lz)<.3)){const z0=new THREE.Matrix4().makeScale(0,0,0);am.setMatrixAt(n+i,z0);pn.setMatrixAt(n+i,z0)}else{m.compose(new THREE.Vector3(s.x-.26*cs,s.top+.5,s.z+.26*sn),qt,u1);am.setMatrixAt(n+i,m);m.compose(new THREE.Vector3(s.x-.26*cs+.02*sn,s.top,s.z+.26*sn+.02*cs),qt,u1);pn.setMatrixAt(n+i,m)}put(ba,0,.12,.02);put(cu,R?.39:.26,.529,.16);put(sh,0,.004,.12);});
 if(R)recliner(bm,bk,lg,[am,pn,ba,cu],sh,n);
 const hd=new THREE.InstancedMesh(new THREE.SphereGeometry(.125,12,10).scale(.9,1.15,1),M(0x12151a,{roughness:.85}),n);HD=hd;hd.visible=showCrowd;[bm,bk,am,pn,hd,ba,cu,sh].forEach(o=>o.frustumCulled=false);G.add(bm,bk,am,pn,hd,ba,cu,sh);cache.push(bm,bk,am,pn,hd,ba,cu,sh);BM=bm;BK=bk;crowd();pl.position.set(0,cy,6);setScreenLights(W,Dp,H,cy);
 tgt.set(0,H*.3,Dp*.5);rad=Dp*1.05;buildMap();buildLegend();cxUpd();applyLights();sel(bestSeat(),true)}
function score(i,t){const s=ST[i],cy=SY+f.h/2,d=Math.hypot(s.x,s.z),fov=2*Math.atan((f.w/2)/d)/D,neck=Math.abs(Math.atan((cy-s.eye)/s.z)/D),off=Math.abs(s.x)/(f.w/2),az=Math.atan(Math.abs(s.x)/s.z)/D;
 const cl=v=>Math.max(0,Math.min(1,v)),sf=cl(1-Math.abs(fov-52)/40),sn=cl(1-neck/25),so=cl(1-off*1.2);
 if(t==='d')return cl(1-az/28)*.5+cl(1-neck/32)*.25+cl(d/(f.w*.9))*.25;
 if(t==='l')return sn*.7+so*.3;
 if(t==='m')return cl(1-Math.abs(fov-68)/28)*.55+so*.25+sn*.2;
 return sf*.45+sn*.3+so*.25}
function bestSeat(){const t=$('hm').value||'n';let b=0,s=-1;ST.forEach((_,i)=>{const v=score(i,t);if(v>s){s=v;b=i}});return b}
function rowPick(ri,side){const r=f.rows[ri];let b=r.k0;for(let j=0;j<r[1].length;j++){const k=r.k0+j,x=ST[k].x,y=ST[b].x;if(side>0?x>y:side<0?x<y:Math.abs(x)<Math.abs(y))b=k}return b}
function paint(){const h=$('hm').value,ui=(f.th||{}).ui||'',a=new THREE.Color((f.th||{}).sc||0x14b497),b=new THREE.Color(0xf5b82e);
 ST.forEach((s,i)=>{const sd=f.sd&&f.sd(s.s);let c=sd?new THREE.Color(0x23252b):a,css=sd?'#3a3d44':ui;if(s.t==='sb'){c=new THREE.Color(0xe0508f);css='#c2478b'}if(s.t==='mg'){c=new THREE.Color(0x2fbf71);css='#2f9e5b'}if(h){const hc=new THREE.Color().setHSL(score(i,h)*.36,.85,.42);css='#'+hc.getHexString();if(mode==='3')c=hc}
  if(i===sk){c=b;css=''}const cv2=h||i===sk?c:c.clone().multiplyScalar(.9+((i*2654435761>>>0)>>>9)%100/500);BM.setColorAt(i,cv2);BK.setColorAt(i,cv2);LG&&LG.setColorAt(i,cv2);if(BT[i])BT[i].style.background=css});
 LG&&LG.instanceColor&&(LG.instanceColor.needsUpdate=true);BM.instanceColor.needsUpdate=BK.instanceColor.needsUpdate=true}
function applyLights(){amb.intensity=lightsOn?(f&&f.rcl?1:2.6):.3;amb.color.setHex(lightsOn?0xffffff:0x6b8a90);if(scM)scM.color.setScalar(lightsOn?(videoOn?.65:.3):1);if(BEAM)BEAM.visible=!lightsOn;$('lt').textContent='💡 Lampu: '+(lightsOn?'Nyala':'Mati');$('lt').classList.toggle('lon',lightsOn)}
$('lt').onclick=()=>{lightsOn=!lightsOn;adapt=lightsOn?1.8:.2;applyLights()};
const vid=document.createElement('video');vid.loop=true;vid.playsInline=true;vid.preload='auto';let vt=0;
function setVideo(src){videoOn=!!src;demoOn=src==='demo';vid.pause();$('ar').disabled=!!src;
 if(src&&!demoOn){vid.src=KR.base+src;vid.muted=false;vid.play().catch(()=>{vid.muted=true;vid.play().catch(()=>{})})}else{vid.removeAttribute('src');vid.load();updateScreenTex()}applyLights()}

const DEMO=[['#1b2a4a','#d8743a','#f2b05a',[255,200,120],'KAPANRILIS'],['#02040c','#0b1a3a','#1a3a7a',[150,190,255],'SIMULASI KURSI 3D'],['#1a0204','#7a0f12','#e0451f',[255,120,60],''],['#020a06','#0a3a22','#2f8f55',[200,255,200],''],['#9fb8d8','#d8e4f2','#ffffff',[255,255,255],'PILIH KURSI TERBAIKMU']];
function demoFrame(){if(vt++&1)return;const c=sTex.image,x=c.getContext('2d'),w=c.width,h=c.height,va=2.39;let dw=w,dh=w/va;if(dh>h){dh=h;dw=h*va}
 const ox=(w-dw)/2,oy=(h-dh)/2,t=performance.now()/1000,T=5,sc=DEMO[Math.floor(t/T)%DEMO.length],k=(t%T)/T;
 x.fillStyle='#000';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(ox,oy,dw,dh);x.clip();
 let g=x.createLinearGradient(0,oy,0,oy+dh);g.addColorStop(0,sc[0]);g.addColorStop(.7,sc[1]);g.addColorStop(1,sc[2]);x.fillStyle=g;x.fillRect(ox,oy,dw,dh);
 const cx=ox+dw*(.2+.6*k),cy2=oy+dh*(.55-.25*Math.sin(k*Math.PI)),r=dh*.14,q=sc[3].join(','),rg2=x.createRadialGradient(cx,cy2,0,cx,cy2,r*3.2);
 rg2.addColorStop(0,'rgba('+q+',1)');rg2.addColorStop(.3,'rgba('+q+',.45)');rg2.addColorStop(1,'rgba('+q+',0)');x.fillStyle=rg2;x.fillRect(ox,oy,dw,dh);
 for(let L2=0;L2<2;L2++){x.fillStyle='rgba(0,0,0,'+(.55+.3*L2)+')';x.beginPath();x.moveTo(ox,oy+dh);for(let i=0;i<=40;i++){const px=ox+dw*i/40;x.lineTo(px,oy+dh*(.74+.12*L2-.1*Math.sin(i*.45+L2*2+k*(1+L2))-.05*Math.sin(i*1.3+L2)))}x.lineTo(ox+dw,oy+dh);x.fill()}
 if(sc[4]){x.globalAlpha=Math.sin(k*Math.PI);x.fillStyle=sc[3][0]>240?'#14202e':'#fff';x.font='700 '+Math.round(dh*.09)+'px system-ui';x.textAlign='center';if('letterSpacing'in x)x.letterSpacing=Math.round(dh*.02)+'px';x.fillText(sc[4],w/2,oy+dh*.3);x.globalAlpha=1}
 if(k<.08){x.fillStyle='rgba(255,255,255,'+(1-k/.08)*.9+')';x.fillRect(ox,oy,dw,dh)}
 x.restore();sTex.needsUpdate=true;if(curTx)curTx.needsUpdate=true}
function vidFrame(){if(demoOn)return demoFrame();if(vid.readyState<2||(vt++&1))return;const c=sTex.image,x=c.getContext('2d'),w=c.width,h=c.height,va=vid.videoWidth/vid.videoHeight||1;let dw=w,dh=w/va;if(dh>h){dh=h;dw=h*va}
 x.fillStyle='#000';x.fillRect(0,0,w,h);x.drawImage(vid,(w-dw)/2,(h-dh)/2,dw,dh);sTex.needsUpdate=true;if(curTx)curTx.needsUpdate=true}
{$('vl').style.display='';const od=document.createElement('option');od.value='demo';od.textContent='Demo animasi';$('vs').appendChild(od);(KR.videos||[]).forEach(v=>{const o=document.createElement('option');o.value=v.src;o.textContent=v.t;$('vs').appendChild(o)});
 $('vs').onchange=()=>{const v=$('vs').value;if(v&&!tabOpened){tabOpened=true;window.open('https://kapanrilis.com','_blank','noopener')}setVideo(v)}}
function crowd(){if(!HD)return;const z0=new THREE.Matrix4().makeScale(0,0,0),m=new THREE.Matrix4(),u=new THREE.Vector3(1,1,1),q=new THREE.Quaternion(),ay=new THREE.Vector3(0,1,0),qx=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),.55);
 ST.forEach((s,i)=>{if(i===sk||((i+1)*2654435761>>>0)%100>=80)HD.setMatrixAt(i,z0);else{q.setFromAxisAngle(ay,s.ya).multiply(qx);const hh=((i+1)*2246822519>>>0),r1=(hh>>>7)%100/100,r2=(hh>>>15)%100/100;u.setScalar(.9+.2*r1);m.compose(new THREE.Vector3(s.x+.4*Math.sin(s.ya)+(r1-.5)*.05,s.top+(f.rcl?.93:.77)+(r2-.5)*.04,s.z+.4*Math.cos(s.ya)),q,u);HD.setMatrixAt(i,m)}});HD.instanceMatrix.needsUpdate=true}
const CXT={'':'Pilih kriteria di atas untuk menandai kursi yang cocok di denah.',d:'Sejajar tengah layar dan tidak terlalu dekat, jadi gambar tidak terlihat miring atau melebar.',l:'Sudut dongak kecil dan tidak terlalu ke pinggir, supaya leher tidak pegal.',m:'Lebih dekat ke layar (tapi tidak terlalu dekat) supaya gambar terlihat lebih tajam. Perkiraan umum, bukan saran medis.'};
function cxUpd(){$('cx').textContent=CXT[$('hm').value]}
function buildLegend(){const h=$('hm').value,ui=(f.th||{}).ui||'#0f6f60';let t='<span><i style="background:#f5b82e"></i>Kursi dipilih</span>';
 t+=h?'<span><i style="background:#10b981"></i>Paling cocok</span><span><i style="background:#eab308"></i>Lumayan</span><span><i style="background:#ef4444"></i>Kurang cocok</span>':'<span><i style="background:'+ui+'"></i>Kursi reguler</span>'+(f.sd?'<span><i style="background:#3a3d44"></i>'+(f.sdLabel||'Area khusus')+'</span>':'')+(ST.some(s=>s.t==='sb')?'<span><i style="background:#c2478b"></i>Sweetbox</span>':'')+(ST.some(s=>s.t==='mg')?'<span><i style="background:#2f9e5b"></i>Magnify8</span>':'');
 $('leg').innerHTML=t}
function buildMap(){const mp=$('map');mp.innerHTML='';BT=[];mp.style.setProperty('--bw',f.ns>30?'21px':'26px');$('scr').textContent=`Layar ${f.n} (${f.w} m × ${f.h} m)`;
 for(let i=0;i<f.rows.length;i++){const r=f.rows[i],d=document.createElement('div'),mm={};d.className='rw';d.innerHTML=`<i>${r[0]}</i>`;
  r[1].forEach((n,j)=>mm[(r[4]||f.slot)(n)]=r.k0+j);
  for(let s=f.ns-1;s>=0;s--){if(mm[s]==null){d.appendChild(document.createElement('b'));continue}
   const b=document.createElement('button'),st=ST[mm[s]];b.textContent=st.l+st.n;b.dataset.k=mm[s];BT[mm[s]]=b;d.appendChild(b)}
  d.insertAdjacentHTML('beforeend',`<i>${r[0]}</i>`);mp.appendChild(d)}}
let tr=null,LG=null;
function sel(k,quiet){tr=!quiet&&mode==='R'&&k!==sk?{t0:performance.now(),p:cam.position.clone(),yw:cam.rotation.y,pt:cam.rotation.x}:null;sk=k;const s=ST[k],cy=SY+f.h/2,dist=Math.hypot(s.x,cy-s.eye,s.z),fov=2*Math.atan((f.w/2)/Math.hypot(s.x,s.z))/D,neck=Math.atan((cy-s.eye)/s.z)/D;
 const ang=Math.abs(s.x)>f.w*.3?'Sudut Miring':'Tengah';
 {const ri=f.rows.findIndex((r,i)=>k>=r.k0&&(i===f.rows.length-1||k<f.rows[i+1].k0)),sc2=Math.round(score(k,$('hm').value||'n')*100),vd=sc2>=80?['Sangat cocok','#10b981']:sc2>=65?['Cocok','#84cc16']:sc2>=50?['Cukup','#eab308']:['Kurang cocok','#ef4444'];
 $('sn').textContent=s.l+s.n;$('ss').textContent=ang+' · Baris '+(ri+1)+' dari '+f.rows.length;
 $('mD').textContent=dist.toFixed(1);$('mF').textContent=Math.round(fov)+'°';$('mN').textContent=(neck>=0?'↑':'↓')+Math.abs(Math.round(neck))+'°';$('mS').textContent=sc2;$('mSl').textContent=({d:'Skor distorsi',l:'Skor leher',m:'Skor mata'})[$('hm').value]||'Skor umum';
 $('vd').textContent=vd[0];$('vd').style.color=vd[1];$('sbf').style.width=sc2+'%';$('sbf').style.background=vd[1]}
 BT.forEach(b=>b&&b.classList.remove('s'));BT[k]&&BT[k].classList.add('s');
 ring.position.set(s.x,s.top+1.6,s.z);paint();crowd();
 if(!quiet||mode==='R'){yaw=Math.atan2(s.ex,s.ez);pit=Math.atan((cy-s.eye)/Math.hypot(s.ex,s.ez))}}
function setMode(m){if(m!=='R')tr=null;mode=m;if(ST.length)paint();$('mR').classList.toggle('on',m==='R');$('m3').classList.toggle('on',m==='3');ring.visible=m==='3';
 $('hint').textContent=m==='R'?'Seret layar untuk menoleh':'Seret: putar · Scroll/cubit: zoom · Klik kursi: duduk';$('nt').textContent='ⓘ '+f.note+(f.x?' · '+f.x:'');
 if(m==='R'){const s=ST[sk];yaw=Math.atan2(s.ex,s.ez);pit=Math.atan((SY+f.h/2-s.eye)/Math.hypot(s.ex,s.ez))}}
let curK=null,curBr=null;const KRBASE=KR.base,brOf=k=>KR.brands.find(b=>b.ks.some(x=>x.id===k));
const NL='Lokasi belum dicatat';let opL='';
function curLoc(){const x=KR.list.find(y=>y.id===curK);return x?x.loc||NL:''}
function pkRender(){const q=$('pks').value.trim().toLowerCase();
 $('pkt').innerHTML=KR.brands.map(b=>'<button data-b="'+b.id+'" class="'+(!q&&b.id===curBr?'on':'')+'" style="--c:'+b.c+'">'+b.n+'</button>').join('');
 const items=q?KR.list.filter(x=>(x.n+' '+x.loc+' '+x.au+' '+x.cat).toLowerCase().includes(q)):KR.brands.find(b=>b.id===curBr).ks,g={};
 items.forEach(x=>(g[x.loc||NL]=g[x.loc||NL]||[]).push(x));
 const it=x=>'<button class="pi'+(q?'':' sub')+(x.id===curK?' on':'')+'" data-k="'+x.id+'"><span>'+(x.loc?x.au+(x.cat&&x.cat!==x.au?' · '+x.cat:''):x.n)+'</span><span class="bd'+(x.real?' r':'')+'">'+(x.real?'Denah asli':'Estimasi')+'</span></button>';
 const ls=Object.keys(g).sort((a,b)=>(a===NL)-(b===NL)||a.localeCompare(b,'id'));
 $('pkl').innerHTML=items.length?ls.map(l=>q?'<div class="pg">'+l+'</div>'+g[l].map(it).join(''):'<button class="pl'+(l===opL?' o':'')+'" data-l="'+l+'"><span>'+l+'</span><small>'+g[l].length+' studio '+(l===opL?'▴':'▾')+'</small></button>'+(l===opL?g[l].map(it).join(''):'')).join(''):'<div class="pe">Studio tidak ditemukan</div>'}
function go(k){cc=0;const pb=document.querySelector('[data-q=c]');if(pb)pb.textContent='◣ Pojok';const b=brOf(k);curK=k;curBr=b.id;$('pkbr').textContent=b.n;$('pkbr').style.setProperty('--c',b.c);{const x=KR.list.find(y=>y.id===k);$('pkn').textContent=x.loc?x.loc+' · '+x.au:x.n}$('pk').classList.remove('o');
 build(k);setMode(mode);document.title=C[k].n+' – Simulasi Kursi 3D | KapanRilis';const lp=$('lp');if(lp)lp.style.display='none'}
function nav(k,push){const run=()=>{go(k);if(push)history.pushState({k},'',KR.href(k))};
 if(C[k])return run();const sc=document.createElement('script');sc.src=KRBASE+'data/'+k+'.js';sc.onload=run;sc.onerror=()=>{location.href=KR.href(k)};document.head.appendChild(sc)}
$('pks').style.display=KR.list.length>6?'':'none';
$('pkb').onclick=()=>{const o=$('pk').classList.toggle('o');if(o){$('pks').value='';curBr=brOf(curK).id;opL=curLoc();pkRender()}};
$('pkt').onclick=e=>{const b=e.target.closest('button');if(b){curBr=b.dataset.b;opL=brOf(curK).id===curBr?curLoc():'';$('pks').value='';pkRender()}};
$('pks').oninput=pkRender;
$('pkl').onclick=e=>{e.stopPropagation();const l=e.target.closest('.pl');if(l){opL=opL===l.dataset.l?'':l.dataset.l;pkRender();return}const b=e.target.closest('.pi');if(!b)return;if(b.dataset.k===curK)return $('pk').classList.remove('o');nav(b.dataset.k,!KR.spa)};
document.addEventListener('click',e=>{if(!e.composedPath().includes($('pk')))$('pk').classList.remove('o')});
addEventListener('popstate',e=>{if(e.state&&e.state.k)nav(e.state.k,false)});
$('mR').onclick=()=>setMode('R');$('m3').onclick=()=>setMode('3');
$('map').onclick=e=>{const k=e.target.dataset.k;if(k==null)return;sel(+k);setMode('R')};
function rowCtr(ri,dir){for(let i=ri;i>=0&&i<f.rows.length;i+=dir){const k=rowPick(i);if(Math.abs(ST[k].x)<=1.3)return k}return rowPick(ri)}
const CN=['kiri depan','kanan depan','kiri belakang','kanan belakang'];
document.querySelector('.q').onclick=e=>{const bt=e.target.closest('button'),q=bt&&bt.dataset.q;if(!q)return;const n=f.rows.length;let k;
 if(q==='c'){const i=cc%4;k=rowPick(i<2?0:n-1,i%2?1:-1);cc++;bt.textContent='◣ Pojok: '+CN[i]}
 else k={f:rowCtr(0,1),m:rowPick(Math.round((n-1)/2)),b:rowCtr(n-1,-1),best:bestSeat()}[q];sel(k);setMode('R')};
$('hm').onchange=()=>{buildLegend();cxUpd();sel(sk,true)};$('ar').onchange=updateScreenTex;
$('tglCrowd').onclick=e=>{showCrowd=!showCrowd;e.target.textContent='👥 Kepala: '+(showCrowd?'Aktif':'Mati');e.target.classList.toggle('act',showCrowd);HD.visible=showCrowd};
const tog=()=>$('pn').classList.toggle('h');$('hide').onclick=tog;$('hb').onclick=tog;
addEventListener('keydown',e=>{if(e.key==='h'||e.key==='H')tog();if(e.key==='l'||e.key==='L')$('lt').click()});
let dr=null,mv=0;
cv.onpointerdown=e=>{dr={x:e.clientX,y:e.clientY};mv=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!dr||pt.size>1)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;dr={x:e.clientX,y:e.clientY};mv+=Math.abs(dx)+Math.abs(dy);
 if(mode==='R'){yaw+=dx*.004;pit=Math.max(-1.2,Math.min(1.2,pit+dy*.004))}else{th-=dx*.006;ph=Math.max(.2,Math.min(1.5,ph-dy*.006))}};
cv.onpointerup=e=>{if(dr&&mv<6&&mode==='3'&&pt.size<2)pick(e);dr=null};
cv.onwheel=e=>{if(mode==='3'){rad=Math.max(6,Math.min(80,rad+e.deltaY*.03));e.preventDefault()}};
const pt=new Map();let lp=0;
cv.addEventListener('pointerdown',e=>pt.set(e.pointerId,{x:e.clientX,y:e.clientY}));
cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pt.size===2&&mode==='3'){const [a,b]=[...pt.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(lp)rad=Math.max(6,Math.min(80,rad-(d-lp)*.08));lp=d}});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{pt.delete(e.pointerId);lp=0}));
const rc=new THREE.Raycaster(),v2=new THREE.Vector2();
function pick(e){const r=cv.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));rc.setFromCamera(v2,cam);
 const h=rc.intersectObjects([BM,BK])[0];if(h&&h.instanceId!=null){sel(h.instanceId);setMode('R')}}
function size(){const w=cv.clientWidth,h=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(cv);size();
(function loop(){requestAnimationFrame(loop);if(!ST.length)return;
 if(mode==='R'){const s=ST[sk];cam.position.set(s.ex,s.eye,s.ez);cam.rotation.set(pit,yaw,0,'YXZ');
  if(tr){const q=Math.min(1,(performance.now()-tr.t0)/900),e=q<.5?4*q*q*q:1-Math.pow(2-2*q,3)/2,d=yaw-tr.yw;cam.position.lerpVectors(tr.p,new THREE.Vector3(s.ex,s.eye,s.ez),e);cam.position.y+=Math.sin(Math.PI*e)*.35;
   cam.rotation.set(tr.pt+(pit-tr.pt)*e,tr.yw+Math.atan2(Math.sin(d),Math.cos(d))*e,0,'YXZ');if(q>=1)tr=null}}
 else{cam.position.set(tgt.x+rad*Math.sin(ph)*Math.sin(th),tgt.y+rad*Math.cos(ph),tgt.z+rad*Math.sin(ph)*Math.cos(th));cam.lookAt(tgt)}
 pl.intensity=(lightsOn?0.35:.6+Math.sin(performance.now()*.002)*.15)*adapt;if(videoOn)vidFrame();sampleScreen();lightsUpdate(performance.now()*.001);R.render(S,cam)})();
if(KR.spa)KR.landing(go);else{const k0=document.body.dataset.studio;history.replaceState({k:k0},'');go(k0)}
}

{const g=i=>document.getElementById(i),t=g('top'),f2=()=>{const h=t.offsetHeight;g('card').style.top=h+6+'px';g('hint').style.top=h+2+'px'};if(window.ResizeObserver)new ResizeObserver(f2).observe(t)}
