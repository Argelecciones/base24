/* Congresómetro — barra de resumen (etapa 5b).
   En la vista detallada, el resultado de la votación y la barra de quórum/votos pasan a una barra oscura pegada encima del recinto,
   que queda fija en la parte superior de la pantalla mientras se recorren las listas. Son los mismos elementos de siempre
   (mismos ids): solo cambian de lugar y de colores. Al volver a «Por bloques» regresan a su lugar original. */
(function () {
  const $ = function (id) { return document.getElementById(id); };
  const dash = $('dashboardLayout'), col = $('columnaControles'), mon = $('monitorPanel');
  const ban = $('appResultadoBanner'), qb = $('quorumBoxVisual'), rec = $('recintoVivo');
  if (!dash || !col || !mon || !ban || !qb || !rec) return;

  const css = document.createElement('style');
  css.textContent =
    '#barraResumen{position:sticky;top:0;z-index:45;background:#2d5665;color:#fff;border-radius:14px 14px 0 0;padding:10px 16px 12px;' +
    'width:min(1050px,calc(100vw - 50px));margin-left:calc((100% - min(1050px,calc(100vw - 50px))) / 2);display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;transition:box-shadow .15s}' +
    '#barraResumen.pegada{box-shadow:0 6px 18px rgba(15,23,42,.35);border-radius:0 0 12px 12px;padding-top:7px;padding-bottom:8px}' +
    '#barraResumen + #recintoVivo{border-radius:0 0 14px 14px}' +
    '#barraResumenSent{height:1px;margin-bottom:-1px}' +
    '#barraResumen .app-result-banner{flex:1 1 300px;width:auto;margin:0;padding:8px 12px;font-size:14px;background:rgba(255,255,255,.1);border:0;border-left:4px solid #94a3b8;color:#fff;border-radius:8px}' +
    '#barraResumen .app-result-banner.aprobado{background:rgba(74,222,128,.14);border-left-color:#4ade80;color:#fff}' +
    '#barraResumen .app-result-banner.rechazado{background:rgba(248,113,113,.16);border-left-color:#f87171;color:#fff}' +
    '#barraResumen .app-result-banner.esperando{background:rgba(255,255,255,.1);border-left-color:#cbd5e1;color:#fff}' +
    '#barraResumen .banner-top-row{font-size:15px;font-weight:800}' +
    '#barraResumen .banner-subtext{font-size:12px;color:#cbd5e1;margin-top:2px}' +
    '#barraResumen .quorum-box{flex:2 1 420px;background:none;border:0;padding:0;border-radius:0;position:static}' +
    '#barraResumen .progress-bg{background:rgba(255,255,255,.2);height:14px}' +     '#barraResumen .progress-wrapper{padding-top:24px;margin-bottom:34px}' +     '#barraResumen .line-marker{top:19px;bottom:-3px;border-left-color:#e2e8f0}' +     '#barraResumen .line-label.two-thirds{top:3px;color:#cbd5e1}' +   '#barraResumen #qLabel{top:40px}' +     '#barraResumen .vote-summary-line .vs-si{background:#10b981;border-color:#059669;color:#fff}' +     '#barraResumen .vote-summary-line .vs-no{background:#ef4444;border-color:#dc2626;color:#fff}' +     '#barraResumen .vote-summary-line .vs-abs{background:#eab308;border-color:#ca8a04;color:#422006}' +     '#barraResumen .vote-summary-line .vs-aus,#barraResumen .vote-summary-line .vs-duda{background:#e2e8f0;border-color:#94a3b8;color:#334155}' +   '#barraResumen .vote-summary-line .vs-sv{background:#2563eb;border-color:#1d4ed8;color:#fff}' +
    '#barraResumen .line-label{color:#cbd5e1}' +
    '#barraResumen #qMax{color:#cbd5e1!important}' +
    '#barraResumen .q-counter{color:#fff;font-size:26px}' +
    '#barraResumen .q-status-bar{margin-top:6px}' +
    '#barraResumen.pegada .banner-subtext,#barraResumen.pegada .line-label{display:none}' +
    '#barraResumen.pegada #bLabel,#barraResumen.pegada #bLine{display:none!important}' +
    '#barraResumen.pegada .progress-bg{height:8px}' +     '#barraResumen.pegada .progress-wrapper{padding-top:5px;margin-bottom:6px}' +     '#barraResumen.pegada .line-marker{top:-3px}' +
    '#barraResumen.pegada .q-counter{font-size:20px}' +
    '#barraResumen.pegada .q-status-bar{margin-top:3px}' +
    '@media(max-width:640px){#barraResumen{padding:8px 10px}#barraResumen .banner-top-row{font-size:13px}#barraResumen.pegada .banner-top-row{font-size:12px}}';
  document.head.appendChild(css);

  const barra = document.createElement('div');
  barra.id = 'barraResumen';
  const sent = document.createElement('div');
  sent.id = 'barraResumenSent';

  function aplicar() {
    const unificado = dash.classList.contains('layout-unificado');
    if (unificado) {
      if (barra.parentNode !== col) { col.insertBefore(sent, rec); col.insertBefore(barra, rec); }
      if (ban.parentNode !== barra) { barra.appendChild(ban); barra.appendChild(qb); }
    } else {
      if (ban.parentNode === barra) { mon.insertBefore(qb, mon.firstChild); mon.insertBefore(ban, mon.firstChild); }
      if (barra.parentNode) barra.parentNode.removeChild(barra);
      if (sent.parentNode) sent.parentNode.removeChild(sent);
      barra.classList.remove('pegada');
    }
  }
  new MutationObserver(aplicar).observe(dash, { attributes: true, attributeFilter: ['class'] });
  aplicar();

  if (typeof IntersectionObserver === 'function') {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { barra.classList.toggle('pegada', !e.isIntersecting && e.boundingClientRect.top < 0); });
    }).observe(sent);
  }
})();
