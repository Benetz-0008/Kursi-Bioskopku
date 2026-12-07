KR.landing=function(pick){
 const $=id=>document.getElementById(id),def=b=>b.ks.find(x=>x.real)||b.ks[0];
 if(!$('lp'))document.body.insertAdjacentHTML('beforeend','<div id="lp"><div class="lw"><h1>Simulasi Kursi Bioskop 3D</h1><p>Pilih bioskop kamu, lalu jelajahi studionya</p><div id="lb"></div><small>Tampilan estimasi, bukan ukuran resmi. Tidak berafiliasi dengan XXI, CGV, atau Cinépolis.</small></div></div>');
 $('lp').style.display='flex';
 $('lb').innerHTML=KR.brands.map(b=>{const o='class="bc" data-b="'+b.id+'" style="--c:'+b.c+'"',i='<b>'+b.n+'</b><span>'+b.ks.length+' studio</span>';return KR.spa?'<button '+o+'>'+i+'</button>':'<a '+o+' href="studio/'+def(b).h+'">'+i+'</a>'}).join('');
 $('lb').onclick=e=>{const el=e.target.closest('.bc');if(el&&KR.spa)pick(def(KR.brands.find(x=>x.id===el.dataset.b)).id)}};
