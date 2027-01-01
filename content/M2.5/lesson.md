Antes de este módulo necesitas M2.3 y M2.4: listas, diccionarios, comprensiones y funciones.

## Por qué importa

Es el cierre del mes y tu jefa pide cuatro cosas: las tres transferencias más grandes, cuántas operaciones llegaron por cada canal, las últimas alertas y una comparación fila por fila entre dos sistemas.

Con lo que sabes puedes intentarlo, con un ciclo para cada cosa. Pero hay algo que todavía no puedes pedir: ordena las transferencias por monto. Cada una es un diccionario, y `sorted` no sabe qué dato mirar.

Python trae herramientas para estas tareas. Aparecen en casi cualquier código de datos, así que necesitas escribirlas y también reconocerlas cuando leas código ajeno.

## Qué vas a lograr

- Recorrer dos listas a la vez y ordenar con el criterio que quieras.
- Transformar y filtrar datos sin crear listas intermedias.
- Escribir funciones que aceptan cualquier cantidad de argumentos.
- Trabajar con tablas hechas de listas.
- Contar, agrupar y armar filas de espera con `collections`.
- Reconocer la forma de un dato con `match` y crear datos de prueba con `random`.
- Entender qué son los closures y los decoradores.

## 1. Recorrer dos listas a la vez

### El problema

Los nombres de las sucursales llegan en una lista y sus totales en otra, en el mismo orden:

```python
sucursales = ["Talca", "Rancagua", "Curicó"]
totales = [1500, 4200, 900]
for i in range(len(sucursales)):
    print(sucursales[i], totales[i])
```

Salida:

```text
Talca 1500
Rancagua 4200
Curicó 900
```

Funciona, pero la variable `i` no dice nada y solo sirve para ir a buscar los datos.

### zip

`zip` junta las listas por posición, como un cierre que une dos lados:

```text
 Talca    Rancagua    Curicó
   │         │          │
  1500      4200       900
```

```python
sucursales = ["Talca", "Rancagua", "Curicó"]
totales = [1500, 4200, 900]
for sucursal, total in zip(sucursales, totales):
    print(sucursal, total)
```

Salida:

```text
Talca 1500
Rancagua 4200
Curicó 900
```

En cada vuelta `zip` entrega una tupla y la desempaquetas en dos nombres. Con `list` puedes ver esas tuplas, y con `dict` convertir parejas en un diccionario:

```python
columnas = ["id", "canal", "monto"]
fila = ["TX-01", "app", "1500"]
print(list(zip(columnas, fila)))
print(dict(zip(columnas, fila)))
```

Salida:

```text
[('id', 'TX-01'), ('canal', 'app'), ('monto', '1500')]
{'id': 'TX-01', 'canal': 'app', 'monto': '1500'}
```

Así se convierte la línea de un archivo, sin nombres, en un registro que se puede leer.

### La trampa: largos distintos

```python
ids = ["TX-01", "TX-02", "TX-03"]
montos = [100, 200]
print(list(zip(ids, montos)))
```

Salida:

```text
[('TX-01', 100), ('TX-02', 200)]
```

`zip` se detiene en la lista más corta. `TX-03` desapareció sin ningún aviso, que es justo lo peor que puede pasar al comparar dos sistemas. Si las listas **deben** tener el mismo largo, dilo:

```python
ids = ["TX-01", "TX-02", "TX-03"]
montos = [100, 200]
print(list(zip(ids, montos, strict=True)))
```

Salida:

```text
ValueError: zip() argument 2 is shorter than argument 1
```

Se lee "el argumento 2 de `zip` es más corto que el 1". Es preferible un programa que se detiene a un reporte incompleto. `strict` existe desde Python 3.10.

### enumerate y zip juntos

Ya conoces `enumerate`. Puede numerar las parejas que entrega `zip`:

```python
sucursales = ["Talca", "Rancagua"]
totales = [1500, 4200]
for puesto, (sucursal, total) in enumerate(zip(sucursales, totales), start=1):
    print(f"{puesto}. {sucursal}: {total}")
```

Salida:

```text
1. Talca: 1500
2. Rancagua: 4200
```

Los paréntesis alrededor de `(sucursal, total)` son necesarios: `enumerate` entrega **dos** cosas, el número y la pareja. Sin ellos Python intenta repartir esas dos cosas en tres nombres:

```python
for puesto, sucursal, total in enumerate(zip(["Talca"], [1500])):
    print(puesto)
```

Salida:

```text
ValueError: not enough values to unpack (expected 3, got 2)
```

<!-- ejercicio M2.5-01 -->

<!-- ejercicio M2.5-02 -->

## 2. Ordenar con tu criterio: key y lambda

### El problema

```python
transferencias = [{"id": "TX-01", "monto": 1500}, {"id": "TX-02", "monto": 900}]
print(sorted(transferencias))
```

