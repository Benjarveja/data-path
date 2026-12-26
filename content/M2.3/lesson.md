## Qué vas a lograr

- Usar **listas**, **tuplas**, **diccionarios** y **conjuntos**.
- Recorrer colecciones y acumular resultados.
- Escribir comprensiones.

Con estas cuatro estructuras puedes resumir datos sin ninguna librería.

## Lista

Ordenada y modificable.

```python
montos = [500, 200, 900]
montos.append(100)     # agrega al final
montos[0]              # 500 (se cuenta desde 0)
montos[-1]             # el último
montos[1:3]            # porción: posiciones 1 y 2
sum(montos), len(montos), max(montos)
sorted(montos)         # nueva lista ordenada
```

## Tupla

Como una lista que **no cambia**. Sirve para agrupar datos fijos: `("2026-03-05", 1500)`.

## Diccionario

Pares **clave → valor**, con búsqueda muy rápida.

```python
cliente = {"nombre": "Ana", "ciudad": "Talca"}
cliente["nombre"]            # "Ana"
cliente.get("edad", 0)       # 0 si no existe
"ciudad" in cliente          # True
for clave, valor in cliente.items():
    ...
```

El patrón más usado del oficio es **acumular por clave**:

```python
por_sucursal = {}
for sucursal, monto in ventas:
    por_sucursal[sucursal] = por_sucursal.get(sucursal, 0) + monto
```

Es un `GROUP BY` escrito a mano.

## Conjunto

Sin repetidos y sin orden. Ideal para saber si algo está, o para comparar grupos.

```python
a = {1, 2, 3}
b = {3, 4}
a | b    # unión
a & b    # intersección
a - b    # diferencia
```

## Comprensiones

Crean una colección en una línea:

```python
grandes = [m for m in montos if m > 300]
dobles = {nombre: m * 2 for nombre, m in pares}
```

Úsalas cuando se lean fácil; si cuesta, escribe el ciclo.

## Errores comunes

- Pedir `lista[len(lista)]`: la última posición es `len - 1`.
- `b = a` con listas **no copia**: ambos nombres apuntan a la misma. Usa `a.copy()`.
- Acceder a una clave que no existe (`KeyError`).
- Modificar una lista mientras se recorre.

## Para profundizar

- https://docs.python.org/es/3/tutorial/datastructures.html
