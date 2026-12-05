# Base 24

Herramienta de consulta y visualización del Poder Legislativo argentino: las 24 jurisdicciones (23 provincias y la Ciudad de Buenos Aires) y el Congreso Nacional. Proyecto de [@ArgElecciones](https://x.com/argelecciones).

**Sitio:** https://argelecciones.github.io/base24/

Muestra, para cada cámara: hemiciclo por bloque, listado de legisladores con mandato vigente, mapa por distrito electoral (donde corresponde) y un panel de costos y transparencia (remuneración, presupuesto, indicadores).

## Cómo funciona
- Los datos se cargan en una planilla de Google Sheets (pestañas JURISDICCIONES, CÁMARAS, DISTRITOS, REPRESENTACIÓN, BLOQUES, LEGISLADORES, HISTÓRICO, REMUNERACIONES, PRESUPUESTOS, TRANSPARENCIA, FUENTES, INFO, LISTAS y CONTROL).
- Las pestañas se publican como CSV. Una acción de GitHub las descarga cada hora, las valida y guarda una copia en `data/planilla/`; la página lee esa copia y, si no está disponible, vuelve a pedirla a Google.
- El Congreso Nacional se lee de [ArgentinaDatos](https://argentinadatos.com/): otra acción guarda una copia en `data/` cada 3 horas, para no consultar la API en cada visita.
- No necesita servidor, compilación ni dependencias: son archivos estáticos publicados con GitHub Pages.

## Archivos
- `index.html`: la página principal.
- `arches.js`: disposición de las bancas del hemiciclo.
- `respaldo.js`: lee la planilla desde la copia guardada en `data/planilla/`.
- `panel-datos.js`, `acerca.js`, `actualizacion.js`, `enlaces.js`, `mapa-nacion.js`, `descarga-imagen.js`, `banderas.js`, `mejoras-ui.js`: módulos que se suman a la página.
- `banderas/`: banderas de las jurisdicciones, recortadas en círculo.
- `data/`: copias guardadas automáticamente (Congreso Nacional y planilla). No se editan a mano.
- `.github/`: acciones de actualización y validación.
- `*.geojson`: límites de provincias, departamentos, secciones, circuitos y municipios (geometrías simplificadas).

## Datos de cada legislador
Cada fila de la planilla es un mandato. Solo se muestran los mandatos con estado `Vigente`. Cada dato indica su fuente y su estado de verificación. Ver la ventana «Acerca de» de la página.

## Mantenimiento
- Los cambios en la planilla llegan a la página con una demora de hasta una hora. Para verlos al instante: pestaña Actions → «Respaldo de la planilla» → Run workflow.
- Si una validación falla (columnas faltantes o pérdida de más del 10 % de filas), la copia anterior se conserva.
- Si GitHub pausa las acciones por inactividad, se reactivan desde la pestaña Actions.

## Licencias
- **Código:** GPL v2 (ver `LICENSE.md`). El hemiciclo usa una adaptación de [Arches](https://github.com/elexnuk/arches), distribuida bajo esa licencia.
- **Datos propios:** CC BY-SA 4.0 (ver `LICENCIA-DATOS.md`).
- Los datos, mapas, banderas e iconos de terceros conservan su licencia original.

## Créditos
IGN y CONAE (límites de departamentos) · Datos Abiertos de la Provincia de Buenos Aires · Misionero~commonswiki, Wikimedia Commons (circuitos de Río Negro, CC BY-SA 3.0) · Wikimedia Commons (banderas; autores y licencias en «Acerca de») · ArgentinaDatos · DataCP · Ruido, Reverso, Chequeado y AFP · Fundación Libertad · Lucide (iconos, licencia ISC) · legislaturas, ministerios y portales de transparencia de cada jurisdicción · Arches (David Richfield, Mathis Rade, Ranjith Siji y Ambady Anand S.).
