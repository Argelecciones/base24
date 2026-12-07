import hashlib, json, os, sys, time, urllib.request
from datetime import datetime, timezone
from urllib.parse import urlparse

HOY = datetime.now(timezone.utc).strftime('%Y-%m-%d')
CARPETA = 'data/fotos'
UA = 'Base24-ArgElecciones (https://argelecciones.github.io/base24/)'
MAX_BYTES = 2_000_000
EXTS = ('.jpg', '.jpeg', '.png', '.gif', '.webp')

def vigente_dip(x):
    fin = ((x.get('periodoMandato') or {}).get('fin') or '')[:10]
    cese = (x.get('ceseFecha') or '')[:10]
    return (not fin or fin >= HOY) and not (cese and cese < HOY)

def vigente_sen(s):
    fin = (((s.get('periodoReal') or {}).get('fin')) or ((s.get('periodoLegal') or {}).get('fin')) or '')[:10]
    return not fin or fin >= HOY

def extension(url):
    e = os.path.splitext(urlparse(url).path)[1].lower()
    return e if e in EXTS else '.jpg'

os.makedirs(CARPETA, exist_ok=True)
usadas, nuevas, fallidas, total = set(), 0, 0, 0
for nombre, vigente in (('diputados', vigente_dip), ('senadores', vigente_sen)):
    ruta = f'data/{nombre}.json'
    with open(ruta, encoding='utf-8') as f:
        lista = json.load(f)
    for x in lista:
        url = x.get('foto')
        if not url or not vigente(x):
            continue
        if url.startswith(CARPETA + '/'):
            if os.path.exists(url):
                usadas.add(os.path.basename(url))
                total += 1
            continue
        if not url.startswith('http'):
            continue
        total += 1
        archivo = hashlib.sha1(url.encode()).hexdigest()[:12] + extension(url)
        destino = f'{CARPETA}/{archivo}'
        if not os.path.exists(destino):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=20) as r:
                    if not r.headers.get_content_type().startswith('image/'):
                        raise ValueError('no es una imagen')
                    cuerpo = r.read(MAX_BYTES + 1)
                if len(cuerpo) > MAX_BYTES or len(cuerpo) < 200:
                    raise ValueError('tamaño inesperado')
                with open(destino, 'wb') as g:
                    g.write(cuerpo)
                nuevas += 1
                time.sleep(0.4)
            except Exception as e:
                print('No se pudo bajar', url, '->', e)
                fallidas += 1
                continue
        usadas.add(archivo)
        x['foto'] = destino
    with open(ruta, 'w', encoding='utf-8') as f:
        json.dump(lista, f, ensure_ascii=False)

borradas = 0
for archivo in os.listdir(CARPETA):
    if total and archivo not in usadas:
        os.remove(os.path.join(CARPETA, archivo))
        borradas += 1
peso = sum(os.path.getsize(os.path.join(CARPETA, a)) for a in os.listdir(CARPETA)) / 1e6
print(f'Fotos: {total} vigentes | nuevas {nuevas} | fallidas {fallidas} | borradas {borradas} | peso total {peso:.1f} MB')
