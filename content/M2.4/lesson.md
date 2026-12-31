Antes de este módulo necesitas M2.2 y M2.3: condiciones, ciclos, texto, listas y diccionarios.

## Por qué importa

El cierre del día calcula la comisión de un giro en tres lugares: al registrarlo, en el resumen y en el reporte. El banco cambia la tarifa de 990 a 1.190. Alguien corrige dos de los tres lugares y, desde ese día, el total no cuadra con el detalle.

El problema no fue el descuido: fue tener la misma regla escrita tres veces. Una **función** le pone nombre a una tarea para escribirla una sola vez. Un **módulo** guarda esas funciones en un archivo para usarlas desde cualquier programa.

Así está hecho el código de datos que vas a encontrar en un trabajo: piezas pequeñas, con nombre, que se prueban por separado.

## Qué vas a lograr

- Escribir funciones que reciben datos y devuelven resultados.
- Llamarlas con argumentos por posición y por nombre, y darles valores por defecto.
- Saber qué variables existen dentro de una función y cuándo puede modificar lo que le pasas.
- Usar módulos de la biblioteca estándar.
- Repartir tu código en módulos y paquetes propios.

## 1. Tu primera función

### Definir y llamar

Ya usas funciones: `print`, `len`, `int`. Ahora vas a crear las tuyas.

```python
def saludar():
    print("Bienvenido al banco")
    print("¿En qué lo ayudamos?")

saludar()
saludar()
```

Salida:

```text
Bienvenido al banco
¿En qué lo ayudamos?
Bienvenido al banco
¿En qué lo ayudamos?
```

`def` significa "definir". Le siguen el nombre, paréntesis y dos puntos. Las líneas con sangría son el **cuerpo** de la función.

Definir una función **no la ejecuta**: solo guarda la receta. Se ejecuta cuando la **llamas**, escribiendo su nombre con paréntesis.

```python
def avisar():
    print("Revisando la cuenta")

print("Antes de llamar")
```

Salida:

```text
Antes de llamar
```

`avisar` quedó definida, pero nadie la llamó.

Y como Python lee de arriba hacia abajo, hay que definir antes de llamar:

```python
saludar()

def saludar():
    print("Hola")
```

Salida:

```text
NameError: name 'saludar' is not defined
```

### Parámetros y argumentos

Una función que hace siempre lo mismo sirve poco. Entre los paréntesis se declaran los datos que necesita:

```python
def mostrar_saldo(cliente, saldo):
    print(f"{cliente}: {saldo} pesos")

mostrar_saldo("Ana", 150000)
mostrar_saldo("Luis", -2000)
```

Salida:

```text
Ana: 150000 pesos
Luis: -2000 pesos
```

`cliente` y `saldo` son **parámetros**: los nombres que la función usa por dentro. `"Ana"` y `150000` son **argumentos**: los valores que entregas en una llamada concreta.

Se asignan **por orden**: el primer argumento al primer parámetro. Si los cambias, Python no lo nota:

```python
def mostrar_saldo(cliente, saldo):
    print(f"{cliente}: {saldo} pesos")

mostrar_saldo(150000, "Ana")
```

Salida:

```text
150000: Ana pesos
```

No hubo error, pero el mensaje no tiene sentido. En cambio, si falta un argumento, sí se detiene:

```python
def mostrar_saldo(cliente, saldo):
    print(f"{cliente}: {saldo} pesos")

mostrar_saldo("Ana")
```

Salida:

```text
TypeError: mostrar_saldo() missing 1 required positional argument: 'saldo'
```

Se lee "falta 1 argumento posicional obligatorio: `saldo`".

<!-- ejercicio M2.4-06 -->

## 2. Devolver un resultado

### return

`print` muestra algo a la persona. Pero casi siempre quieres que la función **entregue** un valor para seguir calculando con él. Eso hace `return`.

```python
def comision(monto):
    if monto >= 500000:
        return 0
    return 990

cargo = comision(300000)
print(cargo)
print(300000 + comision(300000))
```

Salida:

```text
990
300990
```

