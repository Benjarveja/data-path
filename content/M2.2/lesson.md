Antes de este módulo necesitas M2.1: variables, decisiones, ciclos y la traza a mano.

## Por qué importa

Es tu primera tarea en el banco. Una sucursal envía las ventas del día en una sola línea de texto:

```text
 15.000 ; 230000;  8.990 ;abc; 45.000
```

Te piden el total. Hay espacios de más, puntos de miles y un dato que no es un número. En M2.1 aprendiste a describir los pasos en pseudocódigo, pero el computador no ejecuta pseudocódigo. Necesitas un lenguaje que entienda: **Python**.

Al terminar este módulo podrás escribir un programa que toma esa línea, la limpia, la suma e informa lo que no pudo sumar.

## Qué vas a lograr

- Escribir y ejecutar programas en Python.
- Trabajar con números, texto y valores de verdadero o falso, y convertir entre ellos.
- Limpiar, cortar y armar texto.
- Tomar decisiones con `if` y repetir con `for` y `while`.
- Leer un mensaje de error y saber dónde mirar.

## 1. Tu primer programa

### Qué es un programa en Python

**Python** es un lenguaje de programación: una forma de escribir instrucciones que una persona puede leer y el computador puede ejecutar. Se usa mucho en datos porque se lee casi como pseudocódigo y trae muchas herramientas listas.

Un programa es un texto con una instrucción por línea. Python las ejecuta **de arriba hacia abajo**.

```python
print("Abriendo el día")
print("Hola, sucursal Talca")
```

Salida:

```text
Abriendo el día
Hola, sucursal Talca
```

`print` muestra en pantalla lo que va entre paréntesis. Las comillas marcan dónde empieza y dónde termina un texto; no se muestran.

Cada ejemplo de esta lección tiene el botón **Ejecutar y modificar**. Úsalo: cambia algo y mira qué pasa. La primera vez tarda un poco, porque la app carga Python en tu navegador.

### Varias cosas en un mismo print

```python
print("Ventas:", 3)
print("Total:", 15000 + 8000, "pesos")
```

Salida:

```text
Ventas: 3
Total: 23000 pesos
```

Si separas las cosas con comas, `print` las muestra en la misma línea, con un espacio entre ellas. Los números van **sin** comillas, y Python hace la cuenta antes de mostrar.

Fíjate en la diferencia:

```python
print(2 + 3)
print("2 + 3")
```

Salida:

```text
5
2 + 3
```

Sin comillas es una operación; con comillas es un texto y Python no lo mira por dentro.

### Comentarios

Todo lo que va después de `#` Python lo ignora. Es un **comentario**, una nota para las personas.

```python
# Ventas de la caja 1, que abre antes que las demás
print(15000 + 8990)  # dos ventas
```

Salida:

```text
23990
```

Un buen comentario explica **por qué**, no qué. Escribir "sumar dos ventas" encima de una suma no aporta nada; escribir por qué la caja 1 se suma aparte, sí.

### Los primeros errores

Python exige escribir con exactitud. Si falta una comilla o un paréntesis, no ejecuta **nada**:

```python
print("Hola, banco"
```

Salida:

```text
SyntaxError: '(' was never closed (tu_codigo.py, line 1)
```

Se lee "el paréntesis nunca se cerró, línea 1". Es un **error de sintaxis**: Python no pudo entender lo que está escrito. Revisa la línea que indica y también la anterior.

Además, Python distingue mayúsculas de minúsculas. `Print` no es `print`:

```python
Print("Hola")
```

Salida:

```text
NameError: name 'Print' is not defined
```

Se lee "el nombre `Print` no está definido": Python no conoce nada que se llame así.

<!-- ejercicio M2.2-01 -->

## 2. Variables y tipos

### Guardar un valor

```python
saldo = 150000
print(saldo)
saldo = saldo - 20000
print(saldo)
```

Salida:

```text
150000
130000
```

Igual que en pseudocódigo, `=` significa "**guarda** a la izquierda lo que resulta a la derecha". Primero se calcula la derecha y después se guarda. Por eso `saldo = saldo - 20000` tiene sentido: toma el saldo actual, le resta y vuelve a guardarlo con el mismo nombre.

Reglas para los nombres:

- Pueden llevar letras, números y `_`, pero no empezar con un número.
- No llevan espacios: se escribe `saldo_inicial`.
- Por convención van en minúsculas.
- Deben decir qué guardan: `total_ventas` se entiende, `x` no.

### Los tipos

Cada valor tiene un **tipo**, que define qué se puede hacer con él.

