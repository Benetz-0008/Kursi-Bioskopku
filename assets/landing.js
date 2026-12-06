KR.landing=function(pick){
 const $=id=>document.getElementById(id);
 if(!$('lp'))document.body.insertAdjacentHTML('beforeend','<div id="lp"><div class="lw"><h1>Simulasi Kursi Bioskop 3D</h1><p id="lh"></p><div id="lb"></div><div id="ls"></div><small>Tampilan estimasi, bukan ukuran resmi. Tidak berafiliasi dengan XXI, CGV, atau Cinépolis.</small></div></div>');
 const lp=$('lp'),link=x=>KR.spa?'<button class="sc" data-k="'+x.id+'">':'<a class="sc" href="studio/'+x.h+'">',end=KR.spa?'</button>':'</a>';
 function step1(){lp.style.display='flex';$('ls').innerHTML='';$('lb').style.display='flex';$('lh').textContent='Pilih bioskop kamu';
  $('lb').innerHTML=KR.brands.map(b=>'<button class="bc" data-b="'+b.id+'" style="--c:'+b.c+'"><b>'+b.n+'</b><span>'+b.ks.length+' studio</span></button>').join('')}
 $('lb').onclick=e=>{const el=e.target.closest('.bc');if(!el)return;const b=KR.brands.find(x=>x.id===el.dataset.b);if(b.ks.length===1)return pick(b.ks[0].id);
  $('lb').style.display='none';$('lh').textContent='Pilih studio '+b.n;
  $('ls').innerHTML=b.ks.map(x=>link(x)+'<b>'+x.n+'</b><span>'+(x.real?'Denah kursi asli':'Denah estimasi')+'</span>'+end).join('')+'<button id="bk">← Kembali</button>'};
 $('ls').onclick=e=>{if(e.target.closest('#bk'))return step1();const el=e.target.closest('.sc');if(el&&KR.spa)pick(el.dataset.k)};
 step1()};