La llamada `comision(300000)` se comporta como el valor que devuelve: puedes guardarla, sumarla o pasarla a otra función.

`return` además **termina la función** en ese punto. Por eso no hizo falta `else`: si el monto era grande, ya salimos. Salir temprano de los casos especiales deja el camino normal sin tantas sangrías.

### return no es print

```python
def doble_mostrado(monto):
    print(monto * 2)

def doble_devuelto(monto):
    return monto * 2

a = doble_mostrado(100)
b = doble_devuelto(100)
print("a vale", a)
print("b vale", b)
```

Salida:

```text
200
a vale None
b vale 200
```

La primera mostró 200, pero **devolvió `None`**, que es lo que entrega toda función sin `return`. Al intentar calcular con eso aparece uno de los errores más comunes:

```python
def doble_mostrado(monto):
    print(monto * 2)

total = doble_mostrado(100) + 1
```

Salida:

```text
200
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
```

Se lee "no se puede sumar `NoneType` con `int`". Cuando veas `NoneType` en un error, lo primero es buscar una función a la que le falte `return`.

Otro tropiezo es olvidar los paréntesis. `print(comision)` no llama a nada: muestra la función misma, algo como esto:

```text
<function comision at 0x...>
```

### Devolver varios valores

Separa los valores con comas. Python los entrega como una tupla, que puedes repartir en variables:

```python
def resumir(montos):
    return sum(montos), len(montos)

total, cantidad = resumir([15000, 8990, 23000])
print(total, cantidad)
```

Salida:

```text
46990 3
```

### Funciones que responden sí o no

Una comparación ya es `True` o `False`, así que se puede devolver directamente:

```python
def es_grande(monto):
    return monto > 1_000_000

if es_grande(2_500_000):
    print("Enviar a revisión")
```

Salida:

```text
Enviar a revisión
```

Con nombres como `es_grande` o `tiene_fondos`, el `if` se lee como una frase.

<!-- ejercicio M2.4-05 -->

<!-- ejercicio M2.4-07 -->

<!-- ejercicio M2.4-08 -->

## 3. Argumentos y valores por defecto

### Por posición o por nombre

Además de entregar los argumentos en orden, puedes **nombrarlos**:

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

print(transferir("CTA-1", "CTA-2", 5000))
print(transferir(destino="CTA-2", monto=5000, origen="CTA-1"))
```

Salida:

```text
5000 de CTA-1 a CTA-2
5000 de CTA-1 a CTA-2
```

Con nombres, el orden deja de importar y se entiende qué es cada valor. Compara estas dos llamadas:

```text
exportar(datos, True, False)
exportar(datos, comprimir=True, borrar=False)
```

La primera obliga a ir a mirar la definición.

Puedes mezclar, con una regla: **primero los de posición, después los nombrados**.

```python
def transferir(origen, destino, monto):
    return f"{monto} de {origen} a {destino}"

transferir(origen="CTA-1", "CTA-2", 5000)
```

Salida:

```text
SyntaxError: positional argument follows keyword argument (tu_codigo.py, line 4)
```

### Valores por defecto

Si un dato casi siempre es el mismo, dale un valor en la definición. Quien llama puede omitirlo.

```python
def total_con_iva(neto, tasa=19):
    return neto + neto * tasa // 100

print(total_con_iva(1000))
print(total_con_iva(1000, 0))
print(total_con_iva(1000, tasa=10))
```

Salida:

```text
1190
1000
1100
```

En la definición, los parámetros sin valor por defecto van **primero**:

```python
def total_con_iva(tasa=19, neto):
    return neto + neto * tasa // 100
```

Salida:

```text
SyntaxError: parameter without a default follows parameter with a default (tu_codigo.py, line 1)
```

Un nombre mal escrito en la llamada no pasa inadvertido:

```python
def total_con_iva(neto, tasa=19):
    return neto + neto * tasa // 100