Salida:

```text
TypeError: '<' not supported between instances of 'dict' and 'dict'
```

Se lee "no sé si un diccionario es menor que otro". ¿Por `id`? ¿Por `monto`? Tienes que decirlo.

### Una función como dato

El argumento `key` recibe una **función**. `sorted` la llama con cada elemento y ordena según lo que ella devuelve:

```python
def obtener_monto(tx):
    return tx["monto"]

transferencias = [{"id": "TX-01", "monto": 1500}, {"id": "TX-02", "monto": 900}]
for tx in sorted(transferencias, key=obtener_monto):
    print(tx["id"], tx["monto"])
```

Salida:

```text
TX-02 900
TX-01 1500
```

Fíjate en que `obtener_monto` va **sin paréntesis**. No la estás llamando: le entregas la función a `sorted` para que la llame cuando quiera. En Python una función es un valor, igual que un número o una lista.

El resultado sigue teniendo los diccionarios completos. `key` solo decide el orden.

Con paréntesis, Python intenta ejecutarla en ese momento, sin ninguna transferencia:

```python
def obtener_monto(tx):
    return tx["monto"]

sorted([{"monto": 1}], key=obtener_monto())
```

Salida:

```text
TypeError: obtener_monto() missing 1 required positional argument: 'tx'
```

### lambda: una función sin nombre

Para una función tan corta que solo se usa una vez existe `lambda`, que se escribe en el mismo lugar donde la necesitas:

```text
lambda tx: tx["monto"]
  │    │        │
  │    │        └ lo que
  │    │          devuelve
  │    └ parámetro
  └ función sin nombre
```

```python
transferencias = [{"id": "TX-01", "monto": 1500}, {"id": "TX-02", "monto": 900}]
ordenadas = sorted(transferencias, key=lambda tx: tx["monto"], reverse=True)
print(ordenadas[0]["id"])
```

Salida:

```text
TX-01
```

Una `lambda` admite **una sola expresión**, es decir, algo que produce un valor. No lleva `return` ni puede asignar variables:

```python
clave = lambda tx: return tx
```

Salida:

```text
SyntaxError: invalid syntax (tu_codigo.py, line 1)
```

Si necesitas varias líneas, usa `def`. Un nombre claro se entiende mejor que una `lambda` enredada.

### max y min también aceptan key

```python
transferencias = [{"id": "TX-01", "monto": 1500}, {"id": "TX-02", "monto": 900}]
print(max(transferencias, key=lambda tx: tx["monto"]))
print(min(transferencias, key=lambda tx: tx["monto"]))
```

Salida:

```text
{'id': 'TX-01', 'monto': 1500}
{'id': 'TX-02', 'monto': 900}
```

Entregan el **elemento completo**, no solo el monto. Con una lista vacía no hay mayor posible:

```python
print(max([]))
```

Salida:

```text
ValueError: max() iterable argument is empty
```

Si un día sin datos es algo normal, indica qué devolver con `default`:

```python
print(max([], default=None))
```

Salida:

```text
None
```

### Desempatar con tuplas

Python compara tuplas posición por posición: primero la primera, y solo si hay empate mira la segunda. Si `key` devuelve una tupla, ordenas por dos criterios:

```python
movimientos = [("talca", 500), ("rancagua", 900), ("talca", 800)]
print(sorted(movimientos, key=lambda m: (m[0], -m[1])))
```

Salida:

```text
[('rancagua', 900), ('talca', 800), ('talca', 500)]
```

La sucursal queda de la A a la Z y, dentro de cada una, el monto de mayor a menor. El signo menos invierte el orden de ese criterio (sirve solo con números). En cambio, `reverse=True` invierte **todo**.

### Ordenar un diccionario por su valor

Es una de las líneas que más vas a escribir. `items()` entrega parejas, y la posición 1 de cada pareja es el valor:

```python
totales = {"talca": 350, "rancagua": 550, "curico": 100}
ranking = sorted(totales.items(), key=lambda par: par[1], reverse=True)
print(ranking[:2])
```

Salida:

```text
[('rancagua', 550), ('talca', 350)]
```

<!-- ejercicio M2.5-03 -->

<!-- ejercicio M2.5-04 -->

<!-- ejercicio M2.5-05 -->

## 3. Transformar y filtrar: map, filter y generadores

### map y filter

`map` aplica una función a cada elemento. `filter` deja pasar solo aquellos para los que la función responde `True`.

```python
textos = ["1500", "abc", "900"]
validos = filter(str.isdigit, textos)
montos = map(int, validos)
print(list(montos))
```

Salida:

```text
[1500, 900]
```

Otra vez pasas funciones sin llamarlas. `int` es la que ya usas para convertir, y `str.isdigit` es el método `isdigit` de los textos: `str.isdigit("15")` hace lo mismo que `"15".isdigit()`.

