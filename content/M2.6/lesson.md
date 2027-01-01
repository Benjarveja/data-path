Antes de este módulo necesitas M2.3 y M2.4: listas, diccionarios y funciones. También ayuda recordar los tres tipos de error de M2.2: de sintaxis, de ejecución y de lógica.

## Por qué importa

Son las tres de la mañana y corre la carga de transferencias del banco: 200.000 filas. En la fila 3, el monto viene escrito `15.000`, con un punto. El programa se detiene ahí y las otras 199.997 filas quedan sin cargar.

Alguien "lo arregla" haciendo que el programa ignore cualquier error. Ahora la carga termina todas las noches sin quejarse, y nadie nota que faltan filas hasta que un cliente reclama por una transferencia que no aparece.

Los dos finales son malos. Lo que quieres es un programa que aparte lo que está mal, diga por qué, siga con lo demás y se detenga cuando de verdad no sabe qué hacer. Y cuando algo falle igual, necesitas encontrar la causa sin adivinar.

## Qué vas a lograr

- Manejar **excepciones** sin esconder problemas.
- Lanzar errores y crear tus propios tipos de error.
- Leer un **traceback** de principio a fin.
- Depurar con un método, y no probando cambios al azar.
- Entender código que escribió otra persona.

## 1. Cuando algo falla: excepciones

### El problema

```python
montos = ["1500", "900", "15.000", "700"]
total = 0
for texto in montos:
    total += int(texto)
    print("Sumado", texto)
print("Total:", total)
```

Salida:

```text
Sumado 1500
Sumado 900
ValueError: invalid literal for int() with base 10: '15.000'
```

Se sumaron dos montos, el tercero falló y todo lo que venía después **nunca se ejecutó**: ni el cuarto monto ni el total.

### La idea

Cuando Python no puede cumplir una instrucción, **lanza una excepción**. Una excepción es un valor que describe el problema: tiene un **tipo** (`ValueError`) y un **mensaje** con el detalle.

Si nadie se hace cargo de ella, el programa termina. "Hacerse cargo" se llama **atrapar** la excepción.

| Excepción | Cuándo aparece |
| --- | --- |
| `ValueError` | El tipo sirve, el valor no: `int("abc")` |
| `TypeError` | Tipos incompatibles: `"1" + 1` |
| `KeyError` | La clave no está en el diccionario |
| `IndexError` | La posición no existe en la lista |
| `ZeroDivisionError` | Dividiste por cero |
| `AttributeError` | El valor no tiene ese método |
| `NameError` | Ese nombre no existe |

### La excepción sube

Una excepción no se queda en la función donde nació. Sube a la función que la llamó, y de ahí a la que llamó a esa, hasta que alguien la atrape o se acabe el programa:

```text
 cargar_dia()
   └─ cargar_fila()
        └─ int("15.000")
             ✗ ValueError

 El error sube:
 int → cargar_fila → cargar_dia
```

```python
def cargar_fila(texto):
    monto = int(texto)
    print("Fila cargada:", monto)

def cargar_dia(filas):
    for texto in filas:
        cargar_fila(texto)
    print("Día terminado")

cargar_dia(["1500", "15.000"])
```

Salida:

```text
Fila cargada: 1500
ValueError: invalid literal for int() with base 10: '15.000'
```

El mensaje `Día terminado` no aparece. El error nació dentro de `int`, pasó por `cargar_fila`, pasó por `cargar_dia` y, como nadie lo atrapó, terminó el programa.

Que suba es útil: puedes atraparlo en el lugar donde **sepas qué hacer** con él, aunque no sea donde nació.

<!-- ejercicio M2.6-06 -->

## 2. try y except: atrapar

### El problema

Quieres que un monto mal escrito no detenga el programa.

### La idea

Pones dentro de `try` lo que puede fallar, y dentro de `except` qué hacer si falla:

```python
texto = "15.000"
try:
    monto = int(texto)
    print("Convertido")
except ValueError:
    monto = None
    print("No es un entero:", texto)
print("El programa sigue. monto =", monto)
```

Salida:

```text
No es un entero: 15.000
El programa sigue. monto = None
```

Fíjate en que `Convertido` no aparece. Cuando una línea dentro de `try` falla, Python **abandona el resto del bloque** y salta al `except`.

```text
        try
         │
   ┌─────┴─────┐
 falla      no falla
   │           │
 except   termina el try
   └─────┬─────┘
    sigue el programa
```

