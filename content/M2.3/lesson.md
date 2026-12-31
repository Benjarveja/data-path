Antes de este módulo necesitas M2.2: variables, tipos, `if`, `for` y `while`.

## Por qué importa

Es tu primera semana en el banco. Al cierre del día, las sucursales envían sus transacciones y te preguntan:

- ¿Cuánto movió cada sucursal?
- ¿Hay operaciones repetidas?
- ¿Qué clientes aparecen en un sistema y faltan en otro?

Con lo que sabes hasta ahora necesitarías una variable por cada transacción. Las **estructuras de datos** permiten guardar muchos valores bajo un solo nombre. Elegir la correcta cambia cuánto código escribes y también si un proceso tarda segundos u horas.

## Qué vas a lograr

- Usar **listas**, **tuplas**, **diccionarios** y **conjuntos**, y saber cuándo conviene cada uno.
- **Acumular por clave**: sumar, contar y agrupar por categoría sin ninguna librería.
- Escribir **comprensiones** y reconocer cuándo no usarlas.
- Leer los errores más comunes de estas estructuras.

## 1. Listas: muchos valores en orden

### El problema

```python
venta_1 = 1500
venta_2 = 300
venta_3 = 4200
print(venta_1 + venta_2 + venta_3)
```

Salida:

```text
6000
```

Con tres ventas funciona. Con tres mil no, y además no sabes de antemano cuántas van a llegar. Una **lista** guarda una secuencia de valores, en orden, bajo un solo nombre:

```python
ventas = [1500, 300, 4200]
print(ventas)
print(len(ventas))
print(sum(ventas))
```

Salida:

```text
[1500, 300, 4200]
3
6000
```

Los corchetes crean la lista y las comas separan los elementos. `len` dice cuántos hay y `sum` los suma. Lo importante es que las dos últimas líneas **no cambian** si la lista tiene tres ventas o tres millones.

También vienen con Python `max` y `min`, que entregan el mayor y el menor:

```python
ventas = [1500, 300, 4200]
print(max(ventas))
print(min(ventas))
```

Salida:

```text
4200
300
```

<!-- ejercicio M2.3-01 -->

### Posiciones

Cada elemento tiene una **posición** (o índice), que empieza en 0:

```text
posición    0     1     2     3
         ┌─────┬─────┬─────┬─────┐
ventas   │1500 │ 300 │4200 │ 900 │
         └─────┴─────┴─────┴─────┘
al revés   -4    -3    -2    -1
```

```python
ventas = [1500, 300, 4200, 900]
print(ventas[0])
print(ventas[2])
print(ventas[-1])
```

Salida:

```text
1500
4200
900
```

¿Por qué desde 0? Piensa en la posición como **cuántos pasos hay que avanzar desde el inicio**. Para llegar al primero no avanzas ninguno.

Los números negativos cuentan desde el final: `ventas[-1]` es el último, sin importar cuántos haya.

Si pides una posición que no existe, el programa se detiene:

```python
ventas = [1500, 300, 4200, 900]
print(ventas[4])
```

Salida:

```text
IndexError: list index out of range
```

Se lee "índice fuera de rango". Hay cuatro elementos, así que las posiciones válidas van de 0 a 3.

### Porciones

Para sacar un tramo se escribe `lista[desde:hasta]`:

```python
ventas = [1500, 300, 4200, 900]
print(ventas[1:3])
print(ventas[:2])
print(ventas[2:])
```

Salida:

```text
[300, 4200]
[1500, 300]
[4200, 900]
```

La posición `hasta` **no se incluye**, igual que en `range`. Parece extraño, pero tiene una ventaja: `ventas[:2]` y `ventas[2:]` parten la lista en dos sin repetir ni perder elementos. Así se divide un archivo grande en lotes.

<!-- ejercicio M2.3-07 -->

### Modificar una lista

```python
pendientes = ["TX-01", "TX-02"]
pendientes.append("TX-03")      # agrega al final
pendientes.insert(0, "TX-00")   # agrega en la posición 0
pendientes.remove("TX-02")      # quita ese valor
ultimo = pendientes.pop()       # saca el último y lo entrega
print(pendientes)
print(ultimo)
```

Salida:

```text
['TX-00', 'TX-01']
TX-03
```

