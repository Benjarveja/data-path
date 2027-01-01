Antes de este módulo necesitas M2.3 (listas y diccionarios), M2.4 (funciones e `import`) y M2.6 (excepciones). De M0.5 sirve recordar qué es una ruta y qué es una codificación.

## Por qué importa

Cada mañana, las sucursales del banco dejan en una carpeta un archivo con las operaciones del día anterior. Uno llega de un sistema antiguo que no escribe las tildes como los demás. Otro trae nombres con comas dentro. Y el de la casa matriz pesa 2 GB.

Tu programa tiene que leerlos todos, limpiarlos y entregar uno solo, sin perder filas, sin romper los nombres y sin quedarse sin memoria. Hasta ahora tus datos estaban escritos dentro del código y desaparecían al terminar el programa. Desde este módulo vienen de archivos y quedan en archivos.

## Qué vas a lograr

- Leer y escribir archivos de texto sin perder datos.
- Trabajar con rutas y carpetas usando **pathlib**.
- Leer y escribir **CSV** y **JSON**.
- Distinguir `str` de `bytes` y resolver problemas de **codificación**.
- Procesar archivos grandes por partes.

En la app, cada vez que ejecutas empiezas con una carpeta limpia, que solo trae los archivos del ejemplo o del ejercicio. Lo que tu programa escribe ahí se borra en la ejecución siguiente.

## 1. Escribir y leer un archivo

### El problema

El programa calculó el total del día. Cuando termina, ese total se pierde.

### La idea

`open` abre un archivo y entrega un objeto para trabajar con él. Se usa dentro de un bloque `with`:

```python
with open("cierre.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Fecha: 2027-01-04\n")
    archivo.write("Total: 23990\n")

with open("cierre.txt", encoding="utf-8") as archivo:
    contenido = archivo.read()

print(repr(contenido))
```

Salida:

```text
'Fecha: 2027-01-04\nTotal: 23990\n'
```

| Pieza | Qué dice |
| --- | --- |
| `"cierre.txt"` | La ruta del archivo |
| `"w"` | Modo: abrir para escribir |
| `encoding="utf-8"` | Cómo convertir las letras en bytes |
| `as archivo` | El nombre para usarlo dentro del bloque |
| `write` | Escribe el texto tal cual |
| `read` | Devuelve todo el contenido como texto |

`write` **no agrega el salto de línea**, a diferencia de `print`. Si quieres una línea aparte, escribe el `\n`.

### Por qué with

Un archivo abierto hay que **cerrarlo**. Lo que escribes puede quedar un rato en memoria, y al cerrar se asegura que llegue al disco. `with` lo cierra solo al terminar el bloque, incluso si adentro ocurre un error:

```python
try:
    with open("cierre.txt", "w", encoding="utf-8") as archivo:
        archivo.write("Total: ")
        archivo.write(23990)
except TypeError as error:
    print(error)
print("¿Cerrado?", archivo.closed)
```

Salida:

```text
write() argument must be str, not int
¿Cerrado? True
```

Es lo que lograrías con el `finally` de M2.6, pero sin tener que escribirlo. De paso se ve que `write` solo acepta texto: un número se convierte antes, con `str` o con una f-string.

### Los modos

| Modo | Para | Si ya existe | Si no existe |
| --- | --- | --- | --- |
| `"r"` (por defecto) | Leer | Lo lee | Error |
| `"w"` | Escribir | **Borra todo** | Lo crea |
| `"a"` | Agregar al final | Lo conserva | Lo crea |
| `"x"` | Crear uno nuevo | Error | Lo crea |

```python
with open("historial.txt", "w", encoding="utf-8") as archivo:
    archivo.write("carga 1\n")
with open("historial.txt", "a", encoding="utf-8") as archivo:
    archivo.write("carga 2\n")
with open("historial.txt", "w", encoding="utf-8") as archivo:
    archivo.write("carga 3\n")
with open("historial.txt", encoding="utf-8") as archivo:
    print(repr(archivo.read()))
```

Salida:

```text
'carga 3\n'
```

La tercera apertura, en modo `"w"`, borró las dos cargas anteriores. Cambia esa `"w"` por `"a"` y vuelve a ejecutar.

El modo `"x"` sirve cuando pisar un archivo sería grave, como un reporte ya entregado: si existe, lanza `FileExistsError` en vez de borrarlo.

### El error típico

```python
with open("ventas_marzo.txt", encoding="utf-8") as archivo:
    print(archivo.read())
```

Salida:

```text
FileNotFoundError: [Errno 44] No such file or directory: 'ventas_marzo.txt'
```

Significa que, **desde donde se está ejecutando el programa**, no hay nada en esa ruta. En tu computador el número de `Errno` será otro (2); el tipo y el resto del mensaje son iguales.

<!-- ejercicio M2.7-06 -->

<!-- ejercicio M2.7-07 -->

## 2. Leer línea por línea

### El problema

`read` trae el archivo completo de una vez. Con el de 2 GB de la casa matriz, la memoria puede no alcanzar.

### La idea

Un archivo abierto se puede recorrer con `for`: cada vuelta entrega una línea.

```text archivo=montos.txt
1500
900
15.000
700
```

```python
with open("montos.txt", encoding="utf-8") as archivo:
    for linea in archivo:
        print(repr(linea))
```

Salida:

```text
'1500\n'
'900\n'
'15.000\n'
'700'
```

Cada línea trae su `\n` al final. La última no, porque este archivo termina justo ahí. Por eso conviene limpiar con `strip`, que funciona en los dos casos:

```python
total = 0
with open("montos.txt", encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        texto = linea.strip()
        try:
            total += int(texto)
        except ValueError:
            print(f"Línea {numero} ilegible: {texto}")
print("Total:", total)
```

Salida:

```text
Línea 3 ilegible: 15.000
Total: 3100
```

En memoria hay **una línea a la vez**, tenga el archivo cuatro líneas o cuarenta millones:

```text
 archivo en el disco (2 GB)
 ┌────┬────┬────┬────┬────┐
 │ L1 │ L2 │ L3 │ L4 │ …  │
 └────┴────┴────┴────┴────┘
         ▲
   en memoria: una línea
```

### Leer la primera línea aparte

`readline` lee una sola línea y avanza. El `for` que venga después parte de la siguiente, lo que sirve para separar el encabezado:

```text archivo=saldos.txt
cuenta;saldo
CTA-1;5000
CTA-2;7000
```

```python
with open("saldos.txt", encoding="utf-8") as archivo:
    encabezado = archivo.readline().strip()
    print("Columnas:", encabezado)
    for linea in archivo:
        print("Fila:", linea.strip())
```

Salida:

```text
Columnas: cuenta;saldo
Fila: CTA-1;5000
Fila: CTA-2;7000
```

### El error típico: recorrer dos veces

El archivo recuerda hasta dónde se leyó. Una segunda lectura empieza donde terminó la primera, o sea al final. `splitlines` corta un texto en líneas y quita los saltos:

```python
with open("montos.txt", encoding="utf-8") as archivo:
    print("Primera:", len(archivo.read().splitlines()))
    print("Segunda:", len(archivo.read().splitlines()))
```

Salida:

```text
Primera: 4
Segunda: 0
```

No hay error: simplemente no queda nada. Para recorrer de nuevo, abre el archivo otra vez.

<!-- ejercicio M2.7-08 -->

<!-- ejercicio M2.7-05 -->

## 3. Rutas y carpetas con pathlib

### El problema

Los archivos llegan a una carpeta y no sabes cuántos son ni cómo se llaman todos. Además, armar rutas pegando textos con `"/"` termina en barras repetidas o faltantes.

### La idea

`Path`, del módulo `pathlib`, representa una ruta como un valor con sus propias operaciones:

```python
from pathlib import Path

ruta = Path("entradas") / "ventas_talca.csv"
print(ruta)
print("nombre:", ruta.name)
print("sin extensión:", ruta.stem)
print("extensión:", ruta.suffix)
print("carpeta:", ruta.parent)
```

Salida:

```text
entradas/ventas_talca.csv
nombre: ventas_talca.csv
sin extensión: ventas_talca
extensión: .csv
carpeta: entradas
```

Aquí `/` no divide: une partes de una ruta. En Windows se mostraría con `\`, y el mismo código funciona en los dos sistemas.

### Preguntar y crear

```python
from pathlib import Path

carpeta = Path("salida") / "reportes"
print("¿Existe?", carpeta.exists())
carpeta.mkdir(parents=True, exist_ok=True)
carpeta.mkdir(parents=True, exist_ok=True)
print("¿Existe?", carpeta.exists())