total_con_iva(1000, taza=10)
```

Salida:

```text
TypeError: total_con_iva() got an unexpected keyword argument 'taza'. Did you mean 'tasa'?
```

<!-- ejercicio M2.4-01 -->

<!-- ejercicio M2.4-09 -->

<!-- ejercicio M2.4-10 -->

## 4. El alcance de las variables

### Lo de adentro se queda adentro

El **alcance** de una variable es la parte del programa donde existe.

```python
def calcular():
    impuesto = 190
    return impuesto

calcular()
print(impuesto)
```

Salida:

```text
NameError: name 'impuesto' is not defined
```

`impuesto` es una variable **local**: nace cuando la función se ejecuta y desaparece cuando termina. Así dos funciones pueden usar `total` sin estorbarse. Lo que quieras sacar, devuélvelo con `return`.

### Leer una variable de afuera

Una función sí puede **leer** una variable **global**, es decir, definida fuera de toda función:

```python
TASA_IVA = 19

def iva(neto):
    return neto * TASA_IVA // 100

print(iva(1000))
```

Salida:

```text
190
```

Para un valor fijo como esta tasa está bien. Por costumbre se escribe en mayúsculas, para avisar que no se cambia.

### Asignar crea una variable local

```python
total = 0

def sumar(monto):
    total = total + monto

sumar(500)
```

Salida:

```text
UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
```

Como dentro de la función hay un `total =`, Python considera que `total` es local en **toda** la función. Entonces `total + monto` intenta leer una variable local que todavía no tiene valor.

Si el nombre local coincide con uno global, el local lo **tapa** sin tocarlo:

```python
saldo = 1000

def probar():
    saldo = 5
    print("dentro:", saldo)

probar()
print("fuera:", saldo)
```

Salida:

```text
dentro: 5
fuera: 1000
```

### La forma recomendada

Existe la instrucción `global`, que permite modificar la variable de afuera. Evítala: cuando cualquier función puede cambiar un dato, para saber por qué vale lo que vale hay que revisarlas todas.

Mejor que la función **reciba** lo que necesita y **devuelva** lo que produce:

```python
def sumar(total, monto):
    return total + monto

total = 0
total = sumar(total, 500)
total = sumar(total, 300)
print(total)
```

Salida:

```text
800
```

### Los nombres que ya trae Python

`print`, `len` o `sum` también son nombres, y puedes taparlos sin querer:

```python
sum = 0
print(sum([1, 2]))
```

Salida:

```text
TypeError: 'int' object is not callable
```

Se lee "un entero no se puede llamar": `sum` ya no es la función sino tu 0. No uses `sum`, `list`, `max` ni `input` como nombres de variables.

<!-- ejercicio M2.4-11 -->

<!-- ejercicio M2.4-12 -->

## 5. La biblioteca estándar

### import

Un **módulo** es un archivo de Python con funciones y valores listos para usar. La **biblioteca estándar** es el conjunto de módulos que viene con Python: no hay que instalar nada, solo importarlos.

```python
import math

print(math.ceil(100000 / 30000))
print(math.floor(3.9))
```

Salida:

```text
4
3
```

`import math` trae el módulo, y cada cosa se pide con un punto: `math.ceil` redondea hacia arriba y `math.floor`, hacia abajo. Para pagar 100.000 en cuotas de 30.000 hacen falta 4.

### from ... import

Para traer solo un nombre y usarlo sin prefijo:

```python
from datetime import date

hoy = date(2026, 12, 31)
print(hoy)
print(hoy.year, hoy.month, hoy.day)
print(hoy.weekday())
```

Salida:

```text
2026-12-31
2026 12 31
3
```

`weekday` devuelve el día de la semana contando el lunes como 0, así que 3 es jueves.

Las fechas llegan como texto en los archivos. `fromisoformat` convierte el formato `AAAA-MM-DD`, y dos fechas se pueden restar:

```python
from datetime import date

vence = date.fromisoformat("2026-12-10")
hoy = date.fromisoformat("2026-12-31")
print((hoy - vence).days)
```

Salida:

```text
21
```

### statistics

```python
import statistics

montos = [10, 12, 11, 13, 954]
print(statistics.mean(montos))
print(statistics.median(montos))
```

Salida:

```text
200
12
```

`mean` es el promedio y `median`, el valor del centro cuando están ordenados. Un solo monto enorme arrastra el promedio a 200, mientras la mediana sigue describiendo lo habitual. Con datos bancarios esa diferencia importa.

Sin datos no hay promedio:

```python
import statistics