Con una comprensión se escribe `[int(t) for t in textos if t.isdigit()]`. En Python suele preferirse la comprensión porque se lee de corrido. `map` y `filter` los vas a encontrar en código ajeno.

### Calculan solo cuando se los pides

Si imprimes un `map` sin convertirlo no ves los valores, sino algo así:

```text
<map object at 0x...>
```

`map` y `filter` no calculan nada al crearse. Producen cada valor cuando alguien lo pide: `list`, `sum` o un `for`. Eso ahorra memoria, pero tiene una consecuencia:

```python
montos = map(int, ["100", "200"])
print(sum(montos))
print(sum(montos))
```

Salida:

```text
300
0
```

**Se recorren una sola vez.** La segunda suma no falla: entrega 0, porque ya no queda nada. Si vas a usar los valores dos veces, guarda una lista.

### Expresiones generadoras

Una **expresión generadora** es una comprensión con paréntesis en vez de corchetes. También produce los valores de a uno, sin construir la lista:

```text
[m * 2 for m in montos]
  └─ corchetes: lista

(m * 2 for m in montos)
  └─ paréntesis: generador
```

Cuando es el único dato que recibe una función, sobra un par de paréntesis:

```python
montos = [1500, 300, 4200]
print(sum(m * 19 // 100 for m in montos if m > 1000))
```

Salida:

```text
1083
```

Con 3 montos da igual. Con 30 millones, la lista ocuparía mucha memoria solo para sumarse y botarse.

Un generador no tiene posiciones ni largo:

```python
montos = (m for m in [1500, 300])
print(montos[0])
```

Salida:

```text
TypeError: 'generator' object is not subscriptable
```

| | Comprensión de lista | Expresión generadora |
| --- | --- | --- |
| Memoria | Guarda todos los valores | Uno a la vez |
| Recorridos | Los que quieras | Uno |
| `len` y `[0]` | Sí | No |

### any y all

`any` responde si **alguno** es verdadero y `all`, si lo son **todos**. Dejan de buscar apenas saben la respuesta.

```python
montos = [1500, 300, 4200]
print(any(m > 4000 for m in montos))
print(all(m > 0 for m in montos))
print(all(m > 0 for m in []))
```

Salida:

```text
True
True
True
```

La última sorprende: sin elementos, `all` responde `True`, porque ninguno incumple. En un control de calidad, un archivo vacío "pasaría". Comprueba también que haya datos.

<!-- ejercicio M2.5-06 -->

<!-- ejercicio M2.5-07 -->

## 4. Cualquier cantidad de argumentos

### *args

`print` acepta uno, dos o diez argumentos. Tus funciones también pueden, con un asterisco:

```python
def total(*montos):
    print(montos)
    return sum(montos)

print(total(100, 200, 300))
print(total())
```

Salida:

```text
(100, 200, 300)
600
()
0
```

`*montos` junta todos los argumentos por posición en una **tupla**. En código ajeno suele llamarse `*args`, pero un nombre que diga qué contiene es mejor.

### Repartir una lista con *

En la **llamada**, el asterisco hace lo contrario: reparte los elementos como argumentos separados.

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

datos = ["CTA-1", "CTA-2", 5000]
print(transferir(*datos))
```

Salida:

```text
5000 de CTA-1 a CTA-2
```

Sin el asterisco, la lista entera ocupa el primer parámetro:

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

transferir(["CTA-1", "CTA-2", 5000])
```

Salida:

```text
TypeError: transferir() missing 2 required positional arguments: 'destino' and 'monto'
```

### **kwargs

Con dos asteriscos se juntan los argumentos **con nombre** en un diccionario. Por costumbre se llama `**kwargs`.

```python
def registrar(evento, **detalle):
    print(evento)
    print(detalle)

registrar("ingreso", usuario="ana", canal="app")
```

Salida:

```text
ingreso
{'usuario': 'ana', 'canal': 'app'}
```

Y en la llamada, `**` reparte un diccionario como argumentos con nombre:

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

solicitud = {"monto": 5000, "origen": "CTA-1", "destino": "CTA-2"}
print(transferir(**solicitud))
```

Salida:

```text
5000 de CTA-1 a CTA-2
```

El orden de las claves no importa, pero los nombres sí. Una clave que no sea un parámetro detiene el programa:

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

transferir(**{"origen": "A", "destino": "B", "monto": 1, "glosa": "x"})
```

Salida:

```text
TypeError: transferir() got an unexpected keyword argument 'glosa'
```

### Combinarlos

El orden en la definición es: parámetros normales, `*`, parámetros con nombre y `**`. Lo que va después del `*` **solo** se puede entregar por nombre:

```python
def total(*montos, descuento=0):
    return sum(montos) - descuento

print(total(100, 200, descuento=50))
print(total(100, 200, 50))
```

Salida:

```text
250
350
```

En la segunda llamada, el 50 se sumó como un monto más.

Úsalos cuando la cantidad varía de verdad, o cuando una función le traspasa a otra todo lo que recibe (lo verás en los decoradores). Una función que declara sus parámetros se entiende mejor que una que acepta cualquier cosa.

<!-- ejercicio M2.5-08 -->

<!-- ejercicio M2.5-09 -->

## 5. Tablas: listas de listas

### Filas y columnas

Una tabla se puede representar como una lista donde **cada elemento es una fila**, y cada fila es otra lista. Aquí, las ventas de dos sucursales en tres días:

```text
        día 0 día 1 día 2
       ┌─────┬─────┬─────┐
fila 0 │ 10  │ 20  │ 30  │
       ├─────┼─────┼─────┤
fila 1 │ 40  │ 50  │ 60  │
       └─────┴─────┴─────┘
```

```python
ventas = [
    [10, 20, 30],  # Talca
    [40, 50, 60],  # Rancagua
]
print(ventas[1])
print(ventas[1][2])
print(len(ventas), len(ventas[0]))
```

Salida:

```text
[40, 50, 60]
60
2 3
```

Primero la fila y después la columna: `ventas[1][2]` toma la fila 1 y, dentro de ella, la posición 2. `len(ventas)` cuenta filas y `len(ventas[0])`, columnas.

### Totales por fila y por columna

Por fila es directo. Por columna hay que cruzar las filas, y ahí `zip(*ventas)` ayuda: el `*` reparte las filas como argumentos y `zip` las junta por posición.

```python
ventas = [[10, 20, 30], [40, 50, 60]]
print([sum(fila) for fila in ventas])
print(list(zip(*ventas)))
print([sum(columna) for columna in zip(*ventas)])
```

Salida:

```text
[60, 150]
[(10, 40), (20, 50), (30, 60)]
[50, 70, 90]
```

### Crear una tabla vacía

Multiplicar una lista la repite: `[0] * 3` es `[0, 0, 0]`. La tentación es repetir también las filas:

```python
tabla = [[0] * 3] * 2
tabla[0][0] = 99
print(tabla)
```

Salida:

```text
[[99, 0, 0], [99, 0, 0]]
```

Cambiaste una celda y cambiaron dos. El `* 2` no creó dos filas: puso **la misma lista** dos veces, como los dos nombres para una lista de M2.3. Hay que crear una fila nueva en cada vuelta:

```python
tabla = [[0] * 3 for _ in range(2)]
tabla[0][0] = 99
print(tabla)
```

Salida:

```text
[[99, 0, 0], [0, 0, 0]]
```

El nombre `_` se usa por costumbre para una variable que no vas a usar.

Las listas de listas sirven para tablas pequeñas. Para millones de filas se usan NumPy y pandas, que verás en M3.14 y M3.5.

<!-- ejercicio M2.5-10 -->

<!-- ejercicio M2.5-11 -->

## 6. collections: contar, agrupar y hacer fila

El módulo `collections` trae tipos pensados para tareas que ya sabes hacer a mano.

### Counter: contar

```python
from collections import Counter

canales = ["app", "web", "app", "sucursal", "app", "web"]
conteo = Counter(canales)
print(conteo)
print(conteo["app"])
print(conteo["cajero"])
print(conteo.most_common(2))
```

Salida:

```text
Counter({'app': 3, 'web': 2, 'sucursal': 1})
3
0
[('app', 3), ('web', 2)]
```

Un `Counter` se usa como un diccionario, con dos ventajas: una clave que no existe vale 0, y `most_common(n)` entrega las `n` más frecuentes. Sin número, las entrega todas en orden.

También puedes partir vacío y contar dentro de un ciclo:

```python
from collections import Counter

conteo = Counter()
for canal in ["App", "web ", "app"]:
    conteo[canal.strip().lower()] += 1
print(dict(conteo))
```

Salida:

```text
{'app': 2, 'web': 1}
```

Dos conteos se pueden restar. Los conjuntos de M2.3 no ven los repetidos; `Counter` sí:

```python
from collections import Counter

enviados = Counter([100, 100, 250])
recibidos = Counter([100, 250])
print(enviados - recibidos)
```

Salida:

```text
Counter({100: 1})
```

Falta por llegar **uno** de los dos pagos de 100.

### defaultdict: un valor inicial automático

En M2.3 juntabas elementos por grupo preguntando antes si la clave existía. `defaultdict` lo hace solo:

```python
from collections import defaultdict

ventas = [("talca", 100), ("rancagua", 500), ("talca", 250)]
detalle = defaultdict(list)
totales = defaultdict(int)
for sucursal, monto in ventas:
    detalle[sucursal].append(monto)
    totales[sucursal] += monto
print(dict(detalle))
print(dict(totales))
```

Salida:

```text
{'talca': [100, 250], 'rancagua': [500]}
{'talca': 350, 'rancagua': 500}
```

Le entregas una función, sin paréntesis, que fabrica el valor inicial. Cuando falta una clave la llama: `list()` crea `[]` e `int()` entrega 0.

La trampa es que **con solo mirar** una clave, la crea:

```python
from collections import defaultdict

totales = defaultdict(int)
totales["talca"] = 350
print(totales["arica"])
print(dict(totales))
```

Salida:

```text
0
{'talca': 350, 'arica': 0}
```

El reporte ahora muestra una sucursal que nunca vendió. Para preguntar usa `in` o `get`, y al terminar de acumular convierte con `dict(totales)`.

### deque: filas de espera

En una **fila**, la primera persona en llegar es la primera en salir. Con una lista, `pop(0)` obliga a correr todos los demás un puesto. Un `deque` saca por la izquierda sin ese costo:

```text
sale ◄─ Ana Luis Eva ◄─ entra
  popleft()          append()
```

```python
from collections import deque

fila = deque(["Ana", "Luis"])
fila.append("Eva")
print(fila.popleft())
print(list(fila))
```

Salida:

```text
Ana
['Luis', 'Eva']
```

Sacar de una fila vacía es un error, así que pregunta antes con `if fila:`.

```python
from collections import deque

deque().popleft()
```

Salida:

```text
IndexError: pop from an empty deque
```

Con `maxlen`, el `deque` conserva solo los últimos elementos y bota los más antiguos:

```python
from collections import deque

ultimas = deque(maxlen=3)
for alerta in ["A1", "A2", "A3", "A4", "A5"]:
    ultimas.append(alerta)
print(list(ultimas))
```

Salida:

```text
['A3', 'A4', 'A5']
```

| Necesitas | Usa |
| --- | --- |
| Cuántas veces aparece cada cosa | `Counter` |
| Acumular o agrupar por clave | `defaultdict` |
| Atender en orden de llegada | `deque` |
| Los últimos `n` | `deque(maxlen=n)` |

<!-- ejercicio M2.5-12 -->

<!-- ejercicio M2.5-13 -->

<!-- ejercicio M2.5-14 -->

## 7. match: decidir según la forma del dato

### Varios valores posibles

Cuando un `if` con muchos `elif` compara siempre la misma variable, `match` lo dice más claro:

```python
def describir(codigo):
    match codigo:
        case "DEP":
            return "Depósito"
        case "RET" | "GIR":
            return "Retiro"
        case _:
            return "Desconocido"

print(describir("DEP"))
print(describir("GIR"))
print(describir("XYZ"))
```

Salida:

```text
Depósito
Retiro
Desconocido
```

Python prueba cada `case` en orden y ejecuta solo el primero que calza. La barra `|` significa "o", y `_` calza con cualquier cosa, como un `else`.

### Patrones con forma

Lo que distingue a `match` es que puede revisar la **forma** del dato y, de paso, sacar sus partes:

```python
def procesar(operacion):
    match operacion:
        case ("deposito", monto) if monto > 0:
            return f"Abonar {monto}"
        case ("deposito", _):
            return "Monto inválido"
        case ("transferencia", monto, destino):
            return f"Enviar {monto} a {destino}"
        case _:
            return "No reconocida"

print(procesar(("deposito", 500)))
print(procesar(("deposito", -5)))
print(procesar(("transferencia", 300, "CTA-9")))
print(procesar(("deposito",)))
```

Salida:

```text
Abonar 500
Monto inválido
Enviar 300 a CTA-9
No reconocida
```

- Un texto entre comillas debe ser **igual**.
- Un nombre, como `monto`, **recibe** el valor de esa posición.
- La cantidad de elementos tiene que calzar: la última tupla tiene uno solo.
- El `if` después del patrón se llama **guarda**: el caso solo sirve si además se cumple.
- Pon primero los casos más específicos.

Un patrón con paréntesis o corchetes calza tanto con tuplas como con listas. También hay patrones de diccionario, que revisan las claves que nombras e ignoran las demás:

```python
registro = {"tipo": "pago", "monto": 900, "canal": "web"}
match registro:
    case {"tipo": "pago", "monto": monto}:
        print("Pago de", monto)
    case _:
        print("Otro")
```

Salida:

```text
Pago de 900
```

### La trampa: un nombre no compara

```python
LIMITE = 1000
monto = 50
match monto:
    case LIMITE:
        print("Justo en el límite")
    case _:
        print("Otro")
```

Salida:

```text
SyntaxError: name capture 'LIMITE' makes remaining patterns unreachable (tu_codigo.py, line 4)
```

`case LIMITE` no pregunta si `monto` vale 1000: captura cualquier valor y lo guarda en `LIMITE`, así que los casos de abajo nunca se alcanzarían. Para comparar con una variable usa una guarda: `case m if m == LIMITE:`.