nota = carpeta / "resumen.txt"
nota.write_text("listo\n", encoding="utf-8")
texto = nota.read_text(encoding="utf-8")
print(texto.strip())
print(nota.stat().st_size, "bytes")
```

Salida:

```text
¿Existe? False
¿Existe? True
listo
6 bytes
```

| Operación | Qué hace |
| --- | --- |
| `exists()` | Dice si hay algo en esa ruta |
| `mkdir(...)` | Crea la carpeta |
| `parents=True` | Crea también las carpetas intermedias |
| `exist_ok=True` | No falla si ya existe |
| `write_text` | Abre, escribe y cierra |
| `read_text` | Abre, lee todo y cierra |
| `stat().st_size` | Tamaño en bytes |

Con `exist_ok=True` el programa se puede ejecutar dos veces sin fallar. `read_text` y `write_text` son cómodos para archivos pequeños; para recorrer línea por línea sigue usando `open`, que también acepta un `Path`.

### Buscar archivos

```text archivo=entradas/talca.csv
monto
100
```

```text archivo=entradas/rancagua.csv
monto
500
```

```text archivo=entradas/leeme.txt
No soy un CSV
```

```python
from pathlib import Path

carpeta = Path("entradas")
for ruta in sorted(carpeta.glob("*.csv")):
    print(ruta, "->", ruta.stem)
```

Salida:

```text
entradas/rancagua.csv -> rancagua
entradas/talca.csv -> talca
```

`glob` busca por un patrón donde `*` significa "cualquier texto". El orden en que entrega los archivos **no está garantizado**: envuélvelo en `sorted` si el orden importa, y en una carga casi siempre importa.

### El error típico: la ruta relativa

Una ruta relativa parte desde la carpeta **donde se ejecuta** el programa, no desde donde está guardado. Por eso un programa puede funcionar en tu terminal y fallar cuando otro sistema lo lanza de madrugada. En un programa guardado como archivo, `Path(__file__).parent` entrega la carpeta donde está el código, y desde ahí puedes armar rutas que no dependen de quién lo ejecute.

<!-- ejercicio M2.7-09 -->

<!-- ejercicio M2.7-10 -->

## 4. Leer CSV

### El problema

Un CSV es texto con valores separados por un signo. Cortarlo con `split(",")` falla apenas un valor trae una coma:

```python
linea = '1,"Soto, Ana",si'
print(linea.split(","))
```

Salida:

```text
['1', '"Soto', ' Ana"', 'si']
```

Salieron cuatro trozos en vez de tres, y el nombre quedó partido.

### La idea: el módulo csv

El módulo `csv` conoce las reglas: las comillas protegen las comas de adentro.

```text archivo=clientes.csv
id,nombre,activo
1,"Soto, Ana",si
2,Luis Pérez,no
```

```python
import csv

with open("clientes.csv", encoding="utf-8", newline="") as archivo:
    for fila in csv.reader(archivo):
        print(fila)
```

Salida:

```text
['id', 'nombre', 'activo']
['1', 'Soto, Ana', 'si']
['2', 'Luis Pérez', 'no']
```

`csv.reader` entrega cada fila como lista. `csv.DictReader` usa la primera fila como nombres y entrega cada fila como diccionario:

```python
import csv

with open("clientes.csv", encoding="utf-8", newline="") as archivo:
    lector = csv.DictReader(archivo)
    print(lector.fieldnames)
    for fila in lector:
        print(fila["nombre"], "->", fila["activo"])
```

Salida:

```text
['id', 'nombre', 'activo']
Soto, Ana -> si
Luis Pérez -> no
```

Prefiere `DictReader`: `fila["monto"]` se entiende al leerlo y sigue funcionando si mañana cambian el orden de las columnas.

El `newline=""` deja que el módulo `csv` maneje él mismo los finales de línea. Ponlo siempre que abras un CSV. Sin él, en Windows aparecen líneas en blanco al escribir.

### Todo llega como texto

```text archivo=ventas.csv
sucursal,monto
talca,900
rancagua,1000
```

```python
import csv

with open("ventas.csv", encoding="utf-8", newline="") as archivo:
    montos = [fila["monto"] for fila in csv.DictReader(archivo)]

print(montos)
print("Mayor como texto:", max(montos))
print("Mayor como número:", max(int(m) for m in montos))
```

Salida:

```text
['900', '1000']
Mayor como texto: 900
Mayor como número: 1000
```

Los textos se comparan letra por letra, y `"9"` va después de `"1"`. No hay ningún error que te avise: convierte los tipos apenas lees.

<!-- ejercicio M2.7-01 -->

<!-- ejercicio M2.7-19 -->

### Punto y coma, y puntos de miles

En Chile los decimales se escriben con coma, así que un computador configurado para el país suele separar las columnas con `;`. El separador se indica con `delimiter`:

```text archivo=banco.csv
cuenta;monto
CTA-1;15.000
CTA-2;8.990
```

```python
import csv