### Dentro de una función

Lo habitual es encerrar la conversión en una función que responda algo claro cuando no se puede:

```python
def a_monto(texto):
    try:
        return int(texto)
    except ValueError:
        return None

for texto in ["1500", "abc", " 900 "]:
    print(repr(texto), "->", a_monto(texto))
```

Salida:

```text
'1500' -> 1500
'abc' -> None
' 900 ' -> 900
```

`repr` muestra el texto **con sus comillas**, así se ven los espacios. Además, `int` ignora los espacios de los extremos: por eso `' 900 '` funciona.

### El error típico: atrapar otro tipo

`except` solo atrapa el tipo que nombras (y sus casos particulares). Si ocurre otro, sigue subiendo:

```python
fila = {"cuenta": "CTA-1"}
try:
    monto = int(fila["monto"])
except ValueError:
    monto = 0
```

Salida:

```text
KeyError: 'monto'
```

El `except` esperaba un `ValueError` y llegó un `KeyError`, porque la clave no está.

Y un `try` sin `except` no es válido:

```python
try:
    monto = int("1")
print(monto)
```

Salida:

```text
SyntaxError: expected 'except' or 'finally' block (tu_codigo.py, line 3)
```

<!-- ejercicio M2.6-01 -->

## 3. Atrapa solo lo que sabes resolver

### El problema

Es tentador escribir un `except` que atrape todo. Mira lo que pasa:

```python
montos = ["1500", "900"]
total = 0
for texto in montos:
    try:
        total += int(texo)
    except Exception:
        pass
print("Total:", total)
```

Salida:

```text
Total: 0
```

Los dos montos son correctos y el total es 0. El motivo es un error de tipeo: dice `texo` en vez de `texto`. Python lanzó un `NameError` en cada vuelta, `except Exception` lo atrapó y `pass` lo botó. El programa "funciona" y entrega un número falso.

`Exception` es el tipo general: casi todos los errores son casos particulares de él. Un `except:` sin tipo es todavía peor, porque atrapa hasta la orden de interrumpir el programa.

**La regla:** atrapa un error solo si sabes qué hacer con él. Si no, déjalo subir. Un programa que se detiene avisa; uno que sigue con datos malos, no.

### Varios tipos, varias respuestas

Puedes poner un `except` por cada problema que esperas:

```python
def leer(fila):
    try:
        return int(fila["monto"])
    except KeyError:
        return "falta el monto"
    except ValueError:
        return "monto ilegible"

print(leer({"monto": "1500"}))
print(leer({"cuenta": "CTA-1"}))
print(leer({"monto": "abc"}))
```

Salida:

```text
1500
falta el monto
monto ilegible
```

Como máximo se ejecuta **uno**: el primero que calce. Si dos problemas se resuelven igual, van juntos en una tupla: `except (KeyError, ValueError):`.

### Ver qué pasó: as

Con `as` le das un nombre a la excepción, para leer su mensaje y su tipo:

```python
for fila in [{"monto": "abc"}, {}]:
    try:
        int(fila["monto"])
    except (KeyError, ValueError) as error:
        print(type(error).__name__, "|", error)
```

Salida:

```text
ValueError | invalid literal for int() with base 10: 'abc'
KeyError | 'monto'
```

`type(error).__name__` entrega el nombre del tipo como texto. Guardar ese detalle es la diferencia entre "falló una fila" y saber por qué.

### El orden importa

Como `Exception` incluye a casi todos, si lo pones primero los demás nunca se alcanzan:

```python
try:
    int("abc")
except Exception:
    print("Algo falló")
except ValueError:
    print("Monto ilegible")
```

Salida:

```text
Algo falló
```

Escribe siempre **lo específico primero**.

<!-- ejercicio M2.6-05 -->

<!-- ejercicio M2.6-07 -->

## 4. Cargar sin detenerse: try dentro del ciclo

### El problema

Quieres cargar todas las filas buenas y apartar las malas. Dónde pones el `try` cambia el resultado.

Con el `try` **fuera** del ciclo, el primer error sale del ciclo:

```python
total = 0
try:
    for texto in ["100", "x", "300"]:
        total += int(texto)
except ValueError:
    print("Falló una fila")
print(total)
```

Salida:

```text
Falló una fila
100
```

El 300 nunca se sumó. Con el `try` **dentro** del ciclo, el error afecta solo a esa vuelta:

```python
total = 0
for texto in ["100", "x", "300"]:
    try:
        total += int(texto)
    except ValueError:
        print("Fila rechazada:", repr(texto))
print(total)
```

Salida:

```text
Fila rechazada: 'x'
400
```

### Apartar en vez de imprimir

Un mensaje en pantalla se pierde. Guarda las rechazadas, con el número de línea y el motivo, para que alguien las revise:

```python
filas = ["100", "x", "300", ""]
cargadas = []
rechazadas = []
for numero, texto in enumerate(filas, start=1):
    try:
        cargadas.append(int(texto))
    except ValueError:
        rechazadas.append((numero, texto))

print("Cargadas:", cargadas)
print("Rechazadas:", rechazadas)
print("Cuadra:", len(filas) == len(cargadas) + len(rechazadas))
```

Salida:

```text
Cargadas: [100, 300]
Rechazadas: [(2, 'x'), (4, '')]
Cuadra: True
```

La última línea es una **cuadratura**: comprobar que las cuentas cierran. Lo que entró tiene que ser igual a lo cargado más lo rechazado. Si no cuadra, se perdieron filas en el camino.

### El error típico: usar lo que no se llegó a crear

Si la línea que falla es la que crea la variable, la variable no existe:

```python
try:
    monto = int("x")
except ValueError:
    print("Rechazado")
print(monto)
```

Salida:

```text
Rechazado
NameError: name 'monto' is not defined
```

Dentro de un ciclo es peor: la variable puede conservar el valor de **la vuelta anterior** y cargarse dos veces. Usa el valor dentro del `try`, como en el ejemplo de las filas.

<!-- ejercicio M2.6-03 -->

<!-- ejercicio M2.6-08 -->

## 5. else y finally

### El problema

Hay cosas que solo deben pasar si **no** hubo error, y otras que deben pasar **siempre**, como cerrar lo que abriste o anotar que el proceso terminó.

### La idea

| Bloque | Cuándo corre |
| --- | --- |
| `try` | Siempre; es lo que puede fallar |
| `except Tipo` | Solo si ocurre ese error |
| `else` | Solo si no hubo error |
| `finally` | Siempre, haya o no error |

```python
def convertir(texto):
    try:
        monto = int(texto)
    except ValueError:
        print("  rechazado")
    else:
        print("  aceptado:", monto)
    finally:
        print("  fin de", texto)

convertir("10")
convertir("x")
```

Salida:

```text
  aceptado: 10
  fin de 10
  rechazado
  fin de x
```

### ¿Por qué else y no dentro del try?

Para que el `try` sea **corto**. Si metes muchas líneas dentro, un `ValueError` puede venir de cualquiera, y tu `except` creerá que vino de la que imaginabas:

```python
tasas = {"CL": "19", "PE": "dieciocho"}
texto = "1000"
pais = "PE"
try:
    monto = int(texto)
    tasa = int(tasas[pais])
    print(monto * tasa // 100)
except ValueError:
    print("Monto ilegible:", texto)
```

Salida:

```text
Monto ilegible: 1000
```

El monto está perfecto. El problema es la tasa de `PE`, y el mensaje manda a revisar lo que no es. Con un `try` que encierre solo la conversión del monto, y el resto en `else`, la tasa mala habría detenido el programa mostrando su verdadero mensaje.

### finally corre incluso si nadie atrapa

```python
def procesar(texto):
    try:
        return int(texto)
    finally:
        print("Proceso terminado")

print(procesar("5"))
procesar("x")
```

Salida:

```text
Proceso terminado
5
Proceso terminado
ValueError: invalid literal for int() with base 10: 'x'
```

Aquí no hay `except`: el error sigue subiendo, pero antes se ejecuta `finally`. Fíjate también en que corre **antes** de que el `return` entregue el valor.

No pongas `return` dentro de `finally`: borraría el error que venía subiendo. Python avisa con un `SyntaxWarning`.

Para archivos hay una forma más corta de asegurar el cierre, `with`, que verás en M2.7.

<!-- ejercicio M2.6-09 -->

<!-- ejercicio M2.6-10 -->

## 6. Lanzar errores: raise

### El problema

Un monto de `-5000` es un entero válido: `int` no se queja. Pero para el banco una transferencia negativa no existe. Python no conoce las reglas del negocio; tienes que avisarlo tú.

### La idea

`raise` lanza una excepción con el tipo y el mensaje que elijas:

```python
def validar(monto):
    if monto <= 0:
        raise ValueError(f"Monto no positivo: {monto}")
    return monto

print(validar(5000))
print(validar(-5000))
```

Salida:

```text
5000
ValueError: Monto no positivo: -5000
```

`raise` termina la función en el acto, igual que `return`, pero en vez de entregar un valor manda un error hacia arriba.

Un buen mensaje incluye **el valor que falló**. "Monto inválido" obliga a buscarlo; "Monto no positivo: -5000" ya lo dice.

### ¿Por qué no devolver None o -1?

Porque quien llama puede olvidar revisarlo, y el valor especial se cuela en las cuentas:

```python
def validar(monto):
    if monto <= 0:
        return -1
    return monto

montos = [5000, -300, 2000]
print(sum(validar(m) for m in montos))
```

Salida:

```text
6999
```

El total salió mal por uno y nada avisó. Una excepción no se puede ignorar por descuido.

`None` sí sirve cuando "no hay dato" es una respuesta esperada y quien llama la revisa, como en `a_monto`. Para algo que **no debería pasar**, usa `raise`.

### Volver a lanzar

A veces quieres dejar constancia y que el error siga su camino. Un `raise` solo, dentro del `except`, lanza el mismo error:

```python
try:
    int("x")
except ValueError:
    print("Anotado en la bitácora")
    raise
```

Salida:

```text
Anotado en la bitácora
ValueError: invalid literal for int() with base 10: 'x'
```

### El error típico

No se puede lanzar un texto suelto:

```python
raise "monto inválido"
```

Salida:

```text
TypeError: exceptions must derive from BaseException
```

Tiene que ser una excepción: `raise ValueError("monto inválido")`.

¿Y `assert`, que viste en M2.4? Sirve para comprobar **tu propio código**. Para rechazar datos que llegan de afuera se usa `raise`.

<!-- ejercicio M2.6-11 -->

## 7. Tus propias excepciones

### El problema

Un giro puede fallar porque el monto está mal escrito o porque no alcanza el saldo. Son cosas distintas: lo primero es un dato dañado, lo segundo es una regla del banco. Si ambas son `ValueError`, quien llama no puede distinguirlas.

### La idea

Creas un tipo de error con tu propio nombre:

```python
class SaldoInsuficiente(Exception):
    pass

def girar(saldo, monto):
    if monto > saldo:
        raise SaldoInsuficiente(f"Saldo {saldo}, giro {monto}")
    return saldo - monto

try:
    girar(1000, 5000)
except SaldoInsuficiente as error:
    print("Rechazado:", error)
```

Salida:

```text
Rechazado: Saldo 1000, giro 5000
```

Las dos primeras líneas son todo lo que necesitas por ahora:

- `class SaldoInsuficiente` crea un tipo nuevo con ese nombre.
- `(Exception)` dice que es un caso particular de `Exception`, y por eso se puede lanzar y atrapar.
- `pass` dice que no le agregas nada más.

Las clases sirven para mucho más, y eso se ve en M2.9.

### Una familia de errores

Un error propio puede ser un caso particular de otro error propio. Así atrapas la familia completa o solo uno:

```python
class ErrorCarga(Exception):
    pass

class FilaInvalida(ErrorCarga):
    pass

class CuentaDesconocida(ErrorCarga):
    pass

for tipo in [FilaInvalida, CuentaDesconocida]:
    try:
        raise tipo("línea 7")
    except ErrorCarga as error:
        print(type(error).__name__, "|", error)
```

Salida:

```text
FilaInvalida | línea 7
CuentaDesconocida | línea 7
```

`except ErrorCarga` atrapa cualquier problema de la carga, y deja pasar un `NameError` o un `TypeError`, que serían fallas de tu programa.

### No pierdas la causa: from

Es común traducir un error técnico a uno del negocio. Con `from` el original queda guardado:

```python
class FilaInvalida(Exception):
    pass

def leer_monto(texto):
    try:
        return int(texto)
    except ValueError as error:
        raise FilaInvalida(f"Monto ilegible: {texto!r}") from error

try:
    leer_monto("15.000")
except FilaInvalida as error:
    print(error)
    print("Causa:", error.__cause__)
```

Salida:

```text
Monto ilegible: '15.000'
Causa: invalid literal for int() with base 10: '15.000'
```