| Tipo | Qué es | Ejemplos |
| --- | --- | --- |
| `int` | Número entero | `42`, `-7`, `150000` |
| `float` | Número con decimales, escritos con punto | `3.5`, `0.19` |
| `str` | Texto, también llamado cadena | `"Rancagua"`, `'TX-01'` |
| `bool` | Verdadero o falso | `True`, `False` |
| `NoneType` | Ausencia de valor | `None` |

La función `type` dice de qué tipo es un valor:

```python
print(type(150000))
print(type(3.5))
print(type("150000"))
print(type(True))
print(type(None))
```

Salida:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

Una **función** es una orden con nombre que recibe algo entre paréntesis, como `print` o `type`.

Mira la tercera línea: `"150000"` entre comillas es un texto, aunque parezca un número. Este es el origen de muchos errores con datos, porque los archivos entregan todo como texto.

En números grandes puedes usar `_` para separar los miles. Nunca uses un punto: el punto marca decimales.

```python
print(1_500_000)
print(1.500)
```

Salida:

```text
1500000
1.5
```

`None` se usa cuando no hay dato, por ejemplo un cliente sin correo registrado. No es lo mismo que `0`, que es una cantidad, ni que `""`, que es un texto vacío.

### Convertir entre tipos

`int`, `float` y `str` convierten un valor a ese tipo:

```python
texto = "15000"
monto = int(texto)
print(monto + 500)
print(str(monto) + " pesos")
print(float("3.5") * 2)
```

Salida:

```text
15500
15000 pesos
7.0
```

Con dos textos, `+` los **pega** uno tras otro. A eso se le llama **concatenar**. Con dos números, `+` los suma.

Python no adivina cuál de las dos cosas querías. Si mezclas texto y número, se detiene:

```python
monto = "15000"
print(monto + 500)
```

Salida:

```text
TypeError: can only concatenate str (not "int") to str
```

Se lee "solo puedo concatenar texto con texto, no con un entero".

Y si el texto no es un número limpio, `int` no puede convertirlo:

```python
print(int("15.000"))
```

Salida:

```text
ValueError: invalid literal for int() with base 10: '15.000'
```

Se lee "texto no válido para un entero en base 10". Hay que quitar el punto antes; lo harás en la parte 4.

### Dinero y decimales

```python
print(0.1 + 0.2)
```

Salida:

```text
0.30000000000000004
```

No es una falla de Python. El computador guarda los números en binario, es decir, solo con ceros y unos, y muchos decimales no caben exactos así. Te pasa algo parecido al escribir un tercio: 0,333… no termina nunca. Con dinero, esas diferencias se acumulan y descuadran los totales.

**Regla:** los montos en pesos se guardan como enteros. Para monedas con centavos existe un tipo llamado `Decimal`, que verás en M3.8.

### Pedir datos con input

Un programa puede pedir datos a quien lo usa:

```text
nombre = input("Tu nombre: ")
edad = int(input("Tu edad: "))
```

`input` muestra el mensaje, espera a que escribas y entrega lo escrito **siempre como texto**. Por eso la edad se convierte con `int`.

En las lecciones y los ejercicios no hay dónde escribir la respuesta. Para probarlo, ve a **Laboratorio** y anota los datos en el cuadro "Entrada para input()".

<!-- ejercicio M2.2-07 -->

<!-- ejercicio M2.2-08 -->

## 3. Operadores

Un **operador** es un símbolo que combina valores y entrega un resultado.

### Aritmética

| Operador | Hace | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `+` `-` `*` | Suma, resta, multiplica | `7 * 3` | `21` |
| `/` | Divide; el resultado siempre es decimal | `7 / 2` | `3.5` |
| `//` | División entera: corta los decimales | `7 // 2` | `3` |
| `%` | Resto de la división | `7 % 2` | `1` |
| `**` | Potencia | `2 ** 10` | `1024` |

```python
print(10 / 2)
print(17 // 5)
print(17 % 5)
```

Salida:

```text
5.0
3
2
```

`/` entrega un `float` aunque la división sea exacta. Con montos usa `//`, y decide qué hacer con lo que sobra, que es lo que entrega `%`: 17 pesos entre 5 son 3 para cada uno y sobran 2.

El resto sirve más de lo que parece. Si `n % 2` es 0, `n` es par. Si `n % 1000` es 0, acabas de completar otro grupo de mil registros.

Dos cuidados. Con números negativos, `//` redondea **hacia abajo**, no hacia cero:

```python
print(-7 // 2)
```

Salida:

```text
-4
```