with open("banco.csv", encoding="utf-8", newline="") as archivo:
    for fila in csv.DictReader(archivo, delimiter=";"):
        monto = int(fila["monto"].replace(".", ""))
        print(fila["cuenta"], monto)
```

Salida:

```text
CTA-1 15000
CTA-2 8990
```

Quitar los puntos es correcto **solo si sabes** que en ese archivo el punto separa miles. En un archivo que usa el punto para los decimales, el mismo código multiplicaría los montos. Pregunta a quien entrega el archivo.

### El error típico

El nombre de la columna tiene que ser exacto, con sus espacios y mayúsculas:

```text archivo=raro.csv
cuenta, monto
CTA-1,500
```

```python
import csv

with open("raro.csv", encoding="utf-8", newline="") as archivo:
    lector = csv.DictReader(archivo)
    print(lector.fieldnames)
    for fila in lector:
        print(fila["monto"])
```

Salida:

```text
['cuenta', ' monto']
KeyError: 'monto'
```

El espacio después de la coma es parte del nombre. Ante un `KeyError` en un CSV, imprime primero `fieldnames`.

<!-- ejercicio M2.7-11 -->

## 5. Escribir CSV

### El problema

Tienes que entregar un archivo que otro sistema pueda leer. Si armas las líneas con f-strings, un nombre con coma vuelve a romper las columnas.

### La idea

`csv.writer` escribe listas y pone comillas solo donde hacen falta:

```python
import csv
from pathlib import Path

with open("resumen.csv", "w", encoding="utf-8", newline="") as archivo:
    escritor = csv.writer(archivo)
    escritor.writerow(["cliente", "total"])
    escritor.writerows([["Soto, Ana", 350], ["Luis Pérez", 550]])

ruta = Path("resumen.csv")
texto = ruta.read_text(encoding="utf-8")
print(texto)
```

Salida:

```text
cliente,total
"Soto, Ana",350
Luis Pérez,550
```

`writerow` escribe una fila y `writerows`, varias. Los números se convierten a texto solos.

Con diccionarios se usa `csv.DictWriter`:

```python
import csv
from pathlib import Path

filas = [
    {"sucursal": "talca", "total": 350},
    {"sucursal": "rancagua", "total": 550},
]
columnas = ["sucursal", "total"]

with open("resumen.csv", "w", encoding="utf-8", newline="") as archivo:
    escritor = csv.DictWriter(archivo, fieldnames=columnas, delimiter=";")
    escritor.writeheader()
    escritor.writerows(filas)

ruta = Path("resumen.csv")
texto = ruta.read_text(encoding="utf-8")
print(texto)
```

Salida:

```text
sucursal;total
talca;350
rancagua;550
```

`fieldnames` dice qué columnas hay y en qué orden. La fila de títulos no se escribe sola: la pide `writeheader`.

### El error típico

```python
import csv

with open("resumen.csv", "w", encoding="utf-8", newline="") as archivo:
    escritor = csv.DictWriter(archivo, fieldnames=["sucursal", "total"])
    escritor.writerow({"sucursal": "talca", "total": 350, "cajero": "ana"})
```

Salida:

```text
ValueError: dict contains fields not in fieldnames: 'cajero'
```

El diccionario trae una clave que no es columna. Agrégala a `fieldnames` o quítala del diccionario.

Al revés **no hay aviso**: si a un diccionario le falta una columna, se escribe un campo vacío. Y nunca abras en modo `"w"` el mismo archivo que estás leyendo: se vacía antes de que alcances a leerlo.

<!-- ejercicio M2.7-02 -->

<!-- ejercicio M2.7-12 -->

## 6. JSON

### El problema

CSV sirve para tablas. Una configuración o la respuesta de un servicio trae datos unos dentro de otros: listas dentro de diccionarios, y al revés.

### La idea

**JSON** es texto con una estructura muy parecida a los diccionarios y listas de Python:

```python
import json

texto = '{"sucursal": "talca", "activa": true, "cajas": [1, 2], "jefe": null}'
datos = json.loads(texto)
print(datos)
print(datos["cajas"][1])
```

Salida:

```text
{'sucursal': 'talca', 'activa': True, 'cajas': [1, 2], 'jefe': None}
2
```

| En JSON | En Python |
| --- | --- |
| objeto `{ }` | `dict` |
| arreglo `[ ]` | `list` |
| texto `"..."` | `str` |
| número | `int` o `float` |
| `true`, `false` | `True`, `False` |
| `null` | `None` |

### De Python a JSON

```python
import json

