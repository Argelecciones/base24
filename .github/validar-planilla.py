import csv, os, sys
REQ = {
    '1658111778': (['mandato_id','camara_id','bloque_id','distrito_id','estado_mandato'], 800),
    '1564269952': (['bloque_id','camara_id','nombre_bloque','color_hex'], 80),
    '1766303089': (['camara_id','jurisdiccion_id','total_bancas'], 30),
    '1027946989': (['distrito_id','camara_id','nombre_distrito'], 50),
    '479450843':  (['remuneracion_id','camara_id','concepto','monto'], 20),
    '1972494966': (['presupuesto_id','camara_id','anio'], 3),
    '1405292426': (['fuente_id','nombre_fuente','url'], 10),
    '313540980':  (['indicador_id','camara_id','indicador','valor'], 10),
    '502092396':  (['clave','valor'], 1),
}
def leer(ruta):
    with open(ruta, encoding='utf-8-sig', newline='') as f:
        filas = list(csv.reader(f))
    cab = [c.strip() for c in filas[0]] if filas else []
    datos = [r for r in filas[1:] if any(c.strip() for c in r)]
    return cab, datos
ok = True
for g, (cols, minimo) in REQ.items():
    cab, datos = leer(f'tmp/{g}.csv')
    falta = [c for c in cols if c not in cab]
    if falta or len(datos) < minimo:
        print(g, 'inválido: faltan columnas', falta, '| filas', len(datos), '(mínimo', minimo, ')')
        ok = False
        continue
    ant = f'data/planilla/{g}.csv'
    if os.path.exists(ant):
        n = len(leer(ant)[1])
        if n and len(datos) < 0.9 * n:
            print(g, 'bajó más de 10%:', n, '->', len(datos))
            ok = False
if not ok:
    sys.exit(1)
print('Planilla validada')