Sigue la lista línea por línea:

| Después de | La lista es |
| --- | --- |
| crearla | `TX-01, TX-02` |
| `append` | `TX-01, TX-02, TX-03` |
| `insert` | `TX-00, TX-01, TX-02, TX-03` |
| `remove` | `TX-00, TX-01, TX-03` |
| `pop` | `TX-00, TX-01` |

El punto en `pendientes.append(...)` significa "pídele a esta lista que haga esto". Esas acciones propias de un valor se llaman **métodos**.

Agregar al final es barato. Insertar al principio obliga a correr todos los demás elementos un puesto, y con listas grandes se nota.

<!-- ejercicio M2.3-08 -->

### Ordenar: `sorted` no es lo mismo que `sort`

```python
montos = [1500, 300, 4200]
ordenados = sorted(montos)
print(ordenados)
print(montos)

resultado = montos.sort()
print(montos)
print(resultado)
```

Salida:

```text
[300, 1500, 4200]
[1500, 300, 4200]
[300, 1500, 4200]
None
```

- `sorted(montos)` crea una **lista nueva** y deja la original intacta.
- `montos.sort()` **cambia la lista** y entrega `None`.

Que `sort` entregue `None` es a propósito: recuerda que modificó la original. El error clásico es escribir `montos = montos.sort()` y quedarse sin datos. En datos conviene `sorted`, porque conservar la entrada permite comparar antes y después.

Para ordenar de mayor a menor: `sorted(montos, reverse=True)`.

<!-- ejercicio M2.3-09 -->

### Recorrer

```python
ventas = [1500, 300, 4200]
for monto in ventas:
    print("Venta de", monto)
```

Salida:

```text
Venta de 1500
Venta de 300
Venta de 4200
```

En cada vuelta, `monto` toma el siguiente elemento. No necesitas manejar posiciones.

Cuando **sí** necesitas la posición, usa `enumerate`:

```python
ventas = [1500, 300, 4200]
for fila, monto in enumerate(ventas, start=1):
    print(f"Fila {fila}: {monto}")
```

Salida:

```text
Fila 1: 1500
Fila 2: 300
Fila 3: 4200
```

`enumerate` entrega en cada vuelta un número y el elemento. `start=1` hace que cuente como una persona. Sirve para informar en qué fila de un archivo está un problema.

<!-- ejercicio M2.3-19 -->

### La trampa: dos nombres para la misma lista

```python
original = [1500, 300]
alias = original
copia = original.copy()

alias.append(4200)
print(original)
print(copia)
```

Salida:

```text
[1500, 300, 4200]
[1500, 300]
```

`alias = original` **no copia** la lista: le pone un segundo nombre.

```text
original ──┐
           ├──► [1500, 300, 4200]
alias ─────┘

copia ────────► [1500, 300]
```

Python lo hace así porque copiar una lista de millones de elementos cuesta tiempo y memoria, así que solo copia cuando se lo pides. La consecuencia en un proceso de datos es seria: un paso que "limpia" una lista puede estar alterando la entrada de otro paso.

<details>
<summary>Por dentro: hasta dónde llega <code>copy</code></summary>

`copy()` copia solo el primer nivel. Si la lista contiene otras listas o diccionarios, la copia apunta a los mismos. Para copiar todos los niveles existe `copy.deepcopy`, que verás cuando sepas importar módulos (M2.4).

</details>

<!-- ejercicio M2.3-06 -->

### Compruébalo

1. ¿Qué entrega `[10, 20, 30, 40][1:3]`?
2. Después de `x = [3, 1, 2].sort()`, ¿qué vale `x`?
3. En una lista de 500 elementos, ¿cuál es la última posición válida?

<details>
<summary>Ver respuestas</summary>

1. `[20, 30]`: la posición 3 no se incluye.
2. `None`, porque `sort` modifica la lista y no entrega otra.
3. 499, o simplemente `-1`.

</details>

## 2. Tuplas: registros que no cambian

Una **tupla** es una secuencia parecida a la lista, pero que **no se puede modificar** una vez creada. Se escribe con paréntesis.

Sirve para juntar datos que forman una sola cosa. Una transacción, por ejemplo: su identificador, su sucursal y su monto.