print(statistics.mean([]))
```

Salida:

```text
StatisticsError: mean requires at least one data point
```

Puedes acortar un nombre con `as`, por ejemplo `import statistics as est`, y luego escribir `est.mean(...)`.

### reversed

Algunas funciones útiles no necesitan `import`. `reversed` recorre algo de atrás hacia adelante sin cambiarlo:

```python
for digito in reversed("123"):
    print(digito)
```

Salida:

```text
3
2
1
```

### Los que más vas a usar

| Módulo | Para qué | Dónde se ve |
| --- | --- | --- |
| `math` | Redondeos y funciones matemáticas | aquí |
| `statistics` | Promedio, mediana | aquí |
| `datetime` | Fechas y horas | aquí y M3.8 |
| `copy` | Copias completas | parte 6 |
| `collections` | Contar y agrupar | M2.24 |
| `csv`, `json`, `pathlib` | Archivos | M2.6 |
| `decimal` | Dinero con centavos | M3.8 |

Antes de escribir una función, busca si ya existe: la de la biblioteca está más probada que la tuya.

Si el nombre está mal escrito, el error es claro:

```python
import statistic
```

Salida:

```text
ModuleNotFoundError: No module named 'statistic'
```

<!-- ejercicio M2.4-04 -->

<!-- ejercicio M2.4-13 -->

## 6. Lo que una función recibe

### Puede modificar tus listas

En M2.3 viste que asignar una lista a otro nombre no la copia. Con los parámetros pasa igual:

```python
def agregar_cargo(movimientos):
    movimientos.append(-990)

cuenta = [1000, 500]
agregar_cargo(cuenta)
print(cuenta)
```

Salida:

```text
[1000, 500, -990]
```

```text
cuenta ────────┐
               ├──► [1000, 500]
movimientos ───┘
```

El parámetro es un segundo nombre para **la misma lista**. En cambio, asignar de nuevo el parámetro solo mueve ese nombre:

```python
def vaciar(montos):
    montos = []

datos = [1, 2]
vaciar(datos)
print(datos)
```

Salida:

```text
[1, 2]
```

Modificar (`append`, `remove`, `sort`, `d["clave"] = ...`) afecta a quien llamó. Reasignar (`=`) no. Los números y los textos nunca cambian, así que con ellos no hay sorpresas.

Una función que devuelve algo nuevo es más segura:

```python
def con_cargo(movimientos):
    return movimientos + [-990]

cuenta = [1000, 500]
print(con_cargo(cuenta))
print(cuenta)
```

Salida:

```text
[1000, 500, -990]
[1000, 500]
```

### copy no siempre basta

`copy` duplica la lista, pero no lo que hay dentro:

```python
cuentas = [{"id": "CTA-1", "saldo": 1000}]
copia = cuentas.copy()
copia[0]["saldo"] = 0
print(cuentas[0]["saldo"])
```

Salida:

```text
0
```

Las dos listas son distintas, pero apuntan al **mismo diccionario**. Para copiar todos los niveles existe `copy.deepcopy`:

```python
import copy

cuentas = [{"id": "CTA-1", "saldo": 1000}]
copia = copy.deepcopy(cuentas)
copia[0]["saldo"] = 0
print(cuentas[0]["saldo"])
```

Salida:

```text
1000
```

Cuesta más tiempo y memoria, así que úsala cuando de verdad vayas a modificar lo de adentro.

### La trampa del valor por defecto

```python
def registrar(monto, historial=[]):
    historial.append(monto)
    return historial

print(registrar(100))
print(registrar(200))
```

Salida:

```text
[100]
[100, 200]
```

La segunda llamada arrastró el dato de la primera. El valor por defecto se crea **una sola vez**, cuando se define la función, y todas las llamadas comparten esa lista. La solución es usar `None` y crear la lista adentro:

```python
def registrar(monto, historial=None):
    if historial is None:
        historial = []
    historial.append(monto)
    return historial