Y no se puede dividir por cero, algo que pasa cuando un día no tuvo ventas:

```python
cantidad = 0
print(150000 // cantidad)
```

Salida:

```text
ZeroDivisionError: division by zero
```

### Orden de las operaciones

Primero los paréntesis, después las potencias, luego `*`, `/`, `//` y `%`, y al final `+` y `-`.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
```

Salida:

```text
14
20
```

Cuando tengas dudas, usa paréntesis: no cuestan nada y se entiende la intención.

### Acumular: += y sus parientes

Sumar algo a lo que ya tiene una variable es tan común que existe una forma corta, llamada **asignación aumentada**:

```python
total = 0
total += 15000
total += 8990
total -= 990
print(total)
```

Salida:

```text
23000
```

`total += 15000` significa lo mismo que `total = total + 15000`. También existen `-=`, `*=` y `//=`.

### Comparar

Una comparación entrega `True` o `False`.

| Operador | Pregunta |
| --- | --- |
| `==` | ¿Son iguales? |
| `!=` | ¿Son distintos? |
| `<` `>` | ¿Es menor? ¿Es mayor? |
| `<=` `>=` | ¿Menor o igual? ¿Mayor o igual? |

```python
monto = 1_500_000
print(monto > 1_000_000)
print(monto == 0)
print(0 < monto <= 2_000_000)
```

Salida:

```text
True
False
True
```

No confundas `=`, que guarda, con `==`, que pregunta. La última línea encadena dos comparaciones y se lee "¿el monto está sobre 0 y hasta 2 millones?".

### Combinar condiciones: and, or, not

```python
monto = 1_500_000
es_cliente_nuevo = True
print(monto > 1_000_000 and es_cliente_nuevo)
print(monto > 5_000_000 or es_cliente_nuevo)
print(not es_cliente_nuevo)
```

Salida:

```text
True
True
False
```

| `a` | `b` | `a and b` | `a or b` |
| --- | --- | --- | --- |
| `True` | `True` | `True` | `True` |
| `True` | `False` | `False` | `True` |
| `False` | `True` | `False` | `True` |
| `False` | `False` | `False` | `False` |

`and` exige las dos; a `or` le basta una; `not` invierte. Si mezclas `and` con `or`, pon paréntesis: Python resuelve primero `not`, después `and` y al final `or`, y casi nadie lo recuerda al leer.

<!-- ejercicio M2.2-02 -->

<!-- ejercicio M2.2-09 -->

<!-- ejercicio M2.2-10 -->

## 4. Texto

El texto es el dato que más vas a limpiar.

### Comillas

Un texto puede ir entre comillas dobles o simples. Tener las dos permite incluir una dentro de la otra. La secuencia `\n` significa "salto de línea".

```python
print("Región de O'Higgins")
print('Canal "web"')
print("Línea 1\nLínea 2")
```

Salida:

```text
Región de O'Higgins
Canal "web"
Línea 1
Línea 2
```

### Largo y posiciones

Cada letra, número, espacio o símbolo de un texto es un **carácter**. Cada carácter tiene una posición, que empieza en 0.

```text
posición    0   1   2   3   4   5
          ┌───┬───┬───┬───┬───┬───┐
codigo    │ T │ X │ - │ 0 │ 4 │ 2 │
          └───┴───┴───┴───┴───┴───┘
al revés   -6  -5  -4  -3  -2  -1
```

`len` entrega el largo, y con corchetes pides un carácter:

```python
codigo = "TX-042"
print(len(codigo))
print(codigo[0])
print(codigo[-1])
```

Salida:

```text
6
T
2
```

La posición se cuenta desde 0 porque indica cuántos pasos hay que avanzar desde el inicio. Las negativas cuentan desde el final.

```python
codigo = "TX-042"
print(codigo[10])
```

Salida:

```text
IndexError: string index out of range
```

Se lee "índice fuera de rango": el texto tiene 6 caracteres y no existe la posición 10.

### Porciones

Con `texto[desde:hasta]` sacas un tramo. La posición `hasta` **no se incluye**. Si omites un número, va desde el inicio o hasta el final.

```python
codigo = "SUC013-20261231"
print(codigo[0:3])
print(codigo[3:6])
print(codigo[7:11])
print(codigo[:6])
print(codigo[-4:])
```

Salida:

```text
SUC
013
2026
SUC013
1231
```

Muchos sistemas antiguos de la banca entregan archivos donde cada dato ocupa siempre las mismas posiciones. Se leen exactamente así.

### Métodos de texto