```python
venta = ("TX-01", "talca", 1500)
print(venta[1])
print(len(venta))
```

Salida:

```text
talca
3
```

### Desempaquetar

Puedes repartir una tupla en variables de una sola vez:

```python
venta = ("TX-01", "talca", 1500)
id_venta, sucursal, monto = venta
print(sucursal, monto)
```

Salida:

```text
talca 1500
```

Es mejor que escribir `venta[1]` y `venta[2]`, porque los nombres explican qué es cada dato. Se usa mucho al recorrer:

```python
ventas = [("talca", 100), ("rancagua", 500)]
for sucursal, monto in ventas:
    print(f"{sucursal}: {monto}")
```

Salida:

```text
talca: 100
rancagua: 500
```

La cantidad de nombres debe coincidir con la cantidad de datos:

```python
sucursal, monto = ("talca", 100, "efectivo")
```

Salida:

```text
ValueError: too many values to unpack (expected 2, got 3)
```

Se lee "demasiados valores para desempaquetar: esperaba 2, llegaron 3". En la práctica aparece cuando un archivo trae una columna de más.

### Para qué sirve no poder cambiarla

```python
venta = ("TX-01", "talca", 1500)
venta[2] = 2000
```

Salida:

```text
TypeError: 'tuple' object does not support item assignment
```

Este error es una protección. Si un registro no debe alterarse, guardarlo en una tupla hace que cualquier intento falle de inmediato, en vez de corromper datos en silencio.

| | Lista | Tupla |
| --- | --- | --- |
| Se escribe | `[1, 2]` | `(1, 2)` |
| Se puede modificar | Sí | No |
| Uso típico | Muchos elementos del mismo tipo | Pocos campos de un registro |

Un detalle que confunde: una tupla de un solo elemento necesita una coma, `("talca",)`. Sin ella, `("talca")` es solo un texto entre paréntesis.

<!-- ejercicio M2.3-10 -->

## 3. Diccionarios: buscar por nombre

Quieres el saldo del cliente `C-003`. En una lista tendrías que revisar uno por uno hasta encontrarlo. Un **diccionario** guarda pares **clave → valor** y va directo a la clave.

```python
saldos = {"C-001": 150000, "C-002": 0, "C-003": 98000}
print(saldos["C-003"])
print(len(saldos))
```

Salida:

```text
98000
3
```

Se escribe con llaves. A la izquierda de los dos puntos va la clave (por la que buscas) y a la derecha el valor (lo que obtienes).

<details>
<summary>Por dentro: por qué es tan rápido</summary>

A partir de la clave, Python calcula un número, llamado **hash**, que indica en qué casillero guardar el valor. Para buscar repite el cálculo y mira directo ese casillero. Por eso tarda casi lo mismo con 3 claves que con 3 millones.

De ahí salen dos consecuencias. Si vas a buscar muchas veces por identificador, conviene armar primero un diccionario. Y las claves deben ser valores que no cambien: un texto, un número o una tupla sirven; una lista no.

</details>

### Agregar, cambiar y borrar

```python
saldos = {"C-001": 150000}
saldos["C-002"] = 5000      # no existía: la agrega
saldos["C-001"] = 120000    # ya existía: la reemplaza
del saldos["C-002"]         # la borra
print(saldos)
```

Salida:

```text
{'C-001': 120000}
```

Agregar y cambiar se escriben igual. Como consecuencia, **no hay claves repetidas**: la última escritura gana. Si cargas clientes en un diccionario y un identificador viene dos veces, perderás uno sin ningún aviso.

<!-- ejercicio M2.3-11 -->

### Claves que no existen

```python
saldos = {"C-001": 150000}
print(saldos["C-999"])
```

Salida:

```text
KeyError: 'C-999'
```

Hay tres formas de preguntar sin que falle:

```python
saldos = {"C-001": 150000}
print("C-999" in saldos)
print(saldos.get("C-999"))
print(saldos.get("C-999", 0))
```

Salida:

```text
False
None
0
```

¿Cuál usar? Depende de si la ausencia es normal o es un problema:

| Situación | Usa | Razón |
| --- | --- | --- |
| La clave **debe** existir | `saldos[cliente]` | Si falta, quieres enterarte |
| Puede faltar y hay un valor razonable | `saldos.get(cliente, 0)` | Evita escribir un `if` |
| Necesitas tratar distinto el caso | `if cliente in saldos:` | Deja la decisión a la vista |

Cuidado con `get(cliente, 0)`: "tiene saldo cero" y "el cliente no existe" no son lo mismo. Usar un valor por defecto sin pensar esconde errores.

<!-- ejercicio M2.3-12 -->

### Recorrer

```python
saldos = {"C-001": 150000, "C-002": 0}
for cliente, saldo in saldos.items():
    print(cliente, saldo)
print(list(saldos.keys()))
print(sum(saldos.values()))
```

Salida:

```text
C-001 150000
C-002 0
['C-001', 'C-002']
150000
```

`items()` entrega pares, `keys()` las claves y `values()` los valores. `list(...)` convierte ese resultado en una lista. Un diccionario conserva el orden en que se agregaron las claves.

### Lista de diccionarios: la forma que tienen los datos reales

Cada fila de un archivo o cada registro que entrega un sistema suele representarse como un diccionario, y el conjunto como una lista:

```python
transacciones = [
    {"id": "TX-01", "sucursal": "talca", "monto": 1500},
    {"id": "TX-02", "sucursal": "rancagua", "monto": 4200},
]
for tx in transacciones:
    print(tx["id"], tx["monto"])
print(transacciones[1]["sucursal"])
```

Salida:

```text
TX-01 1500
TX-02 4200
rancagua
```

La última línea se lee de izquierda a derecha: toma la transacción de la posición 1 y, dentro de ella, la clave `sucursal`.

<!-- ejercicio M2.3-13 -->

### Compruébalo

1. ¿Qué pasa al escribir `d["x"] = 1` si `"x"` ya existía?
2. ¿Puede una lista ser clave de un diccionario?
3. Si un dato **obligatorio** falta, ¿usarías `d["monto"]` o `d.get("monto", 0)`?

<details>
<summary>Ver respuestas</summary>

1. Se reemplaza el valor anterior.
2. No, porque puede cambiar. Una tupla sí puede.
3. `d["monto"]`. Con `get` convertirías un dato faltante en un cero que parece válido.

</details>

## 4. Acumular por clave

Si solo te llevas una cosa de este módulo, que sea esta. Responde preguntas como "cuánto por sucursal", "cuántas por cliente" o "la mayor por día".

### Primero a mano

Imagina un cuaderno con una línea por sucursal. Por cada venta que llega:

1. ¿Ya tengo una línea para esta sucursal? Si no, la abro con 0.
2. Le sumo el monto.

### La versión explícita

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
totales = {}
for sucursal, monto in ventas:
    if sucursal not in totales:
        totales[sucursal] = 0
    totales[sucursal] = totales[sucursal] + monto
print(totales)
```

Salida:

```text
{'talca': 350, 'rancagua': 550}
```

`totales = {}` crea un diccionario vacío **antes** del ciclo. Si lo crearas adentro, se borraría en cada vuelta.

Seguimiento vuelta por vuelta:

| Vuelta | Sucursal | Monto | ¿Ya estaba? | `totales` al terminar |
| --- | --- | --- | --- | --- |
| 1 | talca | 100 | No | `talca: 100` |
| 2 | rancagua | 500 | No | `talca: 100, rancagua: 500` |
| 3 | talca | 250 | Sí | `talca: 350, rancagua: 500` |
| 4 | rancagua | 50 | Sí | `talca: 350, rancagua: 550` |

### La versión corta

Los dos pasos caben en una línea con `get`:

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
totales = {}
for sucursal, monto in ventas:
    totales[sucursal] = totales.get(sucursal, 0) + monto
print(totales)
```

Salida:

```text
{'talca': 350, 'rancagua': 550}
```

Lee primero el lado derecho: "dame lo acumulado de esta sucursal, o 0 si es la primera vez, y súmale el monto". Después el resultado se guarda en esa misma clave.

Más adelante, en la etapa 5, verás que en SQL esta operación tiene nombre propio: `GROUP BY`.

<!-- ejercicio M2.3-03 -->

### Variaciones del mismo patrón

