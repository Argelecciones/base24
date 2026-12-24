/* Congresómetro — identificación de legisladores (id, banca y foto) con datos de Base 24.
   No cambia bloques, colores ni composición: la planilla sigue mandando. Solo agrega campos a cada legislador:
   id, banca, foto (miniatura), fotoGrande e idOrigen ('tabla' = pestaña CORRESPONDENCIAS, 'auto' = coincidencia exacta de nombre). */
(function () {
  const CSV_CORRESPONDENCIAS = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS9s6gz82vh0Ko6hrR83c5swckr9a6_OOrlW-akQ_ZYABKRZmPnh8fOoosSZ439t8e_Gia5c2ApvNY-/pub?gid=940919698&single=true&output=csv';
  const DATOS = '../data/';

  const tokens = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');

  function parseCSV(txt) {
    const filas = []; let fila = [], campo = '', comillas = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (comillas) {
        if (c === '"' && txt[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') comillas = false;
        else campo += c;
      } else if (c === '"') comillas = true;
      else if (c === ',') { fila.push(campo); campo = ''; }
      else if (c === '\n') { fila.push(campo); filas.push(fila); fila = []; campo = ''; }
      else if (c !== '\r') campo += c;
    }
    if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
    return filas;
  }

  async function pedirJSON(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(url + ' → ' + r.status);
    return r.json();
  }

  function rutasFoto(foto) {
    if (!foto) return { mini: null, grande: null };
    if (foto.indexOf('data/fotos/') === 0) {
      const base = foto.split('/').pop().replace(/\.[^.]+$/, '');
      return { mini: DATOS + 'fotos-mini/' + base + '.webp', grande: '../' + foto };
    }
    return { mini: null, grande: /^https:\/\//.test(foto) ? foto : null };
  }

  window.enriquecerLegisladores = async function (lista) {
    const [tablaTxt, dip, sen, recinto] = await Promise.all([
      fetch(CSV_CORRESPONDENCIAS).then(r => r.ok ? r.text() : ''),
      pedirJSON(DATOS + 'diputados.json'),
      pedirJSON(DATOS + 'senadores.json'),
      pedirJSON(DATOS + 'senado-recinto.json').catch(() => null)
    ]);

    // pestaña CORRESPONDENCIAS: camara + nombre de la planilla → id de ArgentinaDatos
    const tabla = {};
    const filas = parseCSV(tablaTxt);
    if (filas.length > 1) {
      const cab = filas[0].map(x => x.trim().toLowerCase());
      const ic = cab.indexOf('camara'), inom = cab.indexOf('nombre_planilla'), iid = cab.indexOf('id_argentinadatos');
      if (ic >= 0 && inom >= 0 && iid >= 0) {
        filas.slice(1).forEach(f => {
          const id = (f[iid] || '').trim();
          if (id) tabla[(f[ic] || '').trim().toLowerCase() + '::' + (f[inom] || '').trim()] = id;
        });
      }
    }

    // personas de ArgentinaDatos por id (y por nombre, solo para la coincidencia automática)
    const porId = { diputados: {}, senadores: {} }, porNombre = { diputados: {}, senadores: {} };
    // una misma persona puede tener varios registros (mandatos anteriores): se usa el vigente, o el más reciente
    const hoy = new Date().toISOString().slice(0, 10);
    const finDip = x => ((x.periodoMandato || {}).fin || '').slice(0, 10);
    const finSen = x => (((x.periodoReal || {}).fin) || ((x.periodoLegal || {}).fin) || '').slice(0, 10);
    const vigDip = x => { const f = finDip(x), c = (x.ceseFecha || '').slice(0, 10); return (!f || f >= hoy) && !(c && c < hoy); };
    const vigSen = x => { const f = finSen(x); return !f || f >= hoy; };
    const inicioBloque = x => ((x.periodoBloque || {}).inicio || '');
    function elegir(lista, vigente, fin) {
      const mejor = {};
      lista.forEach(x => {
        const a = mejor[x.id];
        const peso = x => (vigente(x) ? 'B' : 'A') + (vigente(x) ? inicioBloque(x) : fin(x));
        if (!a || peso(x) > peso(a)) mejor[x.id] = x;
      });
      return Object.values(mejor);
    }
    elegir(dip, vigDip, finDip).forEach(x => {
      porId.diputados[x.id] = { banca: x.banca, foto: x.foto };
      const k = tokens((x.apellido || '') + ' ' + (x.nombre || ''));
      (porNombre.diputados[k] = porNombre.diputados[k] || []).push(x.id);
    });
    elegir(sen, vigSen, finSen).forEach(x => {
      porId.senadores[x.id] = { foto: x.foto };
      const k = tokens(x.nombre);
      (porNombre.senadores[k] = porNombre.senadores[k] || []).push(x.id);
    });
    const bancaSenado = (recinto && recinto.bancaById) || {};

    const informe = { diputados: { total: 0, id: 0, auto: 0, banca: 0, foto: 0, sinId: [], sinBanca: [], sinFoto: [] },
                      senadores: { total: 0, id: 0, auto: 0, banca: 0, foto: 0, sinId: [], sinBanca: [], sinFoto: [] } };

    lista.forEach(p => {
      const inf = informe[p.camara]; if (!inf) return;
      inf.total++;
      let id = tabla[p.camara + '::' + p.nombre], origen = id ? 'tabla' : null;
      if (!id) {
        const c = porNombre[p.camara][tokens(p.nombre)];
        if (c && c.length === 1) { id = c[0]; origen = 'auto'; inf.auto++; }
      }
      if (!id || !porId[p.camara][id]) { inf.sinId.push(p.nombre); return; }
      inf.id++;
      const d = porId[p.camara][id];
      const banca = p.camara === 'diputados' ? d.banca : (bancaSenado[id] != null ? bancaSenado[id] : null);
      const f = rutasFoto(d.foto);
      p.id = id; p.idOrigen = origen; p.banca = (banca == null ? null : Number(banca)); p.foto = f.mini; p.fotoGrande = f.grande;
      if (p.banca != null) inf.banca++; else inf.sinBanca.push(p.nombre);
      if (p.foto) inf.foto++; else inf.sinFoto.push(p.nombre);
    });

    window.informeIdentificacion = informe;
    if (typeof location !== 'undefined' && /[?&]diag=1/.test(location.search)) mostrarInforme(informe);
    return informe;
  };

  function mostrarInforme(inf) {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:99999;max-width:380px;max-height:60vh;overflow:auto;background:#0f172a;color:#e2e8f0;font:12px/1.45 Inter,sans-serif;padding:12px 14px;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    const bloque = (n, x) => '<b>' + n + '</b>: ' + x.total + ' en la planilla · con id ' + x.id + ' (' + x.auto + ' automáticos) · con banca ' + x.banca + ' · con foto ' + x.foto +
      (x.sinId.length ? '<br>Sin id: ' + x.sinId.join('; ') : '') + (x.sinBanca.length ? '<br>Sin banca: ' + x.sinBanca.join('; ') : '') + (x.sinFoto.length ? '<br>Sin foto: ' + x.sinFoto.join('; ') : '');
    d.innerHTML = '<div style="font-weight:800;margin-bottom:6px">Diagnóstico de identificación</div>' + bloque('Diputados', inf.diputados) + '<br><br>' + bloque('Senado', inf.senadores) + '<br><br><a href="#" style="color:#7dd3fc" onclick="this.parentNode.remove();return false">Cerrar</a>';
    document.body.appendChild(d);
  }
})();