Un **método** es una acción propia de un valor. Se escribe con un punto: `texto.lower()`.

```python
crudo = "  RanCagua  "
print(crudo.strip())
print(crudo.strip().lower())
print(crudo.strip().upper())
print(len(crudo))
```

Salida:

```text
RanCagua
rancagua
RANCAGUA
12
```

Los métodos se pueden **encadenar**: `crudo.strip().lower()` quita los espacios y, sobre ese resultado, pasa a minúsculas.

La última línea muestra que `crudo` sigue igual, con sus espacios. **Un texto nunca cambia**: cada método entrega uno nuevo. Si quieres conservar el resultado, guárdalo: `crudo = crudo.strip()`.

| Método | Entrega |
| --- | --- |
| `strip()` | El texto sin espacios en los extremos |
| `lower()`, `upper()` | El texto en minúsculas o en mayúsculas |
| `replace(a, b)` | El texto con cada `a` cambiado por `b` |
| `find(x)` | La posición donde empieza `x`, o `-1` si no está |
| `startswith(x)`, `endswith(x)` | Si empieza o termina con `x` |
| `count(x)` | Cuántas veces aparece `x` |
| `isdigit()` | Si todos los caracteres son dígitos |

Así se limpia un monto escrito para personas:

```python
monto = "$ 1.250.000"
sin_signo = monto.replace("$", "").strip()
limpio = sin_signo.replace(".", "")
print(sin_signo)
print(limpio)
print(int(limpio) + 1)
```

Salida:

```text
1.250.000
1250000
1250001
```

`replace` con `""` como segundo valor borra lo que encuentra.

Para revisar un nombre de archivo:

```python
archivo = "ventas_2026-12-31.csv"
print(archivo.startswith("ventas"))
print(archivo.endswith(".csv"))
print(archivo.find("2026"))
print(archivo.find("2025"))
print("12" in archivo)
print(archivo.count("-"))
```

Salida:

```text
True
True
7
-1
True
2
```

`in` responde si un texto está dentro de otro. Úsalo cuando solo quieres saber **si** está. `find` sirve cuando necesitas **dónde**, y hay que revisar el `-1`, porque `-1` también es una posición válida (la última).

`isdigit` permite preguntar antes de convertir:

```python
print("15000".isdigit())
print("-500".isdigit())
print("15.000".isdigit())
```

Salida:

```text
True
False
False
```

El signo y el punto no son dígitos.

### Cortar y unir: split y join

Una línea de un archivo suele traer varios datos separados por un símbolo. `split` la corta:

```python
linea = "TX-01;talca;15000"
partes = linea.split(";")
print(partes)
print(partes[1])
print(len(partes))
```

Salida:

```text
['TX-01', 'talca', '15000']
talca
3
```

Lo que aparece entre corchetes es una **lista**: varios valores en orden, con posiciones igual que un texto. Las estudiarás a fondo en M2.3; por ahora basta con pedir una posición, preguntar el largo y recorrerla.

`join` hace lo contrario: une las partes poniendo un separador entre ellas. El separador va **antes** del punto.

```python
linea = "TX-01;talca;15000"
partes = linea.split(";")
print(" | ".join(partes))
print("-".join("ABC"))
```

Salida:

```text
TX-01 | talca | 15000
A-B-C
```

<!-- ejercicio M2.2-05 -->

<!-- ejercicio M2.2-11 -->

<!-- ejercicio M2.2-12 -->

## 5. Armar mensajes: f-strings

Para mostrar un reporte hay que mezclar texto con datos. Pegar con `+` obliga a convertir cada número:

```python
sucursal = "Talca"
total = 1250000
print("Sucursal " + sucursal + ": " + str(total))
print(f"Sucursal {sucursal}: {total}")
print(f"El doble sería {total * 2}")
```

Salida:

```text
Sucursal Talca: 1250000
Sucursal Talca: 1250000
El doble sería 2500000
```

Con una `f` antes de las comillas, lo que va entre llaves se calcula y se inserta. A esto se le llama **f-string**. No hace falta `str` y se lee como el resultado.

### Dar formato

Después de dos puntos, dentro de las llaves, se indica **cómo** mostrar el valor:

```python
total = 1250000
tasa = 0.19
print(f"{total:,}")
print(f"{total:,}".replace(",", "."))
print(f"{tasa:.2f}")
print(f"{tasa:.1%}")
print(f"{7:03d}")
print(f"[{'web':>8}]")
```

Salida:

```text
1,250,000
1.250.000
0.19
19.0%
007
[     web]
```

