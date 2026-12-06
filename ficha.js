/* Base 24 — Ficha de legislador: al hacer clic en una fila del listado completo se abre una tarjeta con sus datos. */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const css=document.createElement('style');
  css.textContent='#tbody tr{cursor:pointer}#tbody tr:hover td{background:#f1f5f9}.ficha-ov{position:fixed;inset:0;background:rgba(15,23,42,.55);display:none;align-items:center;justify-content:center;z-index:10000;padding:16px}.ficha-ov.v{display:flex}.ficha{background:#fff;border-radius:14px;max-width:440px;width:100%;max-height:90vh;overflow:auto;padding:20px 22px;border-top:6px solid var(--c,#64748b);box-shadow:0 20px 50px rgba(0,0,0,.35);position:relative}.ficha-x{position:absolute;top:8px;right:12px;background:none;border:0;font-size:26px;line-height:1;color:#64748b;cursor:pointer}.ficha-x:hover{color:#dc2626}.ficha-cab{display:flex;gap:14px;align-items:center;padding-right:24px}.ficha-foto{width:84px;height:84px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#e2e8f0}.ficha-n{font-size:19px;font-weight:800;line-height:1.25}.ficha-s{font-size:13px;color:#64748b;font-weight:600;margin-top:2px}.ficha-b{display:inline-flex;align-items:center;gap:6px;margin:14px 0 8px;font-size:14px;font-weight:700}.ficha-b i{width:11px;height:11px;border-radius:50%;display:inline-block}.ficha-l{font-size:14px;color:#334155;line-height:1.5;margin-top:4px}.ficha-p{font-size:12px;color:#64748b;margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0}';
  document.head.appendChild(css);
  const ov=document.createElement('div');ov.className='ficha-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.innerHTML='<div class="ficha"><button class="ficha-x" aria-label="Cerrar">&times;</button><div id="fichaCuerpo"></div></div>';
  document.body.appendChild(ov);
  const card=ov.firstChild;
  function cerrar(){ov.classList.remove('v')}
  ov.addEventListener('click',e=>{if(e.target===ov)cerrar()});
  card.querySelector('.ficha-x').addEventListener('click',cerrar);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});
  window.verFicha=function(i){
    const l=(window.__lis||[])[i];if(!l)return;
    const D=(typeof Dat!=='undefined'&&Dat)||{};
    card.style.setProperty('--c',l.color||'#64748b');
    const foto=l.foto?'<img class="ficha-foto" src="'+esc(l.foto)+'" alt="" onerror="this.remove()">':'';
    const lineas=(l.lineas||[]).map(x=>'<div class="ficha-l">'+esc(x)+'</div>').join('');
    const pie=l.estado?'Verificación: '+esc(l.estado):('foto' in l?'Fuente: ArgentinaDatos (no oficial)':'');
    document.getElementById('fichaCuerpo').innerHTML=
      '<div class="ficha-cab">'+foto+'<div><div class="ficha-n">'+esc(l.display)+'</div>'+(l.cargo?'<div class="ficha-s">'+esc(l.cargo)+'</div>':'')+'<div class="ficha-s">'+esc(D.titulo||'')+'</div></div></div>'
      +'<div class="ficha-b"><i style="background:'+esc(l.color||'#64748b')+'"></i>'+esc(l.bloqueNombre||'')+'</div>'
      +lineas+(pie?'<div class="ficha-p">'+pie+'</div>':'');
    ov.classList.add('v');
  };
  const tb=document.getElementById('tbody');
  if(tb)tb.addEventListener('keydown',e=>{if(e.key==='Enter'){const tr=e.target.closest&&e.target.closest('tr');if(tr)tr.click()}});
})();
