## Qué vas a lograr

- Escribir y ejecutar tus primeros programas en Python.
- Usar números, texto y booleanos.
- Controlar el flujo con `if`, `for` y `while`.

Python se lee casi como pseudocódigo y es el lenguaje más usado en ingeniería de datos.

## Mostrar y guardar

```python
nombre = "Ana"
saldo = 1500
print("Hola", nombre)
print(f"Tu saldo es {saldo}")
```

Las **f-strings** (con `f` delante) insertan valores entre llaves.

## Tipos

| Tipo | Ejemplo |
| --- | --- |
| `int` (entero) | `42` |
| `float` (decimal) | `3.14` (con **punto**) |
| `str` (texto) | `"hola"` |
| `bool` | `True`, `False` |
| `None` | ausencia de valor |

`type(x)` dice el tipo. Para convertir: `int("42")`, `float("3.5")`, `str(42)`.

**Dinero:** los `float` no son exactos (`0.1 + 0.2` da `0.30000000000000004`). Para montos se usan enteros en pesos o `decimal.Decimal`.

## Operadores

| Operador | Hace |
| --- | --- |
| `+ - * /` | aritmética (`/` siempre da decimal) |
| `//` | división entera |
| `%` | resto |
| `**` | potencia |
| `== != < > <= >=` | comparar |
| `and or not` | lógica |

`=` asigna; `==` compara.

## Texto

```python
texto = "  Rancagua "
texto.strip()        # "Rancagua"
texto.lower()        # "  rancagua "
"a,b".split(",")     # ["a", "b"]
len("hola")          # 4
```

## Entrada

`input()` lee una línea y **siempre devuelve texto**:

```python
edad = int(input("Edad: "))
```

## Decisiones

```python
if saldo < 0:
    estado = "sobregiro"
elif saldo == 0:
    estado = "vacía"
else:
    estado = "ok"
```

La **sangría** (4 espacios) define qué está dentro. No es adorno.

## Ciclos

```python
for i in range(1, 4):      # 1, 2, 3
    print(i)

intentos = 0
while intentos < 3:
    intentos += 1
```

`range(a, b)` llega hasta **antes** de `b`. Usa `for` cuando sabes qué recorrer y `while` cuando repites hasta que algo cambie.

## Errores comunes

- Olvidar los dos puntos `:`.
- Comparar con `=` en vez de `==`.
- Sumar texto con número: `"5" + 3`.
- Un `while` que nunca se vuelve falso (la app lo detiene a los 10 segundos).

## Para profundizar

- Tutorial oficial en español: https://docs.python.org/es/3/tutorial/