| Formato | Efecto |
| --- | --- |
| `:,` | Separa los miles con coma, al estilo inglés |
| `:.2f` | Dos decimales |
| `:.1%` | Multiplica por 100, deja un decimal y agrega `%` |
| `:03d` | Rellena con ceros hasta 3 dígitos |
| `:>8` | Alinea a la derecha en 8 espacios; `<` alinea a la izquierda |

Para escribir los miles con punto, como en Chile, se cambia la coma después: `.replace(",", ".")`. Hazlo solo sobre el número, porque cambia **todas** las comas del texto.

Dar formato cambia cómo se ve, no el valor. Guarda números y aplica formato recién al mostrarlos.

<!-- ejercicio M2.2-13 -->

## 6. Decisiones: if, elif, else

### if

```python
saldo = -500
if saldo < 0:
    print("Sobregiro")
    print("Avisar al cliente")
print("Fin de la revisión")
```

Salida:

```text
Sobregiro
Avisar al cliente
Fin de la revisión
```

La condición termina en dos puntos `:` y las líneas que dependen de ella van con **sangría** de 4 espacios. La sangría no es adorno: es como Python sabe qué está dentro. La última línea, sin sangría, se ejecuta siempre.

Cambia el saldo a 500 y ejecuta de nuevo: las dos líneas de adentro desaparecen de la salida.

Si olvidas la sangría:

```python
saldo = 500
if saldo < 0:
print("Sobregiro")
```

Salida:

```text
IndentationError: expected an indented block after 'if' statement on line 2 (tu_codigo.py, line 3)
```

Se lee "se esperaba un bloque con sangría después del `if` de la línea 2".

### elif y else

```python
monto = 750000
if monto >= 1_000_000:
    nivel = "alto"
elif monto >= 500_000:
    nivel = "medio"
else:
    nivel = "bajo"
print(nivel)
```

Salida:

```text
medio
```

Python revisa las condiciones de arriba hacia abajo y ejecuta **solo la primera** que se cumple. `elif` significa "si no, y si…"; `else` cubre todo lo demás.

Por eso el orden importa:

```python
monto = 2_000_000
if monto >= 500_000:
    nivel = "medio"
elif monto >= 1_000_000:
    nivel = "alto"
print(nivel)
```

Salida:

```text
medio
```

Dos millones quedó como "medio" y la segunda rama no se ejecutará nunca. No hay mensaje de error: es un **error de lógica**. Al revisar condiciones, prueba los valores del borde: ¿qué pasa exactamente con 500000?

### Decisiones dentro de decisiones

```python
canal = "app"
monto = 2_000_000
if canal == "app":
    if monto > 1_000_000:
        print("Pedir segunda clave")
    else:
        print("Aprobar")
```

Salida:

```text
Pedir segunda clave
```

Cada nivel suma 4 espacios. Si solo te importa el caso en que se cumplen las dos, queda más claro `if canal == "app" and monto > 1_000_000:`.

### Valores que cuentan como falso

En un `if` no hace falta una comparación: cualquier valor sirve de condición. Cuentan como falso `False`, `0`, `0.0`, `None` y lo que está vacío, como `""` o una lista sin elementos. El resto cuenta como verdadero.

```python
correo = ""
if correo:
    print("Enviar a " + correo)
else:
    print("Sin correo registrado")
```

Salida:

```text
Sin correo registrado
```

Es cómodo y también peligroso: `if saldo:` trata igual un saldo de 0 y un saldo que falta. Cuando la diferencia importe, pregunta de forma explícita. Para saber si algo es `None` se usa `is None`:

```python
saldo = 0
print(saldo is None)
print(saldo == 0)
```

Salida:

```text
False
True
```

<!-- ejercicio M2.2-03 -->

<!-- ejercicio M2.2-14 -->

## 7. Repetir con for

### for y range

```python
for i in range(3):
    print("Vuelta", i)
```

Salida:

```text
Vuelta 0
Vuelta 1
Vuelta 2
```

`for` repite el bloque con sangría, y en cada vuelta la variable toma el siguiente valor. `range(3)` entrega 0, 1 y 2: tres números que empiezan en 0.

`range` admite dos o tres valores:

```python
for i in range(1, 4):
    print(i)
for desde in range(0, 30, 10):
    print("Lote que empieza en", desde)
for i in range(3, 0, -1):
    print("Quedan", i)
```

Salida:

```text
1
2
3
Lote que empieza en 0
Lote que empieza en 10
Lote que empieza en 20
Quedan 3
Quedan 2
Quedan 1
```