El `!r` dentro de un f-string hace lo mismo que `repr`: muestra el valor con comillas. `__cause__` guarda la excepción original, y el traceback mostrará las dos.

<!-- ejercicio M2.6-04 -->

<!-- ejercicio M2.6-12 -->

## 8. Pedir perdón o pedir permiso

### El problema

En M2.2 usaste `isdigit` para preguntar antes de convertir. Ahora también puedes intentarlo directamente y atrapar el error. ¿Cuál conviene?

### Las dos formas

```python
texto = "-500"

# Pedir permiso: revisar antes
if texto.isdigit():
    print("permiso:", int(texto))
else:
    print("permiso: rechazado")

# Pedir perdón: intentar y atrapar
try:
    print("perdón:", int(texto))
except ValueError:
    print("perdón: rechazado")
```

Salida:

```text
permiso: rechazado
perdón: -500
```

`-500` es un entero válido, pero `isdigit` pregunta otra cosa: si **todos** los caracteres son dígitos, y el signo no lo es. La revisión previa no coincide con lo que `int` acepta, y se pierde un movimiento.

También falla al revés: hay caracteres que `isdigit` aprueba y `int` rechaza.

```python
texto = "²"
print(texto.isdigit())
print(int(texto))
```

Salida:

```text
True
ValueError: invalid literal for int() with base 10: '²'
```

La forma de intentar y atrapar se conoce como **EAFP**, por la frase en inglés "es más fácil pedir perdón que permiso". Es muy común en Python.

| Usa | Cuando |
| --- | --- |
| `try` | La única forma segura de saber si funciona es hacerlo: convertir, abrir un archivo |
| `if` | La condición es simple y exacta: `monto > saldo`, la lista está vacía |

Para los diccionarios ya conoces algo más corto que las dos: `fila.get("canal", "sin dato")`.

<!-- ejercicio M2.6-13 -->

## 9. Leer el traceback

### El problema

Ves un error, pero está tres funciones más adentro de lo que escribiste. La app muestra el tipo, la línea y el mensaje. En tu computador verás algo más largo: el **traceback**, el recorrido que hizo el programa hasta fallar.

### Un traceback real

El módulo `traceback` permite imprimirlo después de atrapar el error:

```python
import traceback

def sumar(textos):
    total = 0
    for texto in textos:
        total += int(texto)
    return total

try:
    sumar(["1500", "2.000"])
except ValueError:
    traceback.print_exc()
```

Salida:

```text
Traceback (most recent call last):
  File "tu_codigo.py", line 10, in <module>
    sumar(["1500", "2.000"])
    ~~~~~^^^^^^^^^^^^^^^^^^^
  File "tu_codigo.py", line 6, in sumar
    total += int(texto)
             ~~~^^^^^^^
ValueError: invalid literal for int() with base 10: '2.000'
```

### Cómo se lee: de abajo hacia arriba

```text
 Traceback (most recent...)
   línea 10, <module>  ◄ 3.º
   línea 6, en sumar   ◄ 2.º
 ValueError: '2.000'   ◄ 1.º
```

1. **La última línea:** el tipo y el mensaje. Dice *qué* pasó.
2. **El bloque justo encima:** archivo, línea y función donde se notó. Las marcas `^` señalan la parte exacta.
3. **Hacia arriba:** quién llamó a quién. `<module>` es tu programa principal, fuera de toda función.

Cuando hay librerías de por medio, las líneas de abajo pueden ser de código ajeno. Sube hasta **la primera línea que sea tuya**: ahí suele estar la pista.

### Dos errores encadenados

Con `from` aparecen dos bloques, separados por una frase:

```text
Traceback (most recent call last):
  ...
ValueError: invalid literal ...

The above exception was the direct cause of the following exception:

Traceback (most recent call last):
  ...
FilaInvalida: fila 3
```

El de **arriba** es la causa original y el de **abajo**, lo que terminó saliendo.

Si la frase es `During handling of the above exception, another exception occurred`, el segundo error ocurrió **dentro de tu `except`**, sin que lo hayas encadenado a propósito.

### Se nota en un lugar y nace en otro

La línea del traceback dice dónde explotó, no siempre dónde está la falla:

```python
def buscar_tasa(canal):
    tasas = {"app": 0, "web": 1}
    if canal in tasas:
        return tasas[canal]

tasa = buscar_tasa("APP")
print(1000 * tasa)
```

Salida:

```text
TypeError: unsupported operand type(s) for *: 'int' and 'NoneType'
```