resumen = {"sucursal": "Ñuñoa", "total": 350, "cerrada": False}
print(json.dumps(resumen))
print(json.dumps(resumen, ensure_ascii=False, indent=2))
```

Salida:

```text
{"sucursal": "\u00d1u\u00f1oa", "total": 350, "cerrada": false}
{
  "sucursal": "Ñuñoa",
  "total": 350,
  "cerrada": false
}
```

Las dos formas son JSON válido. `ensure_ascii=False` deja las tildes y la ñ legibles, e `indent=2` ordena en líneas para que lo lea una persona.

### Con archivos

`loads` y `dumps` trabajan con textos (la `s` es de *string*). `load` y `dump` trabajan con archivos abiertos:

```python
import json

datos = {"filas": 3, "total": 850}
with open("resumen.json", "w", encoding="utf-8") as archivo:
    json.dump(datos, archivo)

with open("resumen.json", encoding="utf-8") as archivo:
    leido = json.load(archivo)

print(leido["total"] + 1)
```

Salida:

```text
851
```

A diferencia del CSV, los números vuelven como números.

### Lo que no sobrevive el viaje

```python
import json

original = {1: ("a", "b")}
vuelta = json.loads(json.dumps(original))
print(vuelta)
```

Salida:

```text
{'1': ['a', 'b']}
```

En JSON las claves son siempre texto y no existen las tuplas: volvieron `"1"` y una lista. Los conjuntos ni siquiera se pueden guardar:

```python
import json

json.dumps({"cuentas": {"CTA-1"}})
```

Salida:

```text
TypeError: Object of type set is not JSON serializable
```

Convierte antes, por ejemplo con `sorted`, que entrega una lista. Con las fechas pasa lo mismo: se guardan como texto.

### El error típico

```python
import json

json.loads('{"total": 350,}')
```

Salida:

```text
JSONDecodeError: Illegal trailing comma before end of object: line 1 column 14 (char 13)
```

JSON es más estricto que Python: comillas dobles, sin coma al final, `true` con minúscula. El mensaje dice la línea y la columna. `JSONDecodeError` es un tipo de `ValueError`; para atraparlo por su nombre se escribe `except json.JSONDecodeError`.

<!-- ejercicio M2.7-03 -->

<!-- ejercicio M2.7-13 -->

## 7. Texto y bytes

### El problema

Un sistema te entrega un archivo y en vez de `Año` lees `AÃ±o`. Para entender por qué, hay que mirar qué se guarda de verdad.

### La idea

Un archivo no guarda letras: guarda **bytes** (M0.2). La **codificación** es el acuerdo sobre qué bytes representan cada letra. Python tiene un tipo para cada cosa: `str` para texto y `bytes` para bytes.

```text
 texto (str)
   "Año"
    │ encode("utf-8")
    ▼
 41 C3 B1 6F    (bytes)
    │ decode("utf-8")
    ▼
   "Año"
```

```python
texto = "Año"
datos = texto.encode("utf-8")
print(texto, "->", len(texto), "caracteres")
print(datos, "->", len(datos), "bytes")
print(datos.decode("utf-8"))
```

Salida:

```text
Año -> 3 caracteres
b'A\xc3\xb1o' -> 4 bytes
Año
```

La `b` al comienzo indica que es `bytes`. Python muestra como letra los bytes que corresponden a letras simples y como `\x..` los demás. La `ñ` ocupa **dos** bytes en UTF-8: por eso 3 caracteres son 4 bytes.

Texto y bytes no se mezclan:

```python
print("Total: " + b"350")
```

Salida:

```text
TypeError: can only concatenate str (not "bytes") to str
```

### Leer los bytes

Con el modo `"rb"` (o con `read_bytes`) ves exactamente lo que hay en el disco, sin decodificar. Por eso ahí no se indica `encoding`:

```python
from pathlib import Path

Path("a.txt").write_text("sí\n", encoding="utf-8")
with open("a.txt", "rb") as archivo:
    print(archivo.read())
```

Salida:

```text
b's\xc3\xad\n'
```

Las fotos, los `.zip` y formatos como Parquet se leen así, porque no son texto.

### La codificación equivocada

Hay dos fallas distintas, y una es mucho peor que la otra:

```python
datos = "Año".encode("utf-8")
print(datos.decode("latin-1"))

