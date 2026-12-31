/* Congresómetro — barra de herramientas (etapa 5a).
   Mueve los controles que ya existen (mismos ids y mismos onclick) a una sola barra con dos menús (Mayoría y Placas).
   No cambia ninguna función de cálculo ni las reglas de visibilidad actuales. */
(function () {
  const $ = function (id) { return document.getElementById(id); };
  const sel = document.querySelector('.selectors-grid');
  const dash = $('dashboardLayout');
  const vistas = document.querySelector('.tab-group-sub');
  const may = $('majorityPanel');
  if (!sel || !dash || !vistas || !may) return;

  const css = document.createElement('style');
  css.textContent =
    '#panel-title{display:none}' +
    '#barraHerramientas{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:5px 8px;margin:12px 0;position:relative}' +
    '#barraHerramientas .tbsep{width:1px;height:24px;background:#cbd5e1;margin:0 3px}' +
    '#barraHerramientas .tab-group-sub{margin:0!important}' +
    '#barraHerramientas .tab-btn-sub{font-size:12px;padding:6px 8px}' +
    '#barraHerramientas .btn-shortcut{background:transparent;border:0;box-shadow:none;padding:6px 7px;border-radius:7px;font:700 12px Inter,sans-serif;color:#334155;white-space:nowrap}' +
    '#barraHerramientas .btn-shortcut:hover{background:#f1f5f9}' +
    '#barraHerramientas #majorityPanel{position:relative;margin:0;padding:0;border:0;background:none;box-shadow:none;width:auto;flex:0 0 auto}' +
    '#barraHerramientas .tab-group-sub{flex:0 0 auto}' +
    '#barraHerramientas #majorityPanelTitle{display:inline-flex!important;align-items:center;gap:6px;padding:6px 7px;border-radius:7px;font:700 12px Inter,sans-serif;color:#334155;text-transform:none;letter-spacing:0;margin:0}' +
    '#barraHerramientas #majorityPanelTitle:hover{background:#f1f5f9}' +
    '#barraHerramientas #majorityPanelBody{position:absolute;top:100%;left:0;z-index:60;margin-top:6px;background:#fff;border:1px solid #cbd5e1;border-radius:10px;box-shadow:0 10px 30px rgba(15,23,42,.18);padding:10px;min-width:280px}' +
    '#chipMeta{display:inline-flex;align-items:center;border-radius:8px;padding:5px 9px;font:800 11px Inter,sans-serif;background:#fef9c3;color:#713f12;vertical-align:middle;max-width:190px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#chipMeta.ok{background:#dcfce7;color:#14532d}' +
    '#menuPlacas{position:relative;margin-left:auto}' +
    '#menuPlacas .mnp{display:none;position:absolute;right:0;top:100%;z-index:60;margin-top:6px;background:#fff;border:1px solid #cbd5e1;border-radius:10px;box-shadow:0 10px 30px rgba(15,23,42,.18);padding:10px 12px;min-width:320px}' +
    '#menuPlacas.abierto .mnp{display:block}' +
    '#menuPlacas .mnp .global-shortcuts-bar{background:none;border:0;box-shadow:none;margin:0;padding:6px 0;border-top:1px solid #f1f5f9;flex-wrap:wrap}' +
    '#menuPlacas .mnp .global-shortcuts-bar:first-child{border-top:0}' +
    '#menuPlacas .mnp .btn-shortcut{border:1px solid #cbd5e1;background:#f8fafc}' +
    '#menuPlacas .mnp .input-nombre-votacion{width:100%;flex:1 1 100%}' +
     '#menuPlacas .mnp #accionesPlacaBloques .export-label{margin:8px 0 4px}' +
'#menuPlacas .mnp #accionesPlacaBloques .export-row{display:grid;grid-template-columns:1fr 1fr;gap:6px}' +
'#menuPlacas .mnp #accionesPlacaBloques .btn-export{font-size:11px;padding:9px 5px}' +
    '#barraDesempate{margin:0 0 12px}' +
    '#barraDesempate .desempate-selector{margin:0;padding:10px 12px;border:1px solid #fdba74;border-top:1px solid #fdba74;background:#fff7ed;border-radius:10px}';
  document.head.appendChild(css);
     // Evitar que los banners sticky tapen el menú Placas en responsive
  const cssCapas = document.createElement('style');
  cssCapas.textContent =
    '@media(max-width:899px){' +
    '#menuPlacas.abierto{z-index:110}' +
    '#menuPlacas.abierto .mnp{z-index:120}' +
    '}';
  document.head.appendChild(cssCapas);

  const barra = document.createElement('div');
  barra.id = 'barraHerramientas';
  sel.insertAdjacentElement('afterend', barra);
  const sep = function () { const s = document.createElement('span'); s.className = 'tbsep'; return s; };

  // 1. Vista
  barra.appendChild(vistas);
  barra.appendChild(sep());

  // 2. Mayoría (menú) + chip de meta
  const titulo = $('majorityPanelTitle');
  const prefijo = titulo && titulo.firstElementChild && titulo.firstElementChild.firstChild;
  if (prefijo && prefijo.nodeType === 3) prefijo.textContent = 'Mayoría: ';
  const chip = document.createElement('span');
  chip.id = 'chipMeta';
  titulo.insertAdjacentElement('afterend', chip);
  barra.appendChild(may);
  const faltan = $('metaFaltanTxt');
  function actualizarChip() {
    if (!faltan) return;
    const t = faltan.textContent.trim(); chip.title = t; chip.textContent = /esperando/i.test(t) ? 'Esperando votos' : /alcanzad/i.test(t) ? '✅ Meta alcanzada' : t;
    chip.classList.toggle('ok', faltan.classList.contains('meta-ok'));
  }
  if (faltan) { new MutationObserver(actualizarChip).observe(faltan, { childList: true, characterData: true, subtree: true, attributes: true }); actualizarChip(); }
  const desempate = $('desempateSelector');
  if (desempate) {
    const banner = document.createElement('div');
    banner.id = 'barraDesempate';
    barra.insertAdjacentElement('afterend', banner);
    banner.appendChild(desempate);
  }
  const sepMay = sep();
  barra.appendChild(sepMay);
  function sincronizarSeparador() { sepMay.style.display = may.style.display === 'none' ? 'none' : ''; }
  new MutationObserver(sincronizarSeparador).observe(may, { attributes: true, attributeFilter: ['style'] });
  sincronizarSeparador();

  // 3. Acciones rápidas
  const limpiar = document.querySelector('[onclick="atajoLimpiarTodo()"]');
  const marcar = $('btn-marcar-todos');
  const sv = $('btn-presidencia-sv');
  const barraAcciones = marcar && marcar.parentElement;
  [limpiar, marcar, sv].forEach(function (b) { if (b) barra.appendChild(b); });
  if (barraAcciones && barraAcciones !== barra) barraAcciones.style.display = 'none';

  // 4. Placas (menú)
  const menu = document.createElement('div');
  menu.id = 'menuPlacas';
  menu.innerHTML = '<button type="button" class="btn-shortcut" id="btnMenuPlacas" aria-haspopup="true">' +
    '<svg class="ico"><use href="#i-download"/></svg>Placas ▾</button><div class="mnp" id="mnpPlacas"></div>';
  barra.appendChild(menu);
  const cuerpo = $('mnpPlacas');

  ['accionesVistaDetallada', 'accionesRecinto', 'barraDatosPlaca', 'filaTituloQuorum'].forEach(function (id) {
    const el = $(id); if (el) cuerpo.appendChild(el);
  });

  // Opciones de descarga de la Vista por bloques
  const placaBlock = $('placaWrapperBlock');
  if (placaBlock) {
    const accionesBloques = document.createElement('div');
    accionesBloques.id = 'accionesPlacaBloques';
    accionesBloques.style.cssText = 'display:none;flex-direction:column;gap:5px;border-top:1px solid #e2e8f0;padding-top:10px;margin-top:8px;';

    const tituloVotacion = $('inputTituloVotacion');
    if (tituloVotacion) accionesBloques.appendChild(tituloVotacion);

    const etiquetas = placaBlock.querySelectorAll('.export-label');
    etiquetas.forEach(function (etiqueta) {
      const fila = etiqueta.nextElementSibling;
      if (fila && fila.classList.contains('export-row')) {
        accionesBloques.appendChild(etiqueta);
        accionesBloques.appendChild(fila);
      }
    });

    cuerpo.appendChild(accionesBloques);

    function sincronizarAccionesBloques() {
      accionesBloques.style.display =
        placaBlock.style.display === 'none' ? 'none' : 'flex';
    }

    new MutationObserver(sincronizarAccionesBloques).observe(
      placaBlock,
      { attributes: true, attributeFilter: ['style'] }
    );

    sincronizarAccionesBloques();
  }
   
  // Opciones de descarga de Busca quórum
  const placaQuorum = $('placaQuorumWrapperBlock');
  if (placaQuorum) {
    const accionesQuorum = placaQuorum.querySelector('.export-row');

    if (accionesQuorum) {
      accionesQuorum.id = 'accionesPlacaQuorum';
      cuerpo.appendChild(accionesQuorum);

      function sincronizarAccionesQuorum() {
        accionesQuorum.style.display =
          placaQuorum.style.display === 'none' ? 'none' : 'flex';
      }

      new MutationObserver(sincronizarAccionesQuorum).observe(
        placaQuorum,
        { attributes: true, attributeFilter: ['style'] }
      );

      sincronizarAccionesQuorum();
    }
  }


  $('btnMenuPlacas').addEventListener('click', function (e) { e.stopPropagation(); menu.classList.toggle('abierto'); });

  // el cálculo abre solo el menú de mayoría cuando hay empate; como el desempate ahora está en el banner, se mantiene cerrado
  const cuerpoMay0 = $('majorityPanelBody');
  let porUsuario = false;
  if (typeof window.toggleMajorityPanel === 'function' && cuerpoMay0) {
    const original = window.toggleMajorityPanel;
    window.toggleMajorityPanel = function () { porUsuario = true; original(); setTimeout(function () { porUsuario = false; }, 0); };
    new MutationObserver(function () {
      if (!porUsuario && cuerpoMay0.style.display !== 'none') {
        cuerpoMay0.style.display = 'none';
        const ic = $('majorityPanelIcono'); if (ic) ic.textContent = '▸';
      }
    }).observe(cuerpoMay0, { attributes: true, attributeFilter: ['style'] });
  }

  function cerrarMenus() {
    menu.classList.remove('abierto');
    const cuerpoMay = $('majorityPanelBody');
    if (cuerpoMay && cuerpoMay.style.display !== 'none' && typeof toggleMajorityPanel === 'function') toggleMajorityPanel();
  }
  document.addEventListener('click', function (e) {
    if (!barra.contains(e.target)) cerrarMenus();
    else {
      if (!menu.contains(e.target)) menu.classList.remove('abierto');
      if (!may.contains(e.target)) { const cm = $('majorityPanelBody'); if (cm && cm.style.display !== 'none' && typeof toggleMajorityPanel === 'function') toggleMajorityPanel(); }
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarMenus(); });
})();
