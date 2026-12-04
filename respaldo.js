/* Base 24 — Lee las pestañas de la planilla desde la copia guardada en data/planilla/ (se actualiza sola con una acción de GitHub).
   Si la copia no existe o falla, vuelve a pedirla a Google. Debe cargarse antes que el resto de los scripts. */
(function(){
  const f0=window.fetch.bind(window);
  window.fetch=function(u,o){
    const m=typeof u==='string'&&u.match(/docs\.google\.com\/spreadsheets.*[?&]gid=(\d+)/);
    if(!m)return f0(u,o);
    return f0('data/planilla/'+m[1]+'.csv',o).then(r=>r.ok?r:f0(u,o)).catch(()=>f0(u,o));
  };
})();