print(registrar(100))
print(registrar(200))
```

Salida:

```text
[100]
[200]
```

**Regla:** nunca uses una lista o un diccionario como valor por defecto.

<!-- ejercicio M2.4-03 -->

<!-- ejercicio M2.4-14 -->

<!-- ejercicio M2.4-15 -->

## 7. Tus propios módulos y paquetes

### Un archivo es un módulo

Cuando un programa crece, se reparte en archivos. Cualquier archivo `.py` es un módulo que otro puede importar, y su nombre es el del archivo sin `.py`.

Este es un módulo de ejemplo. Los botones **Ejecutar y modificar** de esta parte lo tienen disponible:

```python archivo=comisiones.py
TARIFA = 990

def comision(canal, monto):
    if canal == "app":
        return 0
    if monto >= 500000:
        return 0
    return TARIFA
```

Otro archivo lo importa y lo usa:

```python
import comisiones

print(comisiones.comision("sucursal", 300000))
print(comisiones.TARIFA)
```

Salida:

```text
990
990
```

También puedes traer solo lo que necesitas:

```python
from comisiones import comision

print(comision("app", 100))
```

Salida:

```text
0
```

Si pides un nombre que el módulo no tiene:

```python
from comisiones import calcular
```

Salida:

```text
ImportError: cannot import name 'calcular' from 'comisiones' (/work/comisiones.py)
```

Ahora la regla de la comisión vive en **un solo lugar**. Cambiar la tarifa es editar una línea, y todos los programas que importan el módulo quedan al día.

### Cuidado con los nombres

Al importar, Python mira la carpeta de tu programa antes que la biblioteca estándar (salvo unos pocos módulos que lleva integrados). Si llamas a un archivo tuyo `statistics.py` o `random.py`, tapa al módulo real y aparecen errores muy confusos.

### Paquetes: carpetas de módulos

Cuando hay muchos módulos, se agrupan en una carpeta. Una carpeta con un archivo `__init__.py` es un **paquete**. Python también acepta carpetas sin ese archivo en casos especiales, pero tú inclúyelo siempre.

```text
banco/
├── __init__.py
└── rut.py
```

```python archivo=banco/__init__.py
# Marca la carpeta como paquete. Puede estar vacío.
```

```python archivo=banco/rut.py
def limpiar(rut):
    sin_puntos = rut.replace(".", "")
    return sin_puntos.replace("-", "").upper()
```

El punto separa la carpeta del módulo:

```python
from banco import rut
from banco.rut import limpiar

print(rut.limpiar("12.345.678-5"))
print(limpiar("6-k"))
```

Salida:

```text
123456785
6K
```

En tu computador, estos archivos estarían en la carpeta del proyecto y ejecutarías el principal desde la terminal (M1.1) con `python cierre.py`. Las librerías que no vienen con Python se instalan aparte; eso se ve en M2.9.

<!-- ejercicio M2.4-16 -->

<!-- ejercicio M2.4-17 -->

## 8. Ejecutar o importar

### El problema

Al importar un módulo, Python **ejecuta todo el archivo** de arriba hacia abajo. Si dejaste una prueba suelta al final, se ejecuta también:

```python archivo=calculos.py
def doble(x):
    return x * 2

print("Probando:", doble(5))
```

```python
import calculos

print(calculos.doble(100))
```

Salida:

```text
Probando: 10
200
```

La línea "Probando" se coló en un programa que solo quería la función.

### __name__

Python guarda en la variable `__name__` cómo se está usando el archivo. En el que ejecutas directamente vale `"__main__"`:

```python
print(__name__)
```

Salida:

```text
__main__
```

En un archivo importado vale el nombre del módulo. Por eso se escribe:

```python archivo=calculos_limpio.py
def doble(x):
    return x * 2

if __name__ == "__main__":
    print("Probando:", doble(5))
```

```python
import calculos_limpio

