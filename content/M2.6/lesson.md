## Qué vas a lograr

- Leer y escribir archivos de texto, CSV y JSON.
- Manejar codificaciones.
- Procesar archivos grandes por partes.

## Abrir archivos

```python
with open("ventas.txt", encoding="utf-8") as archivo:
    contenido = archivo.read()
```

`with` cierra el archivo **aunque haya un error**. Indica siempre `encoding`.

| Modo | Efecto |
| --- | --- |
| `"r"` | leer (por defecto) |
| `"w"` | escribir, **borrando** lo anterior |
| `"a"` | agregar al final |

## pathlib

```python
from pathlib import Path

carpeta = Path("datos")
for ruta in carpeta.glob("*.csv"):
    print(ruta.name, ruta.stat().st_size)
(carpeta / "resumen.txt").write_text("listo", encoding="utf-8")
```

## CSV

No uses `split(",")`: un campo puede contener comas entre comillas. Usa el módulo `csv`:

```python
import csv

with open("ventas.csv", encoding="utf-8", newline="") as f:
    for fila in csv.DictReader(f):
        print(fila["sucursal"], int(fila["monto"]))
```

Todo llega como **texto**: convierte los tipos tú. Para escribir, `csv.DictWriter` con `writeheader()`.

## JSON

```python
import json

with open("config.json", encoding="utf-8") as f:
    datos = json.load(f)

texto = json.dumps(datos, ensure_ascii=False, indent=2)
```

`ensure_ascii=False` conserva las tildes legibles.

## Archivos grandes

Recorrer el archivo línea a línea usa poca memoria:

```python
total = 0
with open("enorme.csv", encoding="utf-8", newline="") as f:
    for fila in csv.DictReader(f):
        total += int(fila["monto"])
```

`read()` o `list(f)` cargan todo en memoria.

## Codificaciones

Si aparece `UnicodeDecodeError`, el archivo no está en UTF-8: prueba `latin-1` o `cp1252` y **guárdalo** en UTF-8. `utf-8-sig` quita la marca invisible (BOM) que agregan algunas planillas al comienzo.

## Errores comunes

- Abrir en modo `"w"` un archivo que querías conservar.
- Olvidar `newline=""` con `csv` (aparecen líneas en blanco en Windows).
- Comparar montos como texto: `"900" > "1000"`.

## Para profundizar

- https://docs.python.org/es/3/library/csv.html