| Forma | Entrega |
| --- | --- |
| `range(fin)` | De 0 hasta antes de `fin` |
| `range(inicio, fin)` | De `inicio` hasta antes de `fin` |
| `range(inicio, fin, paso)` | Lo mismo, avanzando de `paso` en `paso` |

El valor `fin` nunca se incluye.

### Acumular, contar y buscar el mayor

Los tres patrones que viste en pseudocódigo se escriben así:

```python
total = 0
cantidad = 0
for dia in range(1, 8):
    venta = dia * 1000
    total += venta
    cantidad += 1
print(f"{cantidad} días, total {total}")
```

Salida:

```text
7 días, total 28000
```

| Vuelta | `dia` | `venta` | `total` | `cantidad` |
| --- | --- | --- | --- | --- |
| antes | | | 0 | 0 |
| 1 | 1 | 1000 | 1000 | 1 |
| 2 | 2 | 2000 | 3000 | 2 |
| 3 | 3 | 3000 | 6000 | 3 |

`total` y `cantidad` se crean **antes** del ciclo. Si los crearas adentro, se borrarían en cada vuelta.

Para encontrar el mayor, se guarda el mejor candidato y se reemplaza cuando aparece uno más grande:

```python
mayor = 0
for parte in "300;900;150".split(";"):
    monto = int(parte)
    if monto > mayor:
        mayor = monto
print(mayor)
```

Salida:

```text
900
```

Partir en 0 sirve porque los montos de venta son positivos. Con saldos negativos daría un resultado falso.

### Recorrer un texto o sus partes

`for` no solo sirve con números. Recorre un texto carácter por carácter:

```python
for letra in "TX-1":
    print(letra)
```

Salida:

```text
T
X
-
1
```

Y recorre lo que entrega `split`, que es la forma de procesar una línea de datos:

```python
linea = "15000;8990;23000"
total = 0
for parte in linea.split(";"):
    total += int(parte)
print(total)
```

Salida:

```text
46990
```

### Ciclos anidados

Un ciclo puede ir dentro de otro:

```python
for sucursal in range(1, 3):
    for caja in range(1, 4):
        print(f"S{sucursal}-C{caja}")
```

Salida:

```text
S1-C1
S1-C2
S1-C3
S2-C1
S2-C2
S2-C3
```

Por cada vuelta del ciclo de afuera, el de adentro se completa entero: 2 sucursales por 3 cajas son 6 líneas. Con datos grandes esto pesa: 10.000 por 10.000 son 100 millones de vueltas.

<!-- ejercicio M2.2-04 -->

<!-- ejercicio M2.2-15 -->

<!-- ejercicio M2.2-16 -->

## 8. while, break y continue

### while

`while` repite **mientras** una condición sea verdadera. Se usa cuando no sabes de antemano cuántas vueltas serán.

```python
deuda = 100000
cuotas = 0
while deuda > 0:
    deuda -= 30000
    cuotas += 1
print(cuotas, deuda)
```

Salida:

```text
4 -20000
```

La condición se revisa antes de cada vuelta:

```text
   ┌──► ¿deuda > 0? ──no──► seguir con el programa
   │          │ sí
   │          ▼
   └──── restar la cuota y contarla
```

La última cuota se pasó y la deuda quedó negativa: un caso de borde que habría que tratar.

Algo dentro del ciclo tiene que acercarte al final. Si la condición nunca se vuelve falsa, el ciclo no termina. La app corta la ejecución a los 10 segundos.

| Usa | Cuando |
| --- | --- |
| `for` | Sabes qué recorrer: un rango, un texto, unas partes |
| `while` | Repites hasta que algo cambie: saldar una deuda, lograr una conexión |

### break: salir del ciclo

`break` termina el ciclo de inmediato. Muchos archivos traen una marca de fin, y lo que venga después no se procesa:

```python
linea = "15000;8990;FIN;999"
total = 0
for parte in linea.split(";"):
    if parte == "FIN":
        break
    total += int(parte)
print(total)
```

Salida:

```text
23990
```

### continue: saltar a la siguiente vuelta

`continue` abandona solo la vuelta actual y sigue con la próxima. Sirve para descartar datos malos:

```python
linea = "15000;abc;8990"
total = 0
for parte in linea.split(";"):
    if not parte.isdigit():
        print("Rechazado:", parte)
        continue
    total += int(parte)
print(total)
```

Salida:

```text
Rechazado: abc
23990
```

En ciclos anidados, `break` y `continue` afectan solo al ciclo que los contiene directamente.

### pass: no hacer nada