**Contar.** En vez de sumar el monto, sumas 1:

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
cantidad = {}
for sucursal, monto in ventas:
    cantidad[sucursal] = cantidad.get(sucursal, 0) + 1
print(cantidad)
```

Salida:

```text
{'talca': 2, 'rancagua': 2}
```

**El mayor de cada grupo.** Reemplazas solo si el nuevo es más grande:

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
mayor = {}
for sucursal, monto in ventas:
    if sucursal not in mayor or monto > mayor[sucursal]:
        mayor[sucursal] = monto
print(mayor)
```

Salida:

```text
{'talca': 250, 'rancagua': 500}
```

El orden de la condición importa. Con `or`, si la primera parte es verdadera Python **no evalúa la segunda**. Por eso `mayor[sucursal]` nunca se lee cuando la clave todavía no existe.

**El promedio.** No se puede ir acumulando un promedio directamente. Se acumulan el total y la cantidad, y se divide al final:

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
totales = {}
cantidad = {}
for sucursal, monto in ventas:
    totales[sucursal] = totales.get(sucursal, 0) + monto
    cantidad[sucursal] = cantidad.get(sucursal, 0) + 1

for sucursal in totales:
    print(sucursal, totales[sucursal] / cantidad[sucursal])
```

Salida:

```text
talca 175.0
rancagua 275.0
```

**Juntar los elementos de cada grupo.** El valor de cada clave es una lista:

```python
ventas = [("talca", 100), ("rancagua", 500), ("talca", 250), ("rancagua", 50)]
detalle = {}
for sucursal, monto in ventas:
    if sucursal not in detalle:
        detalle[sucursal] = []
    detalle[sucursal].append(monto)
print(detalle)
```

Salida:

```text
{'talca': [100, 250], 'rancagua': [500, 50]}
```

<!-- ejercicio M2.3-14 -->

<!-- ejercicio M2.3-16 -->

### La trampa de las claves sucias

```python
ventas = [("Talca", 100), ("talca ", 250)]
totales = {}
for sucursal, monto in ventas:
    totales[sucursal] = totales.get(sucursal, 0) + monto
print(totales)
```

Salida:

```text
{'Talca': 100, 'talca ': 250}
```

Para Python, `"Talca"` y `"talca "` son claves distintas: una mayúscula o un espacio bastan. El programa no falla, solo entrega un reporte equivocado. La solución es **normalizar la clave antes de usarla**:

```python
ventas = [("Talca", 100), ("talca ", 250)]
totales = {}
for sucursal, monto in ventas:
    clave = sucursal.strip().lower()
    totales[clave] = totales.get(clave, 0) + monto
print(totales)
```

Salida:

```text
{'talca': 350}
```

`strip` quita los espacios de los extremos y `lower` pasa todo a minúsculas.

<!-- ejercicio M2.3-15 -->

## 5. Conjuntos: sin repetidos

Un **conjunto** (`set`) guarda valores **sin repetidos** y **sin posiciones**.

```python
ids = [10, 11, 12, 11, 13, 10, 10]
unicos = set(ids)
print(len(ids))
print(len(unicos))
print(sorted(unicos))
```

Salida:

```text
7
4
[10, 11, 12, 13]
```

Si las dos cantidades difieren, hay duplicados. Se imprime con `sorted` porque un conjunto no garantiza ningún orden.

### Saber cuáles se repiten

```python
ids = [10, 11, 12, 11, 13, 10, 10]
vistos = set()
repetidos = set()
for i in ids:
    if i in vistos:
        repetidos.add(i)
    vistos.add(i)
print(sorted(repetidos))
```

Salida:

```text
[10, 11]
```

`add` agrega un elemento; si ya estaba, no pasa nada. Por eso el 10, que aparece tres veces, queda una sola vez en `repetidos`.

Para crear un conjunto vacío se escribe `set()`, porque `{}` ya está ocupado por los diccionarios:

```python
print(type({}))
print(type(set()))
```

Salida:

```text
<class 'dict'>
<class 'set'>
```

<!-- ejercicio M2.3-04 -->

### Comparar dos fuentes

Dos sistemas deberían tener los mismos clientes. ¿Los tienen?

```python
central = {"C-001", "C-002", "C-003"}
movil = {"C-002", "C-003", "C-004"}

