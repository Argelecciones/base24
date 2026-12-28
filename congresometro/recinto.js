/* Congresómetro — recinto con fotos (solo para la pantalla).
   Dibuja cada banca en su lugar oficial (geometría de Base 24) con la foto del legislador, un aro con el color de su bloque
   (de la planilla) y el resplandor del estado. El SVG anterior sigue generándose, oculto, y es el único que usan las placas PNG:
   por eso las fotos nunca aparecen en las placas. */
(function () {
  const COLOR = { presente: '#16a34a', af: '#16a34a', neg: '#b91c1c', abs: '#ca8a04', sinvotar: '#2563eb', duda: '#94a3b8' };
  const RGBA = { '#16a34a': '22,163,74', '#b91c1c': '185,28,28', '#ca8a04': '202,138,4', '#2563eb': '37,99,235', '#94a3b8': '148,163,184' };
  const ARCHIVO = { diputados: 'diputados-layout.json', senadores: 'senado-layout.json' };
  const layouts = {};
  let ultimo = 0;

  const css = document.createElement('style');
  css.textContent =
    '#recintoContainer{display:none!important}' +
    '#recintoVivo{background:#1d3546;border-radius:14px;padding:14px 10px 10px;margin-bottom:15px;width:min(1050px,calc(100vw - 50px));position:relative;left:50%;transform:translateX(-50%)}' +
    '#recintoVivo .rv{position:relative;width:100%;max-width:1100px;margin:0 auto;height:0}' +
    '#recintoVivo .bq{position:absolute;box-sizing:border-box;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);cursor:pointer;background:var(--c);border:max(1.5px,.17vw) solid var(--c);transition:transform .12s ease,box-shadow .15s ease}' +
    '#recintoVivo .bq img{position:absolute;inset:0;width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:var(--c)}' +
    '#recintoVivo .bq.on{box-shadow:0 0 0 2px var(--g),0 0 8px 2px rgba(var(--gs),.6)}' +
    '#recintoVivo .bq.on::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--g);opacity:.42;pointer-events:none}' +
    '#recintoVivo .bq.off{opacity:.38;filter:grayscale(.85)}' +
    '#recintoVivo .bq.pres{border-style:dashed}' +
    '#recintoVivo .bq:hover{transform:translate(-50%,-50%) scale(1.3);z-index:5}' +
    '#recintoVivo .vac{position:absolute;box-sizing:border-box;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);border:1px dashed #4a7686;opacity:.6}' +
    '#recintoVivo .nota{font:600 11px Inter,sans-serif;color:#a9c0cb;text-align:center;margin-top:8px}' +
    '@media(max-width:640px){#recintoVivo .bq img{display:none}}';
  document.head.appendChild(css);

  const original = document.getElementById('recintoContainer');
  if (!original) return;
  const host = document.createElement('div');
  host.id = 'recintoVivo';
  host.style.display = 'none';
  original.parentNode.insertBefore(host, original);

  function sincronizarVisibilidad() {
    const visible = original.style.display !== 'none';
    host.style.display = visible ? 'block' : 'none';
    if (!visible) host.innerHTML = '';
  }
  new MutationObserver(sincronizarVisibilidad).observe(original, { attributes: true, attributeFilter: ['style'] });

  function cargarLayout(cam) {
    if (!layouts[cam]) {
      layouts[cam] = fetch('../data/recinto/' + ARCHIVO[cam]).then(function (r) {
        if (!r.ok) throw new Error('layout ' + r.status);
        return r.json();
      });
    }
    return layouts[cam];
  }

  async function dibujar() {
    if (host.style.display === 'none') return;
    const token = ++ultimo;
    const cam = camaraActiva;
    let lay;
    try { lay = await cargarLayout(cam); }
    catch (e) { delete layouts[cam]; if (token === ultimo) host.innerHTML = '<div style="color:#fca5a5;font:600 12px Inter,sans-serif;padding:14px">No se pudo cargar la geometría del recinto.</div>'; return; }
    if (token !== ultimo) return;

    const seats = lay.seats;
    const r0 = seats[0].r;
    const pad = r0 * 1.3;
    const minX = Math.min.apply(null, seats.map(function (s) { return s.x; })) - pad;
    const maxX = Math.max.apply(null, seats.map(function (s) { return s.x; })) + pad;
    const minY = Math.min.apply(null, seats.map(function (s) { return s.y; })) - pad;
    const maxY = Math.max.apply(null, seats.map(function (s) { return s.y; })) + pad;
    const W = maxX - minX, H = maxY - minY;

    const lista = legisladores.filter(function (p) { return p.camara === cam; });
    const porBanca = {};
    lista.forEach(function (p) { if (p.banca != null) porBanca[p.banca] = p; });

    const rv = document.createElement('div');
    rv.className = 'rv';
    rv.style.paddingBottom = (H / W * 100) + '%';
    const usadas = {};

    seats.forEach(function (s) {
      const p = porBanca[s.banca];
      const lado = (2 * s.r * 0.96) / W * 100;
      const izq = (s.x - minX) / W * 100, arr = (s.y - minY) / H * 100;
      if (!p) {
        if (s.banca === 0) return; // podio sin ocupante (Senado)
        const v = document.createElement('div');
        v.className = 'vac';
        v.style.cssText = 'left:' + izq + '%;top:' + arr + '%;width:' + lado + '%';
        rv.appendChild(v);
        return;
      }
      usadas[p.nombre] = true;
      const estado = estadoIndividual(cam, p.nombre);
      const color = COLOR[estado] || null;
      const d = document.createElement('div');
      d.className = 'bq' + (color ? ' on' : ' off') + (p.esPresidente ? ' pres' : '');
      d.style.left = izq + '%'; d.style.top = arr + '%'; d.style.width = lado + '%';
      d.style.setProperty('--c', p.color || '#64748b');
      if (color) { d.style.setProperty('--g', color); d.style.setProperty('--gs', RGBA[color]); }
      d.dataset.nombre = p.nombre;
      if (p.foto) {
        const im = document.createElement('img');
        im.src = p.foto; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
        im.onerror = function () { im.remove(); };
        d.appendChild(im);
      }
      const etiqueta = p.esPresidente ? p.bloque + ' (Presidencia)' : p.bloque;
      d.addEventListener('mouseenter', function (evt) { abrirPopoverRecinto(p.nombre, etiqueta, evt, !!p.esPresidente); });
      d.addEventListener('mouseleave', function () { programarCierrePopover(); });
      d.addEventListener('click', function (evt) { evt.stopPropagation(); abrirPopoverRecinto(p.nombre, etiqueta, evt, !!p.esPresidente); });
      rv.appendChild(d);
    });

    const sinBanca = lista.filter(function (p) { return !usadas[p.nombre]; });
    host.innerHTML = '';
    host.appendChild(rv);
    const nota = document.createElement('div');
    nota.className = 'nota';
    nota.textContent = 'Las fotos son solo para la interfaz y no se incluyen en las placas.' +
      (sinBanca.length ? ' · Sin banca asignada (se manejan desde la lista): ' + sinBanca.map(function (p) { return p.nombre; }).join('; ') : '');
    host.appendChild(nota);
  }

  const previa = window.renderizarVistaRecinto;
  if (typeof previa !== 'function') return;
  window.renderizarVistaRecinto = function (camara) {
    previa(camara);
    sincronizarVisibilidad();
    dibujar();
  };
  sincronizarVisibilidad();
  if (host.style.display !== 'none') dibujar();
})();