Python exige al menos una línea dentro de un bloque. `pass` ocupa ese lugar sin hacer nada, mientras decides qué escribir:

```python
for intento in range(3):
    if intento == 1:
        pass  # pendiente: registrar el segundo intento
    print("Intento", intento)
```

Salida:

```text
Intento 0
Intento 1
Intento 2
```

### while True con break

A veces la condición para salir solo se conoce a mitad de la vuelta:

```python
intentos = 0
while True:
    intentos += 1
    if intentos == 3:
        break
print("Conectado en el intento", intentos)
```

Salida:

```text
Conectado en el intento 3
```

`while True` no termina por sí solo: asegúrate de que el `break` se pueda alcanzar.

<!-- ejercicio M2.2-06 -->

<!-- ejercicio M2.2-17 -->

## 9. Leer errores y escribir con cuidado

### Tres tipos de error

| Tipo | Qué pasa | Ejemplo |
| --- | --- | --- |
| De sintaxis | Python no entiende el texto y **no ejecuta nada** | Falta `:` |
| De ejecución | El programa corre hasta que una línea no se puede cumplir | Dividir por cero |
| De lógica | Corre completo, sin avisos, y el resultado está mal | Contar de más |

En un error de ejecución, lo anterior **ya se ejecutó**:

```python
print("Paso 1")
print("Paso 2:", int("abc"))
print("Paso 3")
```

Salida:

```text
Paso 1
ValueError: invalid literal for int() with base 10: 'abc'
```

En datos esto importa: un proceso que se cae a la mitad puede haber guardado la mitad de los registros.

### Cómo leer el mensaje

1. **El tipo** (`ValueError`) dice qué clase de problema es.
2. **La línea** dice dónde se notó. La app la muestra junto al error.
3. **El mensaje** da el detalle, en inglés.

| Error | Suele significar |
| --- | --- |
| `SyntaxError` | Falta un `:`, una comilla o un paréntesis |
| `IndentationError` | La sangría no calza |
| `NameError` | Un nombre mal escrito o que todavía no existe |
| `TypeError` | Mezclaste tipos incompatibles |
| `ValueError` | El tipo sirve, pero el valor no |
| `ZeroDivisionError` | Dividiste por cero |
| `IndexError` | Pediste una posición que no existe |

### Cazar un error de lógica

Este programa debería mostrar el promedio de 100, 200 y 600, que es 300:

```python
total = 0
cantidad = 1
for parte in "100;200;600".split(";"):
    total += int(parte)
    cantidad += 1
print(total / cantidad)
```

Salida:

```text
225.0
```

No hay error, pero el número está mal. La herramienta más simple es hacer visible la traza, con un `print` dentro del ciclo:

```python
total = 0
cantidad = 1
for parte in "100;200;600".split(";"):
    total += int(parte)
    cantidad += 1
    print(parte, total, cantidad)
```

Salida:

```text
100 100 2
200 300 3
600 900 4
```

En la primera vuelta ya hay **2** elementos contados cuando solo pasó 1: `cantidad` partió en 1 y debía partir en 0.

La lección: antes de confiar en un resultado, calcula a mano un caso pequeño y compara.

### Escribir para que otros lean: PEP 8

Tu código se lee muchas más veces de las que se escribe. **PEP 8** es la guía de estilo oficial de Python. Lo esencial:

- Sangría de 4 espacios.
- Nombres en minúsculas con `_`. Las **constantes**, valores que no cambian, en mayúsculas: `TASA_IVA`.
- Espacios alrededor de `=` y de los operadores.
- Una instrucción por línea, y líneas cortas (hasta 79 caracteres).

Esto funciona, pero nadie quiere mantenerlo:

```text
X=15000;y=X*19//100
```

Así se entiende solo:

```python
TASA_IVA = 19
neto = 15000
iva = neto * TASA_IVA // 100
print(iva)
```

Salida:

```text
2850
```

Darle nombre al 19 evita que quede repetido en veinte lugares y permite cambiarlo en uno.

<!-- ejercicio M2.2-18 -->

<!-- ejercicio M2.2-19 -->

## 10. Caso guiado: el cierre de caja

Volvamos a la línea del principio. Las reglas del banco son:

1. Los montos vienen separados por `;`, a veces con espacios y puntos de miles.
2. Lo que no sea un número se rechaza y se informa.
3. Un monto en 0 también se rechaza.
4. La marca `FIN` termina el archivo.
5. Al final se informa cuántos se aceptaron, cuántos se rechazaron y el total.