`match` existe desde Python 3.10. Para rangos de números, `if` y `elif` siguen siendo más claros.

<!-- ejercicio M2.5-15 -->

## 8. random: datos de prueba

### Para qué

Para probar un programa necesitas datos, y no conviene usar los de clientes reales. El módulo `random` inventa los que quieras.

| Función | Entrega |
| --- | --- |
| `randint(a, b)` | Un entero entre `a` y `b`, **ambos incluidos** |
| `choice(lista)` | Un elemento al azar |
| `sample(lista, n)` | `n` elementos distintos |
| `shuffle(lista)` | Desordena la lista (entrega `None`) |

Ojo con `randint`: a diferencia de `range`, el último número sí puede salir.

### La semilla

El computador no tiene azar de verdad: calcula una secuencia a partir de un número inicial, la **semilla**. Con la misma semilla salen los mismos "azares":

```python
import random

random.seed(7)
print(random.randint(1, 100))
print(random.choice(["app", "web", "sucursal"]))
print(random.sample(range(1, 11), 3))
```

Salida:

```text
42
app
[7, 1, 2]
```

Ejecútalo varias veces: no cambia. Quita la línea de `seed` y cambiará en cada ejecución.

Fijar la semilla permite **repetir un fallo**: si el programa falla con ciertos datos, puedes volver a generarlos.

```python
import random

def montos_de_prueba(cantidad, semilla):
    random.seed(semilla)
    return [random.randint(1000, 5000) for _ in range(cantidad)]

print(montos_de_prueba(3, 42) == montos_de_prueba(3, 42))
print(montos_de_prueba(3, 42) == montos_de_prueba(3, 43))
```

Salida:

```text
True
False
```

**Importante:** como la secuencia se puede calcular, `random` **no sirve** para claves, códigos de verificación ni nada relacionado con seguridad. Para eso existe el módulo `secrets`.

<!-- ejercicio M2.5-16 -->

## 9. Closures: funciones que recuerdan

### Una función que fabrica funciones

Dos tipos de cliente pagan tarifas distintas. La regla es la misma y solo cambia un número. Una función puede **definir otra adentro y devolverla**:

```python
def crear_comision(tarifa):
    def comision(monto):
        return 0 if monto >= 500000 else tarifa
    return comision

normal = crear_comision(990)
preferente = crear_comision(300)
print(normal(20000))
print(preferente(20000))
print(preferente(900000))
```

Salida:

```text
990
300
0
```

`return comision` va sin paréntesis: entrega la función, no su resultado. Por eso `normal` se puede llamar.

Lo interesante es que `comision` sigue recordando su `tarifa` cuando `crear_comision` ya terminó. Una función que recuerda variables del lugar donde nació se llama **closure** (clausura).

```text
normal     ─► tarifa = 990
preferente ─► tarifa = 300
```

### nonlocal: recordar y cambiar

Un closure puede llevar una cuenta propia:

```python
def crear_folio():
    ultimo = 0
    def siguiente():
        nonlocal ultimo
        ultimo += 1
        return ultimo
    return siguiente

caja_1 = crear_folio()
caja_2 = crear_folio()
print(caja_1())
print(caja_1())
print(caja_2())
```

Salida:

```text
1
2
1
```

Cada caja tiene su propio número, sin variables globales. `nonlocal` avisa que `ultimo` es de la función que envuelve. Sin esa línea pasa lo mismo que en M2.4:

```python
def crear_folio():
    ultimo = 0
    def siguiente():
        ultimo += 1
        return ultimo
    return siguiente

crear_folio()()
```

Salida:

```text
UnboundLocalError: cannot access local variable 'ultimo' where it is not associated with a value
```

Los dos pares de paréntesis en `crear_folio()()` llaman primero a `crear_folio` y luego a la función que devolvió.

### La trampa: recuerda la variable, no el valor

```python
calculos = []
for tasa in [10, 19]:
    calculos.append(lambda neto: neto * tasa // 100)

print(calculos[0](1000))
print(calculos[1](1000))
```

Salida:

```text
190
190
```

`calculos[0](1000)` toma la primera función de la lista y la llama con 1000. Ninguna da 100: las dos buscan `tasa` **al ejecutarse**, y para entonces el ciclo terminó en 19.

Se resuelve creando cada una desde otra función, porque cada llamada tiene su propia `tasa`:

```python
def crear_iva(tasa):
    return lambda neto: neto * tasa // 100

calculos = [crear_iva(10), crear_iva(19)]
print(calculos[0](1000))
print(calculos[1](1000))
```

Salida:

```text
100
190
```

<!-- ejercicio M2.5-17 -->

## 10. Decoradores

### El problema

El área de auditoría, que revisa que las reglas se cumplan, pide dejar registrado el resultado de cada cálculo. Agregar esas líneas dentro de veinte funciones es repetir la misma regla veinte veces.

