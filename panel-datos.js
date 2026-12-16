/* Base 24 — Panel "Remuneración y presupuesto"
   Se carga desde base24.html con: <script src="panel-datos.js"></script>
   Completar los 3 enlaces CSV publicados (Archivo > Compartir > Publicar en la Web). Si están vacíos, el botón no aparece. */
const DATOS_URLS={
  rem:'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMtPjlivaeE_i2QnwhgHr_MU2Ik4ABF1W2K6Am0jKrTzwVE7pR7TpnGDVNMlQTtQxOaAKbRVtCSpre/pub?gid=479450843&single=true&output=csv',   // pestaña REMUNERACIONES
  pre:'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMtPjlivaeE_i2QnwhgHr_MU2Ik4ABF1W2K6Am0jKrTzwVE7pR7TpnGDVNMlQTtQxOaAKbRVtCSpre/pub?gid=1972494966&single=true&output=csv',   // pestaña PRESUPUESTOS
  fue:'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMtPjlivaeE_i2QnwhgHr_MU2Ik4ABF1W2K6Am0jKrTzwVE7pR7TpnGDVNMlQTtQxOaAKbRVtCSpre/pub?gid=1405292426&single=true&output=csv',
  tra:'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMtPjlivaeE_i2QnwhgHr_MU2Ik4ABF1W2K6Am0jKrTzwVE7pR7TpnGDVNMlQTtQxOaAKbRVtCSpre/pub?gid=313540980&single=true&output=csv' // pestaña TRANSPARENCIA
};
(function(){
  if(!DATOS_URLS.rem&&!DATOS_URLS.pre)return;
  const css=document.createElement('style');
  css.textContent=`
  #vDatos .dt-sec{margin-bottom:22px}   #vDatos .dt-sec:has(.dt-viajes){display:flex;flex-direction:column}   #vDatos .dt-viajes{order:2}   #vDatos .dt-plegado{margin-bottom:10px}   #vDatos .dt-card .dt-plegado .dt-card[data-cat]{padding-left:16px}   #vDatos .dt-card .dt-plegado .dt-card[data-cat]::before{display:none}   #vDatos .dt-card .dt-plegado .dt-card{margin:8px 0 0;border-left-width:3px}   @media(max-width:480px){#vDatos .dt-rank:has(.m[style*="130px"]){flex-wrap:wrap;gap:2px 8px}#vDatos .dt-rank:has(.m[style*="130px"]) .nom{width:auto!important;flex:0 0 52px}#vDatos .dt-rank:has(.m[style*="130px"]) .m{width:auto!important;flex:1;text-align:right}#vDatos .dt-rank:has(.m[style*="130px"]) .bg{flex:1 1 100%;order:3}}   #vDatos .dt-card[data-cat]{position:relative;padding-left:72px}   #vDatos .dt-card[data-cat]::before{content:"";position:absolute;left:16px;top:16px;width:40px;height:40px;border-radius:10px;background-color:#dbeafe;background-repeat:no-repeat;background-position:center;background-size:22px}   #vDatos .dt-card[data-cat="Actividad legislativa"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231d4ed8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M15 12h-5%22/%3E%3Cpath d=%22M15 8h-5%22/%3E%3Cpath d=%22M19 17V5a2 2 0 0 0-2-2H4%22/%3E%3Cpath d=%22M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3%22/%3E%3C/svg%3E")}   #vDatos .dt-card[data-cat="Personal"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231d4ed8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%229%22 cy=%227%22 r=%224%22/%3E%3Cpath d=%22M22 21v-2a4 4 0 0 0-3-3.87%22/%3E%3Cpath d=%22M16 3.13a4 4 0 0 1 0 7.75%22/%3E%3C/svg%3E")}   #vDatos .dt-card[data-cat="Gasto"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231d4ed8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Ccircle cx=%228%22 cy=%228%22 r=%226%22/%3E%3Cpath d=%22M18.09 10.37A6 6 0 1 1 10.34 18%22/%3E%3Cpath d=%22M7 6h1v4%22/%3E%3Cpath d=%22m16.71 13.88.7.71-2.82 2.82%22/%3E%3C/svg%3E")}   #vDatos .dt-card[data-cat="Viajes"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231d4ed8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z%22/%3E%3C/svg%3E")}   @media(max-width:480px){#vDatos .dt-card[data-cat]{padding-left:62px}#vDatos .dt-card[data-cat]::before{left:12px;width:36px;height:36px}}   #vDatos .dt-plegado summary{cursor:pointer;font-size:12px;font-weight:800;color:var(--pba);margin:4px 0 10px}
  #vDatos h3{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0 0 10px}
  #vDatos .dt-card{background:var(--subtle);border-radius:10px;padding:14px 16px;margin-bottom:10px;border-left:5px solid var(--pba)}
  #vDatos .dt-label{font-size:12px;font-weight:700;color:var(--muted)}
  #vDatos .dt-monto{font-size:30px;font-weight:900;letter-spacing:-.02em;margin:2px 0}
  #vDatos .dt-sub{font-size:12px;color:var(--muted);font-weight:600;line-height:1.5}
  #vDatos .dt-sub a{color:var(--pba);font-weight:700;text-decoration:none}
  #vDatos .dt-badge{display:inline-block;font-size:10px;font-weight:800;padding:2px 8px;border-radius:10px;background:#e2e8f0;color:#334155;margin-left:6px;vertical-align:middle}
  #vDatos .dt-badge.of{background:#dcfce7;color:#166534}
  #vDatos .dt-badge.nd{background:#fee2e2;color:#991b1b}
  #vDatos .dt-bar{display:flex;height:14px;border-radius:7px;overflow:hidden;background:#e2e8f0;margin:8px 0 4px}
  #vDatos .dt-bar span{display:block;height:100%}
  #vDatos .dt-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;font-weight:700}
  #vDatos .dt-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}
  #vDatos .dt-rank{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;margin:4px 0;padding:2px 4px;border-radius:6px}
  #vDatos .dt-rank.sel{background:#fef9c3}
  #vDatos .dt-rank .nom{width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #vDatos .dt-rank .bg{flex:1;background:var(--subtle);border-radius:4px;height:14px;overflow:hidden}
  #vDatos .dt-rank .fill{height:100%;background:#94a3b8}
  #vDatos .dt-rank.sel .fill{background:var(--pba)}
  #vDatos .dt-rank .m{width:96px;text-align:right}
    #vDatos .dt-det summary{cursor:pointer;font-size:13px;font-weight:800;color:var(--pba);margin:12px 0 6px}
  #vDatos .dt-nota{font-size:12px;color:var(--muted);font-weight:600;line-height:1.5}
  @media(max-width:560px){#vDatos .dt-rank .nom{width:40%}#vDatos .dt-rank .m{width:80px}#vDatos .dt-monto{font-size:24px}}`;
  document.head.appendChild(css);

  const btn=document.createElement('button');btn.dataset.v='datos';btn.textContent='Costos y transparencia';
  $('vbtns').appendChild(btn);
  const panel=document.createElement('div');panel.id='vDatos';panel.hidden=true;
  $('vHemi').parentNode.insertBefore(panel,$('leyenda'));

  let datos=null;
  function num(s){
    s=String(s==null?'':s).replace(/[^\d.,-]/g,'');if(!s)return null;
    const c=s.lastIndexOf(','),p=s.lastIndexOf('.');
    if(c>-1&&p>-1){s=c>p?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'')}
    else if(c>-1){s=/,\d{1,2}$/.test(s)?s.replace(',','.'):s.replace(/,/g,'')}
    else if(p>-1){s=/^-?\d{1,3}(\.\d{3})+$/.test(s)?s.replace(/\./g,''):s}
    const n=parseFloat(s);return isNaN(n)?null:n;
  }
  const $$=n=>n==null?'—':'$ '+Math.round(n).toLocaleString('es-AR');
  const fecha=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?`${m[3]}/${m[2]}/${m[1]}`:(s||'')};
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  async function bajar(u){if(!u)return [];const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return parseCSV(await r.text())}
  async function cargarDatos(){
    if(datos)return datos;
    const [rem,pre,fue,tra]=await Promise.all([bajar(DATOS_URLS.rem),bajar(DATOS_URLS.pre),bajar(DATOS_URLS.fue),bajar(DATOS_URLS.tra)]);
    const F={};fue.forEach(f=>{if(f.fuente_id)F[f.fuente_id]=f});
    datos={rem,pre,tra,F};return datos;
  }
  const fuenteHtml=(F,id)=>{const f=F[id];if(!f)return id?esc(id):'';return f.url?`<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nombre_fuente||id)}</a>`:esc(f.nombre_fuente||id)};
  const badge=e=>e==='Verificado en fuente oficial'?'<span class="dt-badge of">Fuente oficial</span>':e==='No disponible públicamente'?'<span class="dt-badge nd">No disponible</span>':e?`<span class="dt-badge">${esc(e.replace('Verificado en ',''))}</span>`:'';
  function etiquetaCamara(cid){
    const c=(sheetData&&sheetData.cam||[]).find(x=>x.camara_id===cid);if(!c)return cid;
    const j=(JURS.find(x=>x.id===c.jurisdiccion_id)||{}).nombre||c.jurisdiccion_id;
    return c.tipo_camara==='Unicameral'?j:`${j} · ${c.tipo_camara}`;
  }

  function remGrupos(mias,D,usadas){const gr={};mias.forEach(r=>{const k=[r.periodo_referencia,r.tipo_monto,r.fuente_id,r.periodicidad].join('|');(gr[k]=gr[k]||[]).push(r)});const col=['#185FA5','#378ADD','#85B7EB','#B5D4F4','#9FE1CB'];let h='';Object.values(gr).forEach(g=>{const t=g.find(r=>/total/i.test(r.concepto||'')&&num(r.monto)!=null);if(!t)return;const comp=g.filter(r=>r!==t&&!/total/i.test(r.concepto||'')&&num(r.monto)!=null);if(!comp.length)return;const tm=num(t.monto),suma=comp.reduce((s,r)=>s+num(r.monto),0);usadas.add(t);comp.forEach(r=>usadas.add(r));const obs=[...new Set(g.map(r=>r.observaciones).filter(Boolean))];h+='<div class="dt-card"><div class="dt-label">'+esc(t.concepto)+' · '+esc(t.tipo_monto)+' · '+esc(t.periodicidad)+'</div><div class="dt-monto">'+$$(tm)+'</div>'+(suma>0&&suma<=tm*1.02?'<div class="dt-bar">'+comp.map((r,i)=>'<span style="width:'+(num(r.monto)/tm*100)+'%;background:'+col[i%col.length]+'"></span>').join('')+'</div>':'')+'<div style="display:grid;grid-template-columns:14px 1fr auto;gap:6px 10px;align-items:center;font-size:13px;margin:6px 0 10px">'+comp.map((r,i)=>'<span style="width:10px;height:10px;border-radius:2px;background:'+col[i%col.length]+'"></span><span>'+esc(r.concepto)+'</span><b>'+$$(num(r.monto))+'</b>').join('')+'</div><div class="dt-chips"><span class="dt-chip per">Período '+esc(t.periodo_referencia)+'</span>'+(t.fuente_id?'<span class="dt-chip">Fuente: '+fuenteHtml(D.F,t.fuente_id)+'</span>':'')+badge(t.estado_verificacion)+'</div>'+obs.map(o=>'<div class="dt-sub" style="margin-top:8px">'+esc(o)+'</div>').join('')+'</div>'});return h} function sumaGrupos(tr,D,usadas){let h='';const gr={};tr.forEach(r=>{const i=String(r.indicador||'').indexOf(':');if(i<1||num(r.valor)==null)return;const k=[r.indicador.slice(0,i).trim(),r.periodo_referencia,r.unidad].join('|');(gr[k]=gr[k]||[]).push(r)});Object.values(gr).forEach(g=>{if(g.length<2)return;const s=g.reduce((a,r)=>a+num(r.valor),0),p0=String(g[0].indicador).split(' ')[0].toLowerCase();const t=tr.find(r=>!usadas.has(r)&&String(r.indicador||'').indexOf(':')<0&&r.periodo_referencia===g[0].periodo_referencia&&r.unidad===g[0].unidad&&num(r.valor)===s&&String(r.indicador||'').split(' ')[0].toLowerCase()===p0);if(!t)return;usadas.add(t);g.forEach(r=>usadas.add(r));const sing=(n,x)=>n===1&&/s$/i.test(x)?x.slice(0,-1):x,cap=x=>x.charAt(0).toUpperCase()+x.slice(1),tit=String(t.indicador).replace(/\s*\([^)]*\)\s*$/,'')+(t.periodo_referencia?' en '+t.periodo_referencia:''),tv=num(t.valor),fe=g.filter(r=>r.observaciones);h+='<div class="dt-card"'+dtCat(t)+'><div class="dt-label">'+esc(tit)+badge(t.estado_verificacion)+'</div><div class="dt-monto" style="font-size:22px">'+tv.toLocaleString('es-AR')+(t.unidad?' '+esc(sing(tv,t.unidad)):'')+'</div><div style="display:flex;flex-wrap:wrap;gap:4px 0;margin-top:6px;font-size:14px">'+g.map((r,i)=>{const n=num(r.valor),et=cap(sing(n,String(r.indicador).slice(String(r.indicador).indexOf(':')+1).trim()));return '<span style="padding-right:12px;margin-right:12px;'+(i<g.length-1?'border-right:1px solid #cbd5e1;':'')+'"><b>'+n.toLocaleString('es-AR')+'</b> '+esc(et)+'</span>'}).join('')+'</div>'+(fe.length?'<details class="dt-plegado" style="margin:8px 0 0"><summary>Ver fechas</summary>'+fe.map(r=>'<div class="dt-sub"><b>'+esc(cap(String(r.indicador).slice(String(r.indicador).indexOf(':')+1).trim()))+':</b> '+esc(r.observaciones)+'</div>').join('')+'</details>':'')+'<div class="dt-sub" style="margin-top:8px">'+(t.periodo_referencia?'Período: '+esc(t.periodo_referencia):'')+(t.fuente_id?' · Fuente: '+fuenteHtml(D.F,t.fuente_id):'')+(t.observaciones?'<br>'+esc(t.observaciones):'')+'</div></div>'});return h} function dtCat(r){return r&&r.categoria?' data-cat="'+esc(r.categoria)+'"':''} function resumenAnual(series,D){const cand=series.filter(g=>/\(año calendario\)\s*$/i.test(g[0].indicador)&&g.every(r=>num(r.valor)!=null));if(cand.length<2)return {html:'',usados:new Set()};const fm=n=>n.toLocaleString('es-AR'),filas=cand.map(g=>{const o=[...g].sort((a,b)=>String(a.periodo_referencia).localeCompare(String(b.periodo_referencia))),v=o.map(r=>num(r.valor)),n=v.length,last=v[n-1],prev=v[n-2],parcial=/parcial/i.test(o[n-1].observaciones||''),mn=Math.min(...v),mx=Math.max(...v),W=84,H=26,P=3,pts=v.map((x,i)=>[P+i*(W-2*P)/(n-1),mx===mn?H/2:H-P-(x-mn)*(H-2*P)/(mx-mn)]),p=prev?(last/prev-1)*100:null,tip=o.map(r=>r.periodo_referencia+': '+fm(num(r.valor))).join(' · ');return '<div title="'+esc(tip)+'" style="display:grid;grid-template-columns:minmax(0,1fr) '+W+'px auto;gap:10px;align-items:center;margin:7px 0;font-size:13px"><span>'+esc(g[0].indicador.replace(/\s*\(año calendario\)\s*$/i,''))+'</span><svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><polyline fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" points="'+pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')+'"/><circle cx="'+pts[n-1][0].toFixed(1)+'" cy="'+pts[n-1][1].toFixed(1)+'" r="2.6" fill="#185FA5"/></svg><div style="text-align:right;min-width:62px"><b style="font-size:15px">'+fm(last)+(parcial?'*':'')+'</b>'+(p!=null&&!parcial?'<div style="font-size:11px;color:var(--pba);font-weight:700">'+(p>0?'▲ ':p<0?'▼ ':'■ ')+Math.abs(p).toFixed(1).replace('.',',')+'%</div>':'')+'</div></div>'}),ps=cand.flatMap(g=>g.map(r=>String(r.periodo_referencia))).sort(),t=cand[0][0],mismaFuente=cand.every(g=>g[0].fuente_id===t.fuente_id),vistas=new Set();return {usados:new Set(cand),html:'<div class="dt-card"'+dtCat(t)+'><div class="dt-label">'+esc(t.categoria||'Indicadores')+' · Evolución'+badge(t.estado_verificacion)+'</div><div style="font-size:11px;color:var(--muted);margin:2px 0 6px">Datos '+esc(ps[0])+'–'+esc(ps[ps.length-1])+' · Último año y variación contra el anterior</div>'+filas.join('')+'<details class="dt-plegado" style="margin:8px 0 0"><summary>Ver barras por año</summary>'+cand.map(g=>serieHtml(g,D,{siempre:true})).join('')+'</details>'+(mismaFuente&&t.fuente_id?'<div class="dt-sub" style="margin-top:8px">Fuente: '+fuenteHtml(D.F,t.fuente_id)+'</div>':'')+'</div>'}} function apiladas(rows,D,usadas){const gr={};rows.forEach(r=>{const i=String(r.indicador||'').indexOf(':');if(i<1||num(r.valor)==null)return;const k=[r.indicador.slice(0,i).trim(),r.fuente_id,r.unidad].join('|');(gr[k]=gr[k]||[]).push(r)});const col=['#185FA5','#378ADD','#85B7EB','#B5D4F4','#9FE1CB'],cap=x=>x.charAt(0).toUpperCase()+x.slice(1),lab=r=>String(r.indicador).slice(String(r.indicador).indexOf(':')+1).trim();let h='';Object.values(gr).forEach(g=>{const ps=[...new Set(g.map(r=>r.periodo_referencia))].sort(),ls=[...new Set(g.map(lab))];if(ps.length<2||ls.length<2||ls.some(x=>/^total$/i.test(x)))return;g.forEach(r=>usadas.add(r));const t=g[0],tit=String(t.indicador).slice(0,String(t.indicador).indexOf(':')).trim(),orden=ls.map(l=>[l,g.filter(r=>lab(r)===l).reduce((a,r)=>a+num(r.valor),0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),tots=ps.map(p=>g.filter(r=>r.periodo_referencia===p).reduce((a,r)=>a+num(r.valor),0)),mx=Math.max(...tots),un=t.unidad||'',sing=(n,x)=>n===1&&/s$/i.test(x)?x.slice(0,-1):x,notas=g.filter(r=>r.observaciones);h+='<div class="dt-card"'+dtCat(t)+'><div class="dt-label">'+esc(tit)+badge(t.estado_verificacion)+'</div><div style="display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;margin:6px 0 8px">'+orden.map((l,i)=>'<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:'+col[i%col.length]+';margin-right:6px"></i>'+esc(cap(l))+'</span>').join('')+'</div>'+ps.map((p,pi)=>'<div style="display:grid;grid-template-columns:46px 1fr auto;gap:10px;align-items:center;margin:5px 0;font-size:13px"><b>'+esc(p)+'</b><div class="dt-bar" style="margin:0;background:transparent;width:'+(tots[pi]/mx*100)+'%;min-width:8%">'+orden.map((l,i)=>{const r=g.find(x=>x.periodo_referencia===p&&lab(x)===l);if(!r)return '';const v=num(r.valor),w=v/tots[pi]*100;return '<span title="'+esc(cap(l))+': '+v.toLocaleString('es-AR')+'" style="width:'+w+'%;background:'+col[i%col.length]+';display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:700">'+(v/mx*100>=String(v).length*2+3?v.toLocaleString('es-AR'):'')+'</span>'}).join('')+'</div><span style="font-weight:700">'+tots[pi].toLocaleString('es-AR')+(un?' '+esc(sing(tots[pi],un)):'')+'</span></div>').join('')+(notas.length?(new Set(notas.map(r=>r.observaciones)).size===1?'<div class="dt-sub" style="margin-top:8px">'+esc(notas[0].observaciones)+'</div>':'<details class="dt-plegado" style="margin:8px 0 0"><summary>Ver notas</summary>'+notas.map(r=>'<div class="dt-sub"><b>'+esc(r.periodo_referencia)+' · '+esc(cap(lab(r)))+':</b> '+esc(r.observaciones)+'</div>').join('')+'</details>'):'')+'<div class="dt-sub" style="margin-top:8px">'+(t.fuente_id?'Fuente: '+fuenteHtml(D.F,t.fuente_id):'')+'</div></div>'});return h} function trGrupos2(tr,D,usadas){const gr={};tr.forEach(r=>{const i=String(r.indicador||'').indexOf(':');if(i<1)return;const k=[r.indicador.slice(0,i).trim(),r.fuente_id,r.periodo_referencia].join('|');(gr[k]=gr[k]||[]).push(r)});let h='';const cap=x=>x.charAt(0).toUpperCase()+x.slice(1),lab=r=>String(r.indicador).slice(String(r.indicador).indexOf(':')+1).trim(),col=['#185FA5','#378ADD','#85B7EB','#B5D4F4','#9FE1CB'],fv=r=>{const v=num(r.valor);return v==null?esc(r.valor||'—'):(r.unidad==='ARS'?$$(v):v.toLocaleString('es-AR'))};Object.values(gr).forEach(g=>{if(g.length<2)return;g.forEach(r=>usadas.add(r));const t=g[0],tit=String(t.indicador).slice(0,String(t.indicador).indexOf(':')).trim(),pie='<div class="dt-sub" style="margin-top:8px">'+(t.periodo_referencia?'Período: '+esc(t.periodo_referencia):'')+(t.fuente_id?' · Fuente: '+fuenteHtml(D.F,t.fuente_id):'')+'</div>',tot=g.find(r=>/^total$/i.test(lab(r))),partes=tot?g.filter(r=>r!==tot).sort((x,y)=>num(y.valor)-num(x.valor)):[],st=tot?num(tot.valor):null,sp=partes.reduce((a,r)=>a+(num(r.valor)||0),0);if(tot&&st>0&&partes.length&&sp===st){const notas=[];const leg=partes.map((r,i)=>{let m='';if(r.observaciones){notas.push(r.observaciones);m='<sup>'+'*'.repeat(notas.length)+'</sup>'}return '<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:'+col[i%col.length]+';margin-right:6px"></i><b>'+fv(r)+'</b> '+esc(cap(lab(r)))+m+'</span>'}).join('');h+='<div class="dt-card"'+dtCat(t)+'><div class="dt-label">'+esc(tit)+badge(t.estado_verificacion)+'</div><div class="dt-monto" style="font-size:22px">'+st.toLocaleString('es-AR')+(tot.unidad?' '+esc(tot.unidad):'')+'</div><div class="dt-bar">'+partes.map((r,i)=>'<span style="width:'+(num(r.valor)/st*100)+'%;background:'+col[i%col.length]+'"></span>').join('')+'</div><div style="display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;margin-top:8px">'+leg+'</div>'+notas.map((n,i)=>'<div class="dt-sub" style="margin-top:6px">'+'*'.repeat(i+1)+' '+esc(n)+'</div>').join('')+(tot.observaciones?'<div class="dt-sub" style="margin-top:6px">'+esc(tot.observaciones)+'</div>':'')+pie+'</div>';return}const vistas=new Set();h+='<div class="dt-card"'+dtCat(t)+'><div class="dt-label">'+esc(tit)+badge(t.estado_verificacion)+'</div><div style="display:grid;grid-template-columns:1fr auto;gap:6px 14px;align-items:baseline;margin:8px 0 4px">'+g.map(r=>{const o=r.observaciones&&!vistas.has(r.observaciones)?(vistas.add(r.observaciones),'<div class="dt-sub" style="font-size:11px">'+esc(r.observaciones)+'</div>'):'';return '<div><span style="font-size:14px">'+esc(cap(lab(r)))+'</span>'+o+'</div><b style="font-size:18px">'+fv(r)+(r.unidad&&r.unidad!=='ARS'?' '+esc(num(r.valor)===1&&/s$/i.test(r.unidad)?r.unidad.slice(0,-1):r.unidad):'')+'</b>'}).join('')+'</div>'+pie+'</div>'});return h}  function varPre(pr){if(pr.length<2)return '';const a=pr[0],b=pr[1],k=num(a.presupuesto_aprobado)!=null&&num(b.presupuesto_aprobado)!=null?'presupuesto_aprobado':(num(a.presupuesto_vigente)!=null&&num(b.presupuesto_vigente)!=null?'presupuesto_vigente':'');if(!k)return '';const x=num(a[k]),y=num(b[k]);if(!y)return '';const p=(x/y-1)*100;return '<div class="dt-sub" style="margin-top:4px"><b style="color:var(--pba)">'+(p>0?'▲ ':p<0?'▼ ':'■ ')+Math.abs(p).toFixed(1).replace('.',',')+'%</b> vs '+esc(b.anio)+' (nominal, sin ajustar por inflación)</div>'} function serieHtml(g,D,opc){
    const filas=g.map(r=>({p:String(r.periodo_referencia),v:num(r.valor),o:r.observaciones||''})).filter(x=>x.v!=null).sort((a,b)=>a.p.localeCompare(b.p));
    if(!filas.length)return '';
    const max=Math.max(...filas.map(x=>x.v)),r0=g[0],unidad=r0.unidad;
    const fv=v=>unidad==='ARS'?$$(v):v.toLocaleString('es-AR')+(unidad?' '+esc(unidad):'');
    const par=filas.find(x=>/parcial/i.test(x.o));const verNota=par&&(!opc||opc.siempre||!opc.vistas||!opc.vistas.has(par.o));if(par&&opc&&opc.vistas)opc.vistas.add(par.o);
    let h=`<div class="dt-card"${dtCat(r0)}><div class="dt-label">${esc(r0.indicador)}${badge(r0.estado_verificacion)}</div>`;
    filas.forEach(x=>{const p=/parcial/i.test(x.o);h+=`<div class="dt-rank"><span class="nom" style="width:64px">${esc(x.p)}${p?' *':''}</span><div class="bg"><div class="fill" style="width:${x.v/max*100}%${p?';opacity:.55':''}"></div></div><span class="m" style="width:130px">${fv(x.v)}</span></div>`});
    h+=`<div class="dt-sub" style="margin-top:6px">${r0.fuente_id?'Fuente: '+fuenteHtml(D.F,r0.fuente_id):''}${verNota?'<br>* '+esc(par.o):''}</div></div>`;
    return h;
  }
  async function render(){
    const cid=camActiva&&camActiva.id;
    panel.innerHTML='<div class="dt-nota">Cargando datos…</div>';
    let D;try{D=await cargarDatos()}catch(e){panel.innerHTML=`<div class="dt-nota">No se pudieron cargar los datos (${esc(e.message)}). Revisá que las pestañas sigan publicadas.</div>`;return}
    if(camActiva.id!==cid||vista!=='datos')return;
    let h='';
    // 1) Remuneración de la cámara
    const mias=D.rem.filter(r=>r.camara_id===cid).sort((a,b)=>String(b.periodo_referencia).localeCompare(String(a.periodo_referencia)));
    h+='<div class="dt-sec"><h3><svg class="ic" viewBox="0 0 24 24"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>Remuneración mensual de un legislador</h3>';
    if(!mias.length)h+='<div class="dt-nota">Todavía no hay datos de remuneración cargados para esta cámara.</div>';
    const enGrupo=new Set();h+=remGrupos(mias,D,enGrupo);mias.filter(r=>!enGrupo.has(r)).forEach(r=>{
      const m=num(r.monto);
      h+=`<div class="dt-card"><div class="dt-label">${esc(r.concepto)} · ${esc(r.tipo_monto)} · ${esc(r.periodicidad)}</div>
        <div class="dt-monto">${m==null?'No disponible':$$(m)}</div>
        <div class="dt-chips"><span class="dt-chip per">Período ${esc(r.periodo_referencia)}</span>${r.fuente_id?'<span class="dt-chip">Fuente: '+fuenteHtml(D.F,r.fuente_id)+'</span>':''}${badge(r.estado_verificacion)}</div>${r.observaciones?'<div class="dt-sub" style="margin-top:8px">'+esc(r.observaciones)+'</div>':''}</div>`;
    });
    // ranking
    const rk=D.rem.map(r=>({cid:r.camara_id,v:num(r.total_comparable),f:r.fuente_id,p:r.periodo_referencia})).filter(r=>r.v!=null).sort((a,b)=>b.v-a.v);
    if(rk.length&&jurActiva.id!=='NAC'){h+='<details class="dt-det"><summary>Ver ranking de remuneración</summary>';
      const max=rk[0].v,prom=rk.reduce((s,r)=>s+r.v,0)/rk.length;
      h+=`<div class="dt-nota" style="margin:14px 0 6px"><b>Ranking de remuneración</b> (${rk.length} cámaras con dato comparable, período ${esc(rk[0].p)}). Promedio simple: ${$$(prom)}. Fuente: ${fuenteHtml(D.F,rk[0].f)}</div>`;
      rk.forEach(r=>{h+=`<div class="dt-rank${r.cid===cid?' sel':''}"><span class="nom" title="${esc(etiquetaCamara(r.cid))}">${esc(etiquetaCamara(r.cid))}</span><div class="bg"><div class="fill" style="width:${r.v/max*100}%"></div></div><span class="m">${$$(r.v)}</span></div>`});h+='</details>';
    }
    h+='</div>';
    // 2) Presupuesto
    const pr=D.pre.filter(r=>r.camara_id===cid).sort((a,b)=>String(b.anio).localeCompare(String(a.anio)));
    h+='<div class="dt-sec"><h3><svg class="ic" viewBox="0 0 24 24"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>Presupuesto de la cámara</h3>';
    if(!pr.length)h+='<div class="dt-nota">Todavía no hay datos de presupuesto cargados para esta cámara.</div>';
    pr.forEach((r,idx)=>{if(idx===1)h+='<details class="dt-plegado"><summary>Ver presupuestos de años anteriores ('+(pr.length-1)+')</summary>';
      const ap=num(r.presupuesto_aprobado),vi=num(r.presupuesto_vigente),ej=num(r.presupuesto_ejecutado),pe=num(r.gastos_personal);
      const base=ap!=null?ap:vi;
      h+=`<div class="dt-card"><div class="dt-label">Presupuesto ${ap!=null?'aprobado':'vigente'} ${esc(r.anio)}${badge(r.estado_verificacion)}</div><div class="dt-monto">${$$(base)}</div>${idx===0?varPre(pr):''}`;
      if(pe!=null&&base){
        const p1=pe/base*100;
        h+=`<div class="dt-bar"><span style="width:${p1}%;background:#1d4ed8"></span><span style="width:${100-p1}%;background:#cbd5e1"></span></div>
          <div class="dt-leg"><span><i style="background:#1d4ed8"></i>Personal: ${$$(pe)} (${p1.toFixed(0)}%)</span><span><i style="background:#cbd5e1"></i>Otros rubros: ${$$(base-pe)} (${(100-p1).toFixed(0)}%)</span></div>`;
      }
      if(ej!=null&&(vi||ap)){const b2=vi||ap;h+=`<div class="dt-sub" style="margin-top:8px">Ejecutado: ${$$(ej)} (${(ej/b2*100).toFixed(1)}% del ${vi?'vigente':'aprobado'})</div>`}
      h+=`<div class="dt-sub" style="margin-top:6px">${r.fecha_corte?'Fecha de corte: '+esc(fecha(r.fecha_corte))+' · ':''}${r.fuente_id?'Fuente: '+fuenteHtml(D.F,r.fuente_id):''}</div></div>`;if(pr.length>1&&idx===pr.length-1)h+='</details>';
    });
    h+='</div>';
    if(DATOS_URLS.tra){
      const trAll0=D.tra.filter(r=>r.camara_id===cid),apilUsadas=new Set(),apilHtml=apiladas(trAll0,D,apilUsadas),trAll=trAll0.filter(r=>!apilUsadas.has(r));
      const grupos={};trAll.forEach(r=>{(grupos[r.indicador]=grupos[r.indicador]||[]).push(r)});
      const series=Object.values(grupos).filter(g=>new Set(g.map(r=>r.periodo_referencia)).size>=3);
      const nomSeries=new Set(series.map(g=>g[0].indicador));
      const tr=trAll.filter(r=>!nomSeries.has(r.indicador));
      h+='<div class="dt-sec"><h3'+((!tr.length&&!series.length&&!apilHtml)?' style="display:inline;margin-right:8px"':'')+'><svg class="ic" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>Transparencia</h3>';const resum=resumenAnual(series,D),vistas=new Set(),esTr=g=>/tramo/i.test(g[0].unidad||''),sT=series.filter(esTr);h+=resum.html;if(series.length)h+='<div class="dt-viajes">'+series.filter(g=>!esTr(g)&&!resum.usados.has(g)).map(g=>serieHtml(g,D,{vistas})).join('')+(sT.length?'<details class="dt-plegado"><summary>Ver tramos aéreos ('+sT.length+')</summary>'+sT.map(g=>serieHtml(g,D,{siempre:true})).join('')+'</details>':'')+'</div>';
      if(!tr.length&&!series.length&&!apilHtml)h+='<span class="dt-nota">Sin indicadores disponibles para esta cámara.</span>';
      h+=apilHtml;const enTr=new Set();h+=sumaGrupos(tr,D,enTr);h+=trGrupos2(tr.filter(r=>!enTr.has(r)),D,enTr);tr.filter(r=>!enTr.has(r)).forEach(r=>{
        const v=num(r.valor);
        const txt=v==null?esc(r.valor||'—'):(r.unidad==='ARS'?$$(v):v.toLocaleString('es-AR')+(r.unidad?' '+esc(r.unidad):''));
        h+=`<div class="dt-card"${dtCat(r)}><div class="dt-label">${esc(r.indicador)}${badge(r.estado_verificacion)}</div><div class="dt-monto" style="font-size:22px">${txt}</div><div class="dt-sub">${r.periodo_referencia?'Período: '+esc(r.periodo_referencia):''}${r.fuente_id?' · Fuente: '+fuenteHtml(D.F,r.fuente_id):''}${r.observaciones?'<br>'+esc(r.observaciones):''}</div></div>`;
      });
      h+='</div>';
    }
    h+='<div class="dt-nota">Cada monto indica su concepto, tipo (bruto o neto), período y fuente. No se comparan cifras de conceptos o períodos distintos.</div>';
    panel.innerHTML=h;
  }

  const orig=window.setVista;
  window.setVista=function(v,forzar){
    if(v==='datos'){
      vista='datos';
      document.querySelectorAll('#vbtns button').forEach(b=>b.classList.toggle('active',b.dataset.v==='datos'));
      ['vHemi','vMapa','vLista'].forEach(id=>$(id).hidden=true);
      $('leyenda').style.display='none';
      ['lblVer','lblBusca','lblDist'].forEach(id=>$(id).hidden=true);
      panel.hidden=false;render();return;
    }
    panel.hidden=true;return orig(v,forzar);
  };
})();