print("En ambos:", sorted(central & movil))
print("Solo en central:", sorted(central - movil))
print("Solo en móvil:", sorted(movil - central))
print("En alguno:", sorted(central | movil))
print("No coinciden:", sorted(central ^ movil))
```

Salida:

```text
En ambos: ['C-002', 'C-003']
Solo en central: ['C-001']
Solo en móvil: ['C-004']
En alguno: ['C-001', 'C-002', 'C-003', 'C-004']
No coinciden: ['C-001', 'C-004']
```

```text
   central             móvil
 ┌─────────┬─────────┬─────────┐
 │  C-001  │  C-002  │  C-004  │
 │         │  C-003  │         │
 │ central │ central │  movil  │
 │ - movil │ & movil │-central │
 └─────────┴─────────┴─────────┘
```

Comparar origen y destino así se llama **conciliar**, y es una tarea diaria en un banco.

<!-- ejercicio M2.3-05 -->

### La velocidad

Preguntar `x in lista` revisa los elementos uno por uno. Preguntar `x in conjunto` va directo, igual que un diccionario. Si por cada una de 100.000 transacciones buscas en una lista de 100.000 clientes, son hasta 10.000 millones de comparaciones. Con un conjunto son 100.000 búsquedas.

El costo: un conjunto no recuerda el orden ni cuántas veces llegó cada valor. Si eso importa, cuenta con un diccionario.

## 6. Comprensiones

Una **comprensión** construye una colección en una sola expresión. Parte de un ciclo que ya sabes escribir:

```python
montos = [1500, 300, 4200, 900]
grandes = []
for m in montos:
    if m > 1000:
        grandes.append(m)
print(grandes)
```

Salida:

```text
[1500, 4200]
```

Lo mismo como comprensión:

```python
montos = [1500, 300, 4200, 900]
grandes = [m for m in montos if m > 1000]
print(grandes)
```

Salida:

```text
[1500, 4200]
```

```text
[m for m in montos if m > 1000]
 │ └──────┬──────┘ └────┬────┘
 │        │             └ cuál pasa
 │        └ de dónde lo saco
 └ qué guardo