El error aparece en la multiplicación, pero la multiplicación está bien. `NoneType` es la pista: algo vale `None`. Viene de `buscar_tasa`, que no tiene `return` para un canal que no conoce, y una función sin `return` entrega `None`. La pregunta útil es **de dónde salió ese valor**.

<!-- ejercicio M2.6-14 -->

<!-- ejercicio M2.6-15 -->

## 10. Depurar con método

### El problema

El programa falla, cambias algo, falla distinto, cambias otra cosa. Después de una hora no sabes qué arregla qué.

**Depurar** es encontrar y corregir la causa de un error. Se hace como una investigación:

```text
 1. Reproducir
      ▼
 2. Suponer una causa
      ▼
 3. Comprobarla
      ▼  (si no era, vuelve al 2)
 4. Cambiar una cosa
      ▼
 5. Dejar una prueba
```

1. **Reproduce** el error con el caso más pequeño que puedas.
2. Formula una **hipótesis**: "creo que el monto llega con un punto".
3. **Compruébala** mirando el valor real, sin cambiar todavía nada.
4. Corrige **una** cosa y vuelve a ejecutar.
5. Deja una **prueba**, por ejemplo un `assert`, para que no vuelva.

### Mirar el valor real: repr

`print` puede esconder justo lo que buscas:

```python
leido = "15000\ufeff"
print(leido)
print(repr(leido))
```

Salida:

```text
15000﻿
'15000\ufeff'
```

A simple vista es `15000`, pero tiene un carácter invisible, `\ufeff`. Lo dejan algunos programas al guardar archivos, y `int` no lo acepta. `strip` tampoco lo quita: hay que reemplazarlo.

```python
leido = "15000\ufeff"
print(len(leido), len(leido.strip()))
print(int(leido.replace("\ufeff", "")))
```

Salida:

```text
6 6
15000
```

Cuando dos textos "iguales" no calzan, imprime su `repr`.

### Achicar el caso

Con 200.000 filas no se puede mirar una por una. Prueba con la mitad: si falla, el problema está ahí; si no, en la otra. Repite. En 18 pasos quedas con una sola fila.

### Y la prueba al final

```python
def a_monto(texto):
    return int(texto.replace("\ufeff", ""))

assert a_monto("15000\ufeff") == 15000
assert a_monto("900") == 900
print("El caso que falló quedó vigilado")
```

Salida:

```text
El caso que falló quedó vigilado
```

<!-- ejercicio M2.6-02 -->

<!-- ejercicio M2.6-16 -->

<!-- ejercicio M2.6-17 -->

## 11. El depurador

### El problema

Con `print` tienes que adivinar de antemano qué quieres mirar, agregar líneas, ejecutar otra vez y después borrarlas.

### La idea

Un **depurador** detiene el programa en una línea y te deja mirar las variables y avanzar paso a paso. Python trae uno, `pdb`. Escribes `breakpoint()` donde quieres parar.

**En esta app no funciona.** El navegador no tiene un teclado conectado al programa, y verás `OSError: [Errno 29] I/O error`. Aquí depura con `print` y `repr`, y usa `breakpoint()` en tu computador.

### Una sesión

Con este archivo `cierre.py`:

```text
def total(montos):
    suma = 0
    for monto in montos:
        breakpoint()
        suma += int(monto)
    return suma

print(total(["1500", "900 "]))
```

Al ejecutarlo se detiene y espera tus órdenes (la ruta del archivo está acortada):

```text
> cierre.py(4)total()
-> breakpoint()
(Pdb) p monto
'1500'
(Pdb) p suma
0
(Pdb) n
> cierre.py(5)total()
-> suma += int(monto)
(Pdb) c
> cierre.py(4)total()
-> breakpoint()
(Pdb) p monto, suma
('900 ', 1500)
```

`(Pdb)` indica que el programa está detenido. La flecha `->` muestra la línea en que está. Y `p` muestra los textos con comillas, igual que `repr`: ahí se ve el espacio de `'900 '`.

| Orden | Qué hace |
| --- | --- |
| `p algo` | Muestra el valor de una expresión |
| `n` | Ejecuta la línea actual y para en la siguiente |
| `s` | Entra en la función que se llama en esa línea |
| `c` | Continúa hasta el próximo `breakpoint()` |
| `l` | Muestra el código alrededor |
| `w` | Muestra quién llamó a quién |
| `q` | Sale y termina el programa (puede pedir que confirmes) |