print(calculos_limpio.doble(100))
```

Salida:

```text
200
```

El bloque del `if` se ejecuta con `python calculos_limpio.py`, pero no al importarlo.

| El archivo se | `__name__` es | Bloque |
| --- | --- | --- |
| ejecuta | `"__main__"` | Corre |
| importa | su nombre | Se salta |

### La forma habitual de un programa

```python
def main():
    print("Cierre del día")

if __name__ == "__main__":
    main()
```

Salida:

```text
Cierre del día
```

Arriba quedan las definiciones, que cualquiera puede importar, y `main` reúne lo que el programa hace cuando se ejecuta. Lo verás en casi todos los proyectos.

<!-- ejercicio M2.4-18 -->

## 9. Funciones que otros puedan usar

### Documentar

El texto entre tres comillas, en la primera línea del cuerpo, es la **documentación** de la función (*docstring*):

```python
def comision(monto):
    """Comisión en pesos de un giro; desde 500.000 no se cobra."""
    return 0 if monto >= 500000 else 990

print(comision.__doc__)
```

Salida:

```text
Comisión en pesos de un giro; desde 500.000 no se cobra.
```

Di qué entrega y qué reglas aplica. Los editores de código la muestran a quien use tu función.

### Anotaciones de tipo

Puedes indicar qué tipo esperas y cuál devuelves:

```python
def total(montos: list[int]) -> int:
    return sum(montos)

print(total([1, 2, 3]))
```

Salida:

```text
6
```

Son una ayuda para quien lee y para las herramientas, pero **Python no las comprueba** al ejecutar:

```python
def doble(x: int) -> int:
    return x * 2

print(doble("ab"))
```

Salida:

```text
abab
```

### Comprobar con assert

`assert` seguido de una condición no hace nada si es verdadera y detiene el programa si es falsa. Sirve para dejar escritos los casos que ya verificaste:

```python
def comision(monto):
    return 0 if monto >= 500000 else 990

assert comision(499999) == 990
assert comision(500000) == 0
print("Reglas correctas")
```

Salida:

```text
Reglas correctas
```

Los botones **Comprobar** de esta app funcionan así. No lo uses para rechazar datos que llegan de afuera: Python permite ejecutar un programa con los `assert` desactivados. Las pruebas en serio se ven en M2.10.

### Una buena función

| Regla | Por qué |
| --- | --- |
| Hace **una** cosa | Se entiende y se prueba sola |
| Su nombre lleva un verbo: `limpiar`, `calcular` | La llamada se lee como una orden |
| Recibe por parámetros y devuelve con `return` | Se puede reutilizar |
| No modifica lo que recibe sin avisar | No sorprende a quien la llama |

A una función que con la misma entrada da siempre la misma salida, y no cambia nada afuera, se le llama **función pura**. En un proceso de datos, mientras más pasos sean puros, más fácil es repetirlos cuando algo falla.

<!-- ejercicio M2.4-19 -->

## 10. Caso guiado: el cierre en funciones

### El caso

Llegan los giros como texto. Hay que limpiar cada monto, calcular las comisiones, sumar y dejar registrado lo que no se entendió. Cada tarea es una función:

```python
def limpiar_monto(texto):
    """Devuelve el monto como entero, o None si no es un número."""
    limpio = texto.strip().replace(".", "")
    if not limpio.isdigit():
        return None
    return int(limpio)

def comision(monto, tarifa=990, exento_desde=500000):
    """Comisión en pesos de un giro."""
    return 0 if monto >= exento_desde else tarifa

def cerrar(giros):
    """Resume una lista de montos escritos como texto."""
    resumen = {"total": 0, "comisiones": 0, "rechazados": []}
    for texto in giros:
        monto = limpiar_monto(texto)
        if monto is None:
            resumen["rechazados"].append(texto)
            continue
        resumen["total"] += monto
        resumen["comisiones"] += comision(monto)
    return resumen