antiguos = "Año".encode("latin-1")
print(antiguos)
print(antiguos.decode("utf-8"))
```

Salida:

```text
AÃ±o
b'A\xf1o'
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 1: invalid continuation byte
```

- **Leer UTF-8 como Latin-1** no da error: entrega texto malo (`AÃ±o`) que sigue su camino hasta la base de datos. Latin-1 acepta cualquier byte, así que **la falta de error no prueba nada**.
- **Leer Latin-1 como UTF-8** lanza `UnicodeDecodeError`. Es la falla buena, porque te avisa.

Existe una forma de silenciar el aviso, y casi nunca conviene:

```python
antiguos = "Año".encode("latin-1")
print(antiguos.decode("utf-8", errors="replace"))
```

Salida:

```text
A�o
```

El signo `�` reemplaza lo que no se entendió. Si guardas ese resultado, la `ñ` se perdió para siempre.

<!-- ejercicio M2.7-14 -->

## 8. Codificaciones en archivos reales

### El problema

No todos los archivos vienen en UTF-8, y el archivo no siempre lo dice.

### Las que vas a encontrar

| Nombre en Python | Dónde aparece |
| --- | --- |
| `utf-8` | Lo normal. Úsala para todo lo que escribas |
| `utf-8-sig` | UTF-8 con una marca invisible (BOM) al comienzo |
| `cp1252` | Sistemas y planillas antiguas en Windows |
| `latin-1` | Sistemas antiguos |

Indica siempre `encoding` al abrir texto. Si no lo haces, Python usa la que decida el equipo o su versión, y el mismo programa puede leer bien en tu computador y mal en otro.

### La marca BOM

En M2.6 viste un `\ufeff` pegado al comienzo de un texto. Algunas planillas lo agregan al guardar, y el nombre de la primera columna queda distinto:

```python
import csv
from pathlib import Path

Path("planilla.csv").write_text(
    "monto\n500\n", encoding="utf-8-sig")

for codificacion in ["utf-8", "utf-8-sig"]:
    with open("planilla.csv", encoding=codificacion, newline="") as archivo:
        lector = csv.DictReader(archivo)
        print(codificacion, lector.fieldnames)
```

Salida:

```text
utf-8 ['\ufeffmonto']
utf-8-sig ['monto']
```

`utf-8-sig` quita la marca si está, y lee igual los archivos que no la traen. Es una buena opción para leer CSV que vienen de planillas.

### Convertir a UTF-8

La solución de fondo es convertir una vez y trabajar siempre en UTF-8: se lee con la codificación original y se escribe con la nueva.

```python
from pathlib import Path

viejo = Path("viejo.csv")
nuevo = Path("nuevo.csv")
viejo.write_bytes(
    "nombre\nPeña\n".encode("cp1252"))

texto = viejo.read_text(encoding="cp1252")
nuevo.write_text(texto, encoding="utf-8")

print(viejo.read_bytes())
print(nuevo.read_bytes())
```

Salida:

```text
b'nombre\nPe\xf1a\n'
b'nombre\nPe\xc3\xb1a\n'
```

### Cuando no sabes cuál es

Primero, pregunta a quien genera el archivo. Si recibes mezclas y no puedes cambiar el origen, la estrategia habitual es intentar con la más estricta (UTF-8) y, si lanza `UnicodeDecodeError`, leer con la antigua. El orden importa: al revés, `cp1252` aceptaría un archivo UTF-8 sin quejarse y entregaría letras cambiadas.

<!-- ejercicio M2.7-04 -->

<!-- ejercicio M2.7-15 -->

## 9. Archivos grandes por partes

### El problema

Del archivo de 2 GB necesitas, en otro archivo, las transferencias de más de un millón.

### La idea: leer una fila, escribir una fila

Se tienen dos archivos abiertos a la vez, y nunca se junta todo en una lista:

```text archivo=movimientos.csv
id,monto
M1,500
M2,2500000
M3,800
M4,1200000
M5,90
```

```python
import csv

with open("movimientos.csv", encoding="utf-8", newline="") as origen:
    with open("grandes.csv", "w", encoding="utf-8", newline="") as destino:
        lector = csv.DictReader(origen)
        escritor = csv.DictWriter(destino, fieldnames=lector.fieldnames)
        escritor.writeheader()
        escritos = 0
        for fila in lector:
            if int(fila["monto"]) > 1000000:
                escritor.writerow(fila)
                escritos += 1

