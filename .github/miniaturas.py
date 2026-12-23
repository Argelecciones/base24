import os
from PIL import Image

ORIGEN = 'data/fotos'
DESTINO = 'data/fotos-mini'
LADO = 64

os.makedirs(DESTINO, exist_ok=True)
nuevas = fallidas = borradas = 0
esperadas = set()
for archivo in sorted(os.listdir(ORIGEN)):
    base, ext = os.path.splitext(archivo)
    if ext.lower() not in ('.jpg', '.jpeg', '.png', '.gif', '.webp'):
        continue
    mini = base + '.webp'
    esperadas.add(mini)
    destino = os.path.join(DESTINO, mini)
    if os.path.exists(destino):
        continue
    try:
        with Image.open(os.path.join(ORIGEN, archivo)) as im:
            im = im.convert('RGB')
            w, h = im.size
            lado = min(w, h)
            izq = (w - lado) // 2
            arriba = 0 if h > w else (h - lado) // 2
            im = im.crop((izq, arriba, izq + lado, arriba + lado)).resize((LADO, LADO), Image.LANCZOS)
            im.save(destino, 'WEBP', quality=80, method=6)
        nuevas += 1
    except Exception as e:
        print('No se pudo reducir', archivo, '->', e)
        fallidas += 1

for archivo in os.listdir(DESTINO):
    if archivo not in esperadas:
        os.remove(os.path.join(DESTINO, archivo))
        borradas += 1

peso = sum(os.path.getsize(os.path.join(DESTINO, a)) for a in os.listdir(DESTINO)) / 1e6
print(f'Miniaturas: {len(esperadas)} | nuevas {nuevas} | fallidas {fallidas} | borradas {borradas} | peso total {peso:.2f} MB')