También puedes partir el programa bajo el depurador, sin tocar el código, con `python -m pdb cierre.py`. Se detiene antes de la primera línea; escribe `c` para que corra y, si falla, quedará detenido en el error para que mires.

Antes de guardar tu trabajo, **borra los `breakpoint()`**. Uno olvidado deja un proceso nocturno esperando a alguien que está durmiendo.

<!-- ejercicio M2.6-18 -->

## 12. Leer código ajeno

### El problema

Tu primera tarea no será escribir desde cero. Será cambiar un programa que escribió alguien que ya no está.

### Una forma de entrarle

1. **Busca el punto de entrada:** dónde empieza a ejecutarse, por ejemplo el bloque `if __name__ == "__main__":`.
2. **Sigue un caso concreto**, con un dato pequeño. No intentes entender todo a la vez.
3. **Anota** qué recibe y qué devuelve cada función.
4. **Ejecútalo** y comprueba tus suposiciones con `print`.
5. **No cambies nada** hasta poder explicar qué hace.

### Ejemplo

```python
def f(x):
    return x.strip().lower()

def g(filas):
    r = {}
    for a in filas:
        c, m = a.split(";")
        r[f(c)] = r.get(f(c), 0) + int(m)
    return r

print(g(["App;100", "web;50", "APP ;25"]))
```

Salida:

```text
{'app': 125, 'web': 50}
```

Los nombres no ayudan, así que sigue la primera fila, `"App;100"`:

| Paso | Valor |
| --- | --- |
| `a.split(";")` | `c = "App"`, `m = "100"` |
| `f(c)` | `"app"` |
| `r.get("app", 0)` | `0` |
| Queda guardado | `{"app": 100}` |

Ahora se entiende: `f` limpia el nombre del canal y `g` totaliza por canal. Recién entonces puedes ponerle nombres que lo digan:

```python
def limpiar_canal(texto):
    return texto.strip().lower()

def totales_por_canal(filas):
    totales = {}
    for fila in filas:
        canal, monto = fila.split(";")
        canal = limpiar_canal(canal)
        totales[canal] = totales.get(canal, 0) + int(monto)
    return totales

print(totales_por_canal(["App;100", "web;50", "APP ;25"]))
```

Salida:

```text
{'app': 125, 'web': 50}
```

La misma salida que antes es la señal de que no rompiste nada.

<!-- ejercicio M2.6-19 -->

## 13. Caso guiado: la carga de la noche

Llegan pagos como `id;cuenta;monto`. Hay que cargar los correctos, apartar los demás con su motivo, no detenerse por una fila mala y demostrar que no se perdió ninguna.

```python
class FilaInvalida(Exception):
    pass

CUENTAS = {"CTA-1", "CTA-2"}

def leer_pago(linea):
    """Devuelve (id, cuenta, monto) o lanza FilaInvalida."""
    try:
        identificador, cuenta, texto = linea.split(";")
        monto = int(texto)
    except ValueError as error:
        raise FilaInvalida("formato ilegible") from error
    if cuenta not in CUENTAS:
        raise FilaInvalida(f"cuenta desconocida: {cuenta}")
    if monto <= 0:
        raise FilaInvalida(f"monto no positivo: {monto}")
    return identificador, cuenta, monto

def cargar(lineas):
    pagos, rechazadas = [], []
    for numero, linea in enumerate(lineas, start=1):
        try:
            pago = leer_pago(linea)
        except FilaInvalida as error:
            rechazadas.append((numero, str(error)))
        else:
            pagos.append(pago)
    return pagos, rechazadas

lineas = [
    "P1;CTA-1;15000",
    "P2;CTA-9;200",
    "P3;CTA-2;15.000",
    "P4;CTA-2;-50",
    "P5;CTA-2;8990",
]
try:
    pagos, rechazadas = cargar(lineas)
    print("Cargados:", len(pagos))
    print("Total:", sum(monto for _, _, monto in pagos))
    for numero, motivo in rechazadas:
        print(f"Línea {numero}: {motivo}")
    assert len(lineas) == len(pagos) + len(rechazadas)
finally:
    print("Proceso terminado")
```

Salida:

```text
Cargados: 2
Total: 23990
Línea 2: cuenta desconocida: CTA-9
Línea 3: formato ilegible
Línea 4: monto no positivo: -50
Proceso terminado
```

