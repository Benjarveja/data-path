## Qué vas a lograr

- Escribir **funciones** con parámetros y retorno.
- Entender el **alcance** de las variables.
- Importar módulos de la **biblioteca estándar**.

## Por qué funciones

Ponen nombre a una tarea, evitan repetir código y permiten probar cada parte por separado.

```python
def total_con_iva(neto, tasa=19):
    """Devuelve el total en pesos, con IVA incluido."""
    return neto + neto * tasa // 100

total_con_iva(1000)          # 1190
total_con_iva(1000, tasa=0)  # 1000
```

- `neto` y `tasa` son **parámetros**; `tasa` tiene un valor por defecto.
- `return` entrega el resultado y termina la función.
- El texto entre `"""` es la documentación (*docstring*).

## `return` no es `print`

`print` **muestra** en pantalla. `return` **entrega** un valor que otra parte del programa puede usar. Una función sin `return` devuelve `None`.

## Alcance

Las variables creadas dentro de una función existen solo ahí:

```python
def sumar(lista):
    total = 0
    for x in lista:
        total += x
    return total
```

Una buena función depende de sus parámetros, no de variables de afuera. Así, con la misma entrada da la misma salida.

## Cuidado con los valores por defecto

```python
def agregar(x, lista=[]):      # MAL: la lista se comparte entre llamadas
    ...

def agregar(x, lista=None):    # BIEN
    lista = [] if lista is None else lista
```

## Anotaciones de tipo

```python
def total(montos: list[int]) -> int:
    return sum(montos)
```

No obligan nada al ejecutar, pero documentan y permiten que las herramientas detecten errores.

## Módulos

```python
import statistics
from datetime import date

statistics.median([1, 3, 100])   # 3
date(2026, 3, 5).weekday()       # 3 (lunes es 0)
```

La **biblioteca estándar** trae mucho hecho: `csv`, `json`, `datetime`, `pathlib`, `collections`. Antes de escribir algo, revisa si ya existe.

## Herramientas que usarás en la práctica

```python
import statistics

montos = [1500, 300, 4200]
print(statistics.mean(montos))     # 2000, el promedio
print(statistics.median(montos))   # 1500, el del medio

for digito in reversed("123"):     # recorre de atrás hacia adelante
    print(digito)                  # 3, 2, 1

print("k".upper())                 # K, en mayúscula
```

`statistics` viene con Python. `reversed` recorre algo al revés sin cambiarlo y `upper` es lo contrario de `lower`: sirve para comparar textos sin importar las mayúsculas.

## Errores comunes

- Imprimir en vez de devolver.
- Funciones que hacen cinco cosas. Que cada una haga **una**.
- Llamar a un archivo tuyo `csv.py` o `random.py`: tapa al módulo real.

## Para profundizar

- https://docs.python.org/es/3/library/index.html