print("Filas escritas:", escritos)
```

Salida:

```text
Filas escritas: 2
```

La memoria que usa no depende del tamaño del archivo. En cambio, `list(lector)` o `read` cargan todo.

### Por lotes

Hay destinos que conviene alimentar en grupos, por ejemplo una base de datos que recibe mil filas por vez. Se junta un lote, se procesa cuando está lleno y **no se olvida el último, que queda incompleto**:

```python
lote = []
for numero in range(1, 8):
    lote.append(numero)
    if len(lote) == 3:
        print("Enviando", lote)
        lote = []
if lote:
    print("Enviando el resto", lote)
```

Salida:

```text
Enviando [1, 2, 3]
Enviando [4, 5, 6]
Enviando el resto [7]
```

```text
 1 2 3 │ 4 5 6 │ 7
 lote  │ lote  │ resto
```

El error típico es borrar el último `if`: la fila 7 desaparece sin ningún mensaje.

### Por trozos

Un archivo que no tiene líneas se lee de a una cantidad fija de bytes, hasta que no quede nada:

```python
from pathlib import Path

Path("datos.bin").write_bytes(b"x" * 2500)

with open("datos.bin", "rb") as archivo:
    while True:
        trozo = archivo.read(1000)
        if not trozo:
            break
        print(len(trozo))
```

Salida:

```text
1000
1000
500
```

### Archivos comprimidos

Los archivos grandes suelen llegar como `.csv.gz`. El módulo `gzip` los abre sin descomprimirlos antes en el disco. La `t` del modo significa texto:

```python
import gzip

with gzip.open("cargas.csv.gz", "wt", encoding="utf-8") as archivo:
    archivo.write(
        "id,monto\nM1,500\n")

with gzip.open("cargas.csv.gz", "rt", encoding="utf-8") as archivo:
    for linea in archivo:
        print(linea.strip())
```

Salida:

```text
id,monto
M1,500
```

<!-- ejercicio M2.7-16 -->

<!-- ejercicio M2.7-17 -->

## 10. Caso guiado: juntar las sucursales

Cada sucursal deja un CSV en `entradas`. Hay que producir un solo archivo, apartar lo que no sirve diciendo dónde está, y dejar un resumen.

```text archivo=entradas/rancagua.csv
cuenta,monto
CTA-1,15000
CTA-2,abc
```

```text archivo=entradas/talca.csv
cuenta,monto
CTA-3,8990
CTA-4,-20
CTA-5,700
```

```python
import csv
import json
from pathlib import Path

def leer_fila(fila):
    """Devuelve la fila limpia o lanza ValueError."""
    monto = int(fila["monto"])
    if monto <= 0:
        raise ValueError(f"monto no positivo: {monto}")
    return {"cuenta": fila["cuenta"].strip(), "monto": monto}

def juntar(carpeta, salida):
    resumen = {"cargadas": 0, "total": 0, "rechazadas": []}
    with open(salida, "w", encoding="utf-8", newline="") as destino:
        columnas = ["sucursal", "cuenta", "monto"]
        escritor = csv.DictWriter(destino, fieldnames=columnas)
        escritor.writeheader()
        entradas = Path(carpeta)
        for ruta in sorted(entradas.glob("*.csv")):
            with open(ruta, encoding="utf-8-sig", newline="") as origen:
                lector = csv.DictReader(origen)
                for numero, fila in enumerate(lector, start=2):
                    try:
                        limpia = leer_fila(fila)
                    except ValueError as error:
                        motivo = f"{ruta.name}, línea {numero}: {error}"
                        malas = resumen["rechazadas"]
                        malas.append(motivo)
                    else:
                        limpia["sucursal"] = ruta.stem
                        escritor.writerow(limpia)
                        resumen["cargadas"] += 1
                        resumen["total"] += limpia["monto"]
    return resumen

resumen = juntar("entradas", "consolidado.csv")
final = Path("consolidado.csv")
texto = final.read_text(encoding="utf-8")
print(texto)
print(json.dumps(resumen, ensure_ascii=False, indent=2))
```

Salida:

```text
sucursal,cuenta,monto
rancagua,CTA-1,15000
talca,CTA-3,8990
talca,CTA-5,700