`str(error)` entrega el mensaje de la excepción como texto. Y si una función debe calcular sobre un diccionario sin cambiar el original, trabaja sobre una copia: los diccionarios tienen `copy()`, igual que las listas (M2.3).

**Por qué está así:**

- `leer_pago` decide si una fila sirve, y `cargar` decide qué hacer con las que no. Cada función tiene un solo motivo para cambiar.
- Toda fila mala sale como `FilaInvalida`, así que `cargar` atrapa **solo eso**. Un `NameError` por un tipeo detendría el programa, como debe ser.
- El `try` de `leer_pago` encierra únicamente lo que puede lanzar `ValueError`.
- El `assert` es la cuadratura: comprueba tu código, no los datos.
- `finally` deja constancia del término aunque la cuadratura falle.

<!-- ejercicio M2.6-20 -->

## Errores comunes

| Lo que ves o haces | Causa probable | Qué hacer |
| --- | --- | --- |
| `except Exception: pass` | Se esconden fallas de tu propio código | Atrapa un tipo concreto |
| El error aparece aunque hay `except` | Nombraste otro tipo | Lee el tipo en el mensaje |
| Faltan filas después de un error | El `try` está fuera del ciclo | Ponlo dentro |
| `name ... is not defined` tras un `try` | La línea que creaba la variable falló | Usa el valor dentro del `try` o en `else` |
| El mensaje apunta a otra cosa | El `try` es demasiado largo | Encierra solo lo necesario |
| `exceptions must derive from BaseException` | `raise` con un texto | Usa `raise ValueError(...)` |
| `... and 'NoneType'` | Una función no devolvió nada | Busca de dónde salió el `None` |
| Dos textos iguales no calzan | Espacios o caracteres invisibles | Imprime `repr` |
| `OSError` al usar `breakpoint()` | La app no permite el depurador | Usa `print` |

## En una entrevista

<details>
<summary>¿Qué diferencia hay entre <code>else</code> y <code>finally</code>?</summary>

`else` corre solo si el `try` no lanzó ningún error. `finally` corre siempre, haya error o no, se atrape o no.

</details>

<details>
<summary>¿Por qué es mala idea <code>except Exception: pass</code>?</summary>

Oculta cualquier falla, también los errores de programación. El proceso parece correcto y produce datos incompletos o falsos, que se descubren tarde.

</details>

<details>
<summary>En una carga de datos, ¿qué haces con una fila mala?</summary>

La aparto con su número y el motivo, sigo con las demás, y al final cuadro: leídas igual a cargadas más rechazadas. Si el problema afecta a todo el archivo, detengo la carga.

</details>

<details>
<summary>¿Para qué sirve <code>raise ... from ...</code>?</summary>

Para lanzar un error más claro sin perder el original, que queda como causa y aparece en el traceback.

</details>

<details>
<summary>¿Cómo depuras un error que no entiendes?</summary>

Lo reproduzco con un caso pequeño, planteo una hipótesis, la compruebo mirando los valores, cambio una sola cosa y dejo una prueba.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Atrapar | `try:` y `except ValueError:` |
| Varios tipos | `except (KeyError, ValueError):` |
| Leer el error | `except ValueError as error:` |
| Si no hubo error | `else:` |
| Siempre | `finally:` |
| Lanzar | `raise ValueError("motivo")` |
| Volver a lanzar | `raise` |
| Error propio | `class Nombre(Exception): pass` |
| Conservar la causa | `raise Nuevo("...") from error` |
| Ver lo invisible | `repr(x)` o `f"{x!r}"` |
| Imprimir el recorrido | `traceback.print_exc()` |
| Detenerse a mirar | `breakpoint()` (en tu computador) |

## Para profundizar

- Tutorial oficial, errores y excepciones: https://docs.python.org/es/3/tutorial/errors.html
- Lista de excepciones de Python: https://docs.python.org/es/3/library/exceptions.html
- El depurador `pdb`: https://docs.python.org/es/3/library/pdb.html
- La documentación en español está traducida solo en parte: algunas páginas mezclan español e inglés.
- Lo que este módulo **no** cubre: registrar errores con `logging` (M2.8), `with` (M2.7), clases con sus propios datos y métodos (M2.9), pruebas con `pytest` (M2.11), grupos de excepciones (`except*`), reintentar ante fallas de red (M2.13) y el depurador gráfico de un editor como VS Code.