### Paso a paso

Una función puede **recibir** una función y devolver otra que hace algo extra antes y después:

```python
def con_aviso(funcion):
    def envoltura():
        print("Empieza")
        funcion()
        print("Termina")
    return envoltura

def cerrar_caja():
    print("Cerrando caja")

cerrar_caja = con_aviso(cerrar_caja)
cerrar_caja()
```

Salida:

```text
Empieza
Cerrando caja
Termina
```

`con_aviso` es un **decorador**. El nombre `cerrar_caja` ahora apunta a `envoltura`, que por dentro llama a la función original. Como es tan común, hay una forma corta: `@con_aviso` sobre la definición hace exactamente esa asignación.

```python
def con_aviso(funcion):
    def envoltura():
        print("Empieza")
        funcion()
        print("Termina")
    return envoltura

@con_aviso
def cerrar_caja():
    print("Cerrando caja")

cerrar_caja()
```

Salida:

```text
Empieza
Cerrando caja
Termina
```

### Que sirva para cualquier función

Aquella `envoltura` no recibe nada ni devuelve nada. Con `*args` y `**kwargs` traspasa cualquier argumento, y con `return` entrega el resultado:

```python
def auditar(funcion):
    def envoltura(*args, **kwargs):
        resultado = funcion(*args, **kwargs)
        print(f"{funcion.__name__}: {resultado}")
        return resultado
    return envoltura

@auditar
def comision(monto, tarifa=990):
    return 0 if monto >= 500000 else tarifa

total = comision(1000) + comision(600000, tarifa=300)
print("Total:", total)
```

Salida:

```text
comision: 990
comision: 0
Total: 990
```

`funcion.__name__` es el nombre de la función. Si olvidas `return resultado`, la función decorada pasa a devolver `None` y el error aparece lejos, al usar el valor.

### Conservar el nombre

Como el nombre ahora apunta a `envoltura`, se pierden el nombre y la documentación originales:

```python
def auditar(funcion):
    def envoltura(*args, **kwargs):
        return funcion(*args, **kwargs)
    return envoltura

@auditar
def comision(monto):
    """Comisión de un giro."""
    return 990

print(comision.__name__)
print(comision.__doc__)
```

Salida:

```text
envoltura
None
```

`wraps`, del módulo `functools`, los copia. Es un decorador para tu envoltura y conviene usarlo siempre:

```python
from functools import wraps

def auditar(funcion):
    @wraps(funcion)
    def envoltura(*args, **kwargs):
        return funcion(*args, **kwargs)
    return envoltura

@auditar
def comision(monto):
    """Comisión de un giro."""
    return 990

print(comision.__name__)
print(comision.__doc__)
```

Salida:

```text
comision
Comisión de un giro.
```

### Cuándo se ejecuta cada parte

El decorador corre **una vez**, al definir la función. La envoltura corre **en cada llamada**.

```python
def anunciar(funcion):
    print("Decorando", funcion.__name__)
    def envoltura():
        print("Llamando")
        funcion()
    return envoltura

@anunciar
def saludar():
    print("Hola")

print("---")
saludar()
saludar()
```

Salida:

```text
Decorando saludar
---
Llamando
Hola
Llamando
Hola
```

### Decoradores que reciben datos

Verás líneas como `@repetir(3)`. Ahí hay un nivel más: `repetir(3)` se ejecuta primero y **devuelve el decorador**.

```python
def repetir(veces):
    def decorador(funcion):
        def envoltura():
            for _ in range(veces):
                funcion()
        return envoltura
    return decorador

@repetir(2)
def avisar():
    print("Aviso")

avisar()
```

Salida:

```text
Aviso
Aviso
```

La mayoría de las veces no vas a escribir decoradores, sino a usar los que traen las librerías, como `@dataclass` (M2.9) o los de las pruebas (M2.11). Ahora sabes qué hacen: envuelven tu función o tu definición para agregarle algo.

<!-- ejercicio M2.5-18 -->

<!-- ejercicio M2.5-19 -->

## 11. Caso guiado: el resumen del día

Llegan líneas con la forma `sucursal;canal;monto`. Hay que rechazar las que no se entiendan, contar por canal, totalizar por sucursal y mostrar las dos primeras.