{
  "cargadas": 3,
  "total": 24690,
  "rechazadas": [
    "rancagua.csv, línea 3: invalid literal for int() with base 10: 'abc'",
    "talca.csv, línea 3: monto no positivo: -20"
  ]
}
```

**Por qué está así:**

- La salida se escribe **fuera** de `entradas`. Si quedara adentro, la siguiente ejecución la leería como una sucursal más.
- `start=2` hace que el número coincida con el del archivo, porque la línea 1 es el encabezado.
- `DictWriter` ordena según `fieldnames`, así que no importa que `sucursal` se agregue al final del diccionario.
- `utf-8-sig` tolera la marca BOM de las planillas.
- El nombre del archivo aporta un dato (la sucursal) que no venía en las filas.
- Cada fila termina en el archivo o en `rechazadas`: nada se pierde en silencio.

<!-- ejercicio M2.7-18 -->

## Errores comunes

| Lo que ves o haces | Causa probable | Qué hacer |
| --- | --- | --- |
| El archivo quedó con una sola carga | Abriste en modo `"w"` | Usa `"a"` para agregar |
| `FileNotFoundError` | La ruta parte desde otra carpeta | Revisa desde dónde ejecutas |
| Las líneas salen pegadas | `write` no agrega `\n` | Escríbelo tú |
| La segunda lectura sale vacía | El archivo ya se recorrió | Ábrelo de nuevo |
| Un nombre quedó partido | Usaste `split(",")` | Usa el módulo `csv` |
| `"900"` resulta mayor que `"1000"` | Comparaste textos | Convierte con `int` |
| `KeyError` al leer un CSV | El nombre de columna no es exacto | Imprime `fieldnames` |
| Aparece `Ã±` | UTF-8 leído como Latin-1 | Indica `encoding="utf-8"` |
| `UnicodeDecodeError` | No está en UTF-8 | Averigua su codificación |
| `not JSON serializable` | Un conjunto o una fecha | Convierte a lista o texto |

## En una entrevista

<details>
<summary>¿Por qué usar <code>with</code> al abrir un archivo?</summary>

Porque garantiza que el archivo se cierre al salir del bloque, incluso si hay un error. Así lo escrito llega al disco y no quedan archivos abiertos.

</details>

<details>
<summary>¿Cómo procesas un archivo que no cabe en memoria?</summary>

Lo recorro por partes: línea por línea o en lotes, escribiendo el resultado a medida que avanzo, sin juntar todo en una lista. Y no me olvido del último lote incompleto.

</details>

<details>
<summary>¿Qué diferencia hay entre <code>str</code> y <code>bytes</code>?</summary>

`str` es texto, una secuencia de caracteres. `bytes` es lo que se guarda o se transmite. Se pasa de uno a otro con `encode` y `decode`, indicando la codificación.

</details>

<details>
<summary>Un nombre aparece como <code>PeÃ±a</code>. ¿Qué pasó?</summary>

Un texto en UTF-8 se leyó como Latin-1 o cp1252. Hay que leer el origen con la codificación correcta, no reemplazar letras una por una.

</details>

<details>
<summary>¿Cuándo usarías CSV y cuándo JSON?</summary>

CSV para tablas planas, porque es compacto y se procesa fila por fila. JSON cuando los datos vienen anidados o hay que conservar números y valores verdadero o falso.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Abrir y cerrar solo | `with open(ruta, encoding="utf-8") as f:` |
| Agregar sin borrar | `open(ruta, "a", ...)` |
| Línea por línea | `for linea in f:` |
| Unir rutas | `Path("a") / "b.csv"` |
| Buscar archivos | `sorted(carpeta.glob("*.csv"))` |
| Leer CSV | `csv.DictReader(f)` |
| Escribir CSV | `csv.DictWriter(f, fieldnames=...)` |
| JSON desde un archivo | `json.load(f)` |
| JSON desde un texto | `json.loads(texto)` |
| Texto a bytes | `texto.encode("utf-8")` |
| CSV con marca BOM | `encoding="utf-8-sig"` |
| Comprimido | `gzip.open(ruta, "rt", ...)` |

## Para profundizar

- Tutorial oficial, leer y escribir archivos: https://docs.python.org/es/3/tutorial/inputoutput.html
- El módulo `csv`: https://docs.python.org/es/3/library/csv.html
- El módulo `json`: https://docs.python.org/es/3/library/json.html
- `pathlib`: https://docs.python.org/es/3/library/pathlib.html
- La documentación en español está traducida solo en parte: algunas páginas mezclan español e inglés.
- Lo que este módulo **no** cubre: Excel y Parquet, XML y JSON Lines (etapa 3), pandas y Polars (M3.5), fechas y dinero con decimales (M3.8), escribir tus propios generadores (M2.18) y leer archivos desde la nube (etapa 8).