```

La parte del `if` es opcional. La primera parte puede transformar el dato:

```python
montos = [1500, 300, 4200, 900]
con_iva = [m * 119 // 100 for m in montos]
etiquetas = ["alto" if m > 1000 else "normal" for m in montos]
print(con_iva)
print(etiquetas)
```

Salida:

```text
[1785, 357, 4998, 1071]
['alto', 'normal', 'alto', 'normal']
```

Fíjate en la diferencia: el `if` **del final** decide qué elementos entran; el `if ... else` **del principio** decide qué se guarda por cada uno.

<!-- ejercicio M2.3-02 -->

También hay comprensiones de diccionarios y de conjuntos:

```python
saldos = {"C-001": 150000, "C-002": 0, "C-003": 98000}
con_saldo = {cliente: saldo for cliente, saldo in saldos.items() if saldo > 0}
sucursales = {s.strip().lower() for s in ["Talca", "talca ", "RANCAGUA"]}
print(con_saldo)
print(sorted(sucursales))
```

Salida:

```text
{'C-001': 150000, 'C-003': 98000}
['rancagua', 'talca']
```

<!-- ejercicio M2.3-17 -->

**Cuándo no usarlas:** si hay varias condiciones, ciclos anidados o hay que hacer algo más que construir la colección, escribe el ciclo. Una línea que cuesta entender es peor que cinco claras.

## 7. Cómo elegir, y un caso guiado

| Si necesitas | Usa |
| --- | --- |
| Guardar elementos en orden y agregar más | Lista |
| Un registro con campos fijos | Tupla |
| Buscar por un identificador o acumular por categoría | Diccionario |
| Saber si algo está, quitar repetidos o comparar grupos | Conjunto |

### Caso: el cierre del día

Llegan estas transacciones y te piden el total por sucursal, con tres reglas:

1. Un identificador repetido se cuenta una sola vez.
2. Un monto menor o igual a cero se rechaza, **pero queda registrado**.
3. Los nombres de sucursal vienen escritos de varias formas.

```python
transacciones = [
    {"id": "TX-01", "sucursal": "Talca", "monto": 1500},
    {"id": "TX-02", "sucursal": "rancagua ", "monto": 4200},
    {"id": "TX-01", "sucursal": "Talca", "monto": 1500},
    {"id": "TX-03", "sucursal": "talca", "monto": -50},
    {"id": "TX-04", "sucursal": "RANCAGUA", "monto": 800},
]

vistos = set()          # identificadores ya procesados
duplicadas = []
rechazadas = []
totales = {}
aceptadas = 0

for tx in transacciones:
    if tx["id"] in vistos:
        duplicadas.append(tx["id"])
        continue        # salta a la siguiente vuelta
    vistos.add(tx["id"])

    if tx["monto"] <= 0:
        rechazadas.append(tx["id"])
        continue

    sucursal = tx["sucursal"].strip().lower()
    totales[sucursal] = totales.get(sucursal, 0) + tx["monto"]
    aceptadas += 1

print("Totales:", totales)
print("Duplicadas:", duplicadas)
print("Rechazadas:", rechazadas)
print("Cuadra:", len(transacciones) == aceptadas + len(duplicadas) + len(rechazadas))
```

Salida:

```text
Totales: {'talca': 1500, 'rancagua': 5000}
Duplicadas: ['TX-01']
Rechazadas: ['TX-03']
Cuadra: True
```

**Por qué está escrito así:**

- `vistos` es un conjunto porque solo interesa saber si el identificador ya pasó.
- `duplicadas` y `rechazadas` son listas porque queremos conservarlas en el orden en que llegaron. Descartar sin registrar deja totales que nadie puede explicar.
- `continue` corta la vuelta apenas la transacción queda descartada. Así las reglas se leen una tras otra, sin `if` metidos dentro de otros.
- La última línea comprueba que **cada transacción recibida terminó en algún lado**. Es una cuadratura: si da `False`, el proceso perdió o duplicó algo.

<!-- ejercicio M2.3-18 -->

## Errores comunes

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| `IndexError: list index out of range` | Pediste una posición que no existe | La última es `len - 1`, o usa `-1` |
| `KeyError: 'x'` | La clave no está en el diccionario | Revisa el nombre; usa `get` si puede faltar |
| `TypeError: 'tuple' object does not support item assignment` | Intentaste cambiar una tupla | Crea una nueva o usa una lista |
| `TypeError: 'NoneType' object is not subscriptable` | Guardaste el resultado de `sort` o `append` | Esos métodos entregan `None` |
| Totales repartidos en claves casi iguales | No normalizaste la clave | `strip` y `lower` antes de acumular |
| Cambia una lista que "no tocaste" | Dos nombres para la misma lista | Usa `copy` |

## En una entrevista

<details>
<summary>¿Qué diferencia hay entre una lista y una tupla?</summary>

La lista se puede modificar y la tupla no. Por eso la tupla sirve para registros fijos y puede usarse como clave de un diccionario.

</details>

<details>
<summary>¿Por qué buscar en un diccionario es más rápido que en una lista?</summary>

El diccionario calcula a partir de la clave dónde está el valor. La lista se revisa elemento por elemento, así que tarda más mientras más grande es.

</details>

<details>
<summary>¿Cómo quitarías duplicados conservando el orden?</summary>

Recorriendo la lista con un conjunto de "vistos" y agregando a una lista nueva solo lo que no se había visto. `set` por sí solo quita duplicados, pero pierde el orden.

</details>

## Resumen

| Estructura | Crear | Agregar | Buscar | Repetidos |
| --- | --- | --- | --- | --- |
| Lista | `[]` | `l.append(x)` | `l[0]`, `x in l` | Sí |
| Tupla | `()` | No se puede | `t[0]` | Sí |
| Diccionario | `{}` | `d[k] = v` | `d[k]`, `d.get(k)` | Claves no |
| Conjunto | `set()` | `s.add(x)` | `x in s` | No |

Patrón para recordar: `totales[clave] = totales.get(clave, 0) + valor`

## Para profundizar

- Tutorial oficial en español: https://docs.python.org/es/3/tutorial/datastructures.html
- Cuando sepas importar módulos (M2.4), conoce `collections.Counter` y `defaultdict`: hacen el acumulado por ti.