```python
from collections import Counter, defaultdict

lineas = [
    "Talca;app;15000",
    "rancagua ;WEB;230000",
    "talca;sucursal;abc",
    "Curicó;app;8990",
    "TALCA;web;45000",
]

def leer(linea):
    """Devuelve (sucursal, canal, monto), o None si no se entiende."""
    match linea.split(";"):
        case [sucursal, canal, monto] if monto.isdigit():
            return sucursal.strip().lower(), canal.strip().lower(), int(monto)
        case _:
            return None

leidas = [leer(linea) for linea in lineas]
validas = [fila for fila in leidas if fila is not None]

por_canal = Counter(canal for _, canal, _ in validas)
totales = defaultdict(int)
for sucursal, _, monto in validas:
    totales[sucursal] += monto
ranking = sorted(totales.items(), key=lambda par: par[1], reverse=True)

print("Rechazadas:", len(lineas) - len(validas))
print("Por canal:", por_canal.most_common())
for puesto, (sucursal, total) in enumerate(ranking[:2], start=1):
    print(f"{puesto}. {sucursal}: {total}")
print("Mayor:", max(validas, key=lambda fila: fila[2], default=None))
```

Salida:

```text
Rechazadas: 1
Por canal: [('app', 2), ('web', 2)]
1. rancagua: 230000
2. talca: 60000
Mayor: ('rancagua', 'web', 230000)
```

`is not None` es lo contrario de `is None`: deja pasar las líneas que sí se entendieron.

**Por qué está así:**

- `leer` concentra la limpieza. Si cambia el formato de las líneas, se cambia ahí.
- `match` revisa en un solo paso que haya tres partes y que el monto sea un número.
- Las rechazadas se cuentan: ningún dato desaparece sin dejar rastro.
- `Counter` y `defaultdict` dicen qué se está haciendo, sin `if` para claves nuevas.
- `default=None` evita que un día sin operaciones válidas detenga el programa.

<!-- ejercicio M2.5-20 -->

## Errores comunes

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| `'<' not supported between instances of 'dict'` | Ordenaste sin decir por qué dato | Usa `key` |
| `missing ... argument` en una línea con `key=` | Escribiste la función con paréntesis | Pásala sin `()` |
| Faltan filas al cruzar dos listas | `zip` se detuvo en la más corta | `strict=True` |
| Una suma da 0 la segunda vez | Recorriste dos veces un `map` o generador | Guarda una lista |
| `'generator' object is not subscriptable` | Pediste una posición a un generador | Conviértelo con `list` |
| Cambian varias filas a la vez | `[[0] * n] * m` | Usa una comprensión |
| Aparecen claves con 0 o `[]` | Consultaste un `defaultdict` | Pregunta con `in` o `get` |
| `name capture ... unreachable` | Un `case` con un nombre para comparar | Usa una guarda |
| La función decorada devuelve `None` | La envoltura no tiene `return` | Devuelve el resultado |
| Todas las `lambda` dan lo mismo | Usan la variable del ciclo | Crea cada una con una función |

## En una entrevista

<details>
<summary>¿Qué diferencia hay entre una comprensión de lista y una expresión generadora?</summary>

La lista calcula y guarda todos los valores. El generador los produce de a uno, usa poca memoria y solo se puede recorrer una vez.

</details>

<details>
<summary>¿Qué significan <code>*args</code> y <code>**kwargs</code>?</summary>

En una definición, juntan los argumentos por posición en una tupla y los argumentos con nombre en un diccionario. En una llamada, `*` y `**` reparten una lista o un diccionario.

</details>

<details>
<summary>¿Qué es un closure?</summary>

Una función que recuerda variables de la función que la creó, incluso después de que esa función terminó.

</details>

<details>
<summary>¿Qué es un decorador?</summary>

Una función que recibe otra y devuelve una que la envuelve, para agregar algo sin cambiar su código. `@nombre` es la forma corta de aplicarlo.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Cruzar listas | `zip(a, b, strict=True)` |
| Ordenar por un dato | `sorted(x, key=lambda e: e["monto"])` |
| El elemento mayor | `max(x, key=..., default=None)` |
| Generador | `sum(m for m in montos)` |
| Alguno, todos | `any(...)`, `all(...)` |
| Argumentos variables | `def f(*args, **kwargs):` |
| Columnas de una tabla | `zip(*tabla)` |
| Contar | `Counter(x).most_common(3)` |
| Agrupar | `defaultdict(list)` |
| Fila de espera | `deque`, `popleft()` |
| Según la forma | `match x:` y `case` |
| Azar repetible | `random.seed(7)` |
| Decorar | `@decorador` y `@wraps(funcion)` |

## Para profundizar

- Tutorial oficial, `lambda`, argumentos y `match`: https://docs.python.org/es/3/tutorial/controlflow.html
- Guía para ordenar: https://docs.python.org/es/3/howto/sorting.html
- Módulo `collections`: https://docs.python.org/es/3/library/collections.html
- Módulo `random`: https://docs.python.org/es/3/library/random.html
- La documentación en español está traducida solo en parte: algunas páginas mezclan español e inglés.
- Lo que este módulo **no** cubre: generadores con `yield` (M2.18), capturar errores con `try` (M2.6), clases (M2.9), `reduce`, `partial` y `cache` de `functools`, otros tipos de `collections` y patrones de `match` sobre clases.