print(cerrar(["300.000", " 750.000 ", "abc", "20.000"]))
```

Salida:

```text
{'total': 1070000, 'comisiones': 1980, 'rechazados': ['abc']}
```

**Por qué está así:**

- La tarifa está en **un solo lugar**. El problema del principio ya no puede ocurrir.
- `limpiar_monto` devuelve `None` y no 0: "no es un número" y "cero pesos" son cosas distintas.
- `cerrar` no muestra nada: devuelve el resumen, y quien la llama decide si imprimirlo, guardarlo o probarlo.
- Cada función se puede comprobar por separado. Si el total falla, sabes en cuál mirar.

### El dígito verificador del RUT

El último carácter de un RUT se calcula a partir de los demás, y sirve para detectar un número mal digitado. La regla se llama **módulo 11**. Para `12345678`:

| Paso | Valores |
| --- | --- |
| Dígitos, de derecha a izquierda | 8 7 6 5 4 3 2 1 |
| Multiplicar por 2 a 7, y repetir | 2 3 4 5 6 7 2 3 |
| Productos | 16 21 24 25 24 21 4 3 |
| Suma | 138 |
| Resto de 138 / 11 | 6 |
| 11 − resto | **5** |

Si el resultado es 11, el dígito es `0`; si es 10, es `K`. Que el dígito calce no prueba que la persona exista: solo que el número está bien escrito.

<!-- ejercicio M2.4-02 -->

<!-- ejercicio M2.4-20 -->

## Errores comunes

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| Aparece `None` | La función imprime o no tiene `return` | Devuelve el valor |
| `NoneType` en un error | Calculaste con lo que devolvió una función sin `return` | Revisa todos los caminos |
| `missing ... argument` | Faltó un dato en la llamada | Compara con la definición |
| `unexpected keyword argument` | Nombre de parámetro mal escrito | Cópialo de la definición |
| `UnboundLocalError` | Asignaste dentro un nombre de afuera | Recíbelo y devuélvelo |
| `not callable` | Una variable tapó una función | Cambia el nombre de la variable |
| Datos que se acumulan entre llamadas | Lista como valor por defecto | Usa `None` |
| La lista original cambió | La función la modificó | Devuelve una nueva o copia |
| `ModuleNotFoundError` | Nombre mal escrito | Revisa el nombre del archivo |

## En una entrevista

<details>
<summary>¿Qué diferencia hay entre parámetro y argumento?</summary>

El parámetro es el nombre declarado en la definición. El argumento es el valor que se entrega en una llamada.

</details>

<details>
<summary>¿Por qué es un problema usar una lista como valor por defecto?</summary>

Porque se crea una sola vez, al definir la función, y todas las llamadas que no entregan ese dato comparten la misma lista. Se usa `None` y se crea dentro.

</details>

<details>
<summary>¿Qué diferencia hay entre una copia superficial y una profunda?</summary>

La superficial duplica la lista o el diccionario, pero sus elementos siguen siendo los mismos. La profunda (`copy.deepcopy`) duplica también lo que hay dentro.

</details>

<details>
<summary>¿Para qué sirve <code>if __name__ == "__main__":</code>?</summary>

Para que un bloque se ejecute solo cuando el archivo se ejecuta directamente y no cuando otro lo importa.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Definir | `def nombre(a, b=2):` |
| Devolver | `return valor` |
| Varios resultados | `return a, b` |
| Llamar por nombre | `nombre(b=3, a=1)` |
| Importar | `import math`, `from datetime import date` |
| Módulo propio | un archivo `.py` |
| Paquete | una carpeta con `__init__.py` |
| Solo al ejecutar | `if __name__ == "__main__":` |
| Copia completa | `copy.deepcopy(x)` |

## Para profundizar

- Tutorial oficial, funciones y control de flujo: https://docs.python.org/es/3/tutorial/controlflow.html
- Tutorial oficial, módulos y paquetes: https://docs.python.org/es/3/tutorial/modules.html
- Índice de la biblioteca estándar: https://docs.python.org/es/3/library/index.html
- Guía de docstrings, PEP 257 (en inglés): https://peps.python.org/pep-0257/
- Lo que este módulo **no** cubre: `lambda`, `*args` y `**kwargs`, closures y decoradores (M2.24), capturar errores con `try` (M2.5), programar con clases (M2.8), instalar librerías y entornos virtuales (M2.9), pruebas automáticas (M2.10) y recursión (M2.12).
