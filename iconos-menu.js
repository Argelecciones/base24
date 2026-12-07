/* Base 24 — Iconos en los botones de vista y estilo unificado de los botones del encabezado. */
(function(){
  const P={
    hemi:'<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',
    mapa:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    lista:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
    datos:'<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>'
  };
  document.querySelectorAll('#vbtns button').forEach(b=>{
    const d=P[b.dataset.v];
    if(d&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>');
  });
  const css=document.createElement('style');
  css.textContent='@media(min-width:761px){.vistawrap{grid-template-columns:180px 1fr!important}}.vbtns button{display:flex;align-items:center;min-height:40px;white-space:normal;line-height:1.2;text-align:left}.vbtns .ic{width:15px;height:15px;margin-right:8px;flex-shrink:0}.header a,.lnk-btn,.ac-btn{display:inline-flex!important;align-items:center;height:36px;padding:0 14px!important;border-radius:8px!important}.header a .ic,.lnk-btn .ic,.ac-btn .ic{width:14px;height:14px}@media(max-width:760px){.vbtns button{justify-content:center}}';
  document.head.appendChild(css);
})();
