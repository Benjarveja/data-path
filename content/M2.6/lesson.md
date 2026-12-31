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

Este ejemplo escribe un CSV. `DictWriter` recibe filas como diccionarios; `writer` las recibe como listas:

```python
import csv

with open("resumen.csv", "w", encoding="utf-8", newline="") as f:
    escritor = csv.DictWriter(f, fieldnames=["sucursal", "total"])
    escritor.writeheader()                                  # la fila de títulos
    escritor.writerow({"sucursal": "talca", "total": 350})  # una fila

with open("detalle.csv", "w", encoding="utf-8", newline="") as f:
    escritor = csv.writer(f)
    escritor.writerow(["sucursal", "total"])                 # una fila
    escritor.writerows([["talca", 350], ["rancagua", 550]])  # varias de una vez
```

`fieldnames` dice qué columnas hay y en qué orden.

## JSON

```python
import json

with open("config.json", encoding="utf-8") as f:
    datos = json.load(f)

texto = json.dumps(datos, ensure_ascii=False, indent=2)
```

`ensure_ascii=False` conserva las tildes legibles.

`json.load` lee desde un archivo abierto y `json.loads` (con **s**, de *string*) convierte un texto que ya tienes:

```python
import json
from pathlib import Path

texto = Path("config.json").read_text(encoding="utf-8")  # todo el archivo como texto
datos = json.loads(texto)

with open("copia.json", "w", encoding="utf-8") as f:
    f.write(texto)                                       # escribe un texto tal cual
```

Para crear una carpeta antes de escribir en ella:

```python
from pathlib import Path

Path("salida/reportes").mkdir(parents=True, exist_ok=True)
```

`parents=True` crea también las carpetas intermedias y `exist_ok=True` evita el error si ya existe. Así el programa se puede ejecutar dos veces.

## Ordenar con un criterio propio

`sorted` sabe ordenar números y textos, pero no sabe qué mirar en un diccionario. Se lo dices con `key`:

```python
ventas = [{"sucursal": "talca", "monto": 350}, {"sucursal": "rancagua", "monto": 550}]
ordenadas = sorted(ventas, key=lambda v: v["monto"], reverse=True)
print(ordenadas[0]["sucursal"])    # rancagua
```

`lambda v: v["monto"]` es una función corta y sin nombre: recibe `v` y entrega su monto. `sorted` la llama con cada elemento y ordena según lo que devuelve. Para ordenar por dos cosas, la función entrega una tupla: `key=lambda v: (v["sucursal"], v["monto"])`.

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