```python
linea = " 15.000 ; 230000;  8.990 ;abc;0; 45.000 ;FIN; 999"

total = 0
aceptados = 0
rechazados = 0

for parte in linea.split(";"):
    texto = parte.strip()
    if texto == "FIN":
        break
    limpio = texto.replace(".", "")
    if not limpio.isdigit() or int(limpio) == 0:
        print(f"Rechazado: '{texto}'")
        rechazados += 1
        continue
    total += int(limpio)
    aceptados += 1

print(f"Aceptados: {aceptados}")
print(f"Rechazados: {rechazados}")
print("Total: $" + f"{total:,}".replace(",", "."))
```

Salida:

```text
Rechazado: 'abc'
Rechazado: '0'
Aceptados: 4
Rechazados: 2
Total: $298.990
```

**Por qué está escrito así:**

- Primero se quitan los espacios, porque `" FIN"` no es igual a `"FIN"`.
- La marca de fin se revisa antes que todo: `FIN` no es un dato malo, es una señal.
- En `not limpio.isdigit() or int(limpio) == 0` el orden importa. Con `or`, si la primera parte ya es verdadera Python **no evalúa la segunda**, así que nunca intenta `int("abc")`.
- Los rechazados se muestran y se cuentan. Un dato que desaparece sin registro deja totales que nadie puede explicar.

**Un límite que debes ver:** esta limpieza supone que el punto siempre separa miles. Si un sistema enviara `1.5` queriendo decir uno y medio, quedaría en 15 sin ningún aviso. Antes de limpiar un dato hay que saber en qué formato lo entrega el origen.

<!-- ejercicio M2.2-20 -->

## Errores comunes

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| `SyntaxError` en una línea con `if`, `for` o `while` | Falta `:` o usaste `=` para comparar | Revisa el final de la línea; para comparar es `==` |
| `IndentationError` | Sangría ausente o despareja | 4 espacios por nivel |
| `NameError` | Nombre mal escrito, o texto sin comillas | Revisa mayúsculas y comillas |
| `TypeError` al sumar | Texto más número | Convierte con `int` o usa una f-string |
| `ValueError` en `int` | El texto trae puntos, letras o símbolos | Limpia y revisa con `isdigit` |
| Un ciclo que no termina | Nada dentro cambia la condición | Actualiza la variable de la condición |
| Un método "no hizo nada" | No guardaste el texto que entrega | `nombre = nombre.strip()` |
| El total sale con un elemento de más o de menos | El límite de `range` o el valor inicial | Haz la traza de un caso pequeño |

## En una entrevista

<details>
<summary>¿Qué diferencia hay entre = y ==?</summary>

`=` guarda un valor en una variable. `==` compara dos valores y entrega `True` o `False`.

</details>

<details>
<summary>¿Por qué no usar float para montos de dinero?</summary>

Porque algunos decimales no se pueden guardar exactos en binario y las diferencias se acumulan. Se usan enteros en la unidad mínima o el tipo `Decimal`.

</details>

<details>
<summary>¿Qué diferencia hay entre break y continue?</summary>

`break` termina el ciclo completo. `continue` termina solo la vuelta actual y pasa a la siguiente.

</details>

<details>
<summary>Un proceso termina sin errores pero el total no cuadra. ¿Qué haces?</summary>

Es un error de lógica. Se prueba con un caso pequeño calculado a mano, se muestran los valores intermedios y se revisan el valor inicial, los bordes y los datos descartados.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Mostrar | `print(a, b)` |
| Convertir | `int(t)`, `float(t)`, `str(n)` |
| Operar | `+ - * / // % **`, `+=` |
| Comparar y combinar | `== != < > <= >=`, `and or not` |
| Limpiar texto | `strip`, `lower`, `replace`, `isdigit` |
| Cortar texto | `t[3:6]`, `t.split(";")` |
| Armar texto | `f"Total: {total:,}"` |
| Decidir | `if`, `elif`, `else` |
| Repetir | `for x in range(n):`, `while condición:` |
| Controlar el ciclo | `break`, `continue`, `pass` |

## Para profundizar

- Tutorial oficial en español, números y texto: https://docs.python.org/es/3/tutorial/introduction.html
- Tutorial oficial, control de flujo: https://docs.python.org/es/3/tutorial/controlflow.html
- Guía de estilo PEP 8 (en inglés): https://peps.python.org/pep-0008/
- Lo que este módulo **no** cubre: listas y diccionarios (M2.3), funciones propias (M2.4), capturar errores con `try` (M2.5), leer archivos (M2.6) y `match` (M2.24).
