## Qué vas a lograr

- Manejar **excepciones** sin esconder problemas.
- Crear tus propios tipos de error.
- Depurar con método.

## Excepciones

Cuando algo falla, Python **lanza una excepción**. Si nadie la atrapa, el programa termina y muestra el *traceback*.

```python
try:
    monto = int(texto)
except ValueError:
    monto = None
```

| Bloque | Cuándo corre |
| --- | --- |
| `try` | lo que puede fallar |
| `except Tipo` | si ocurre ese error |
| `else` | si no hubo error |
| `finally` | siempre (cerrar, limpiar) |

## Atrapa solo lo que sabes resolver

```python
except:            # MAL: se traga todo, incluso tus errores de programación
    pass
```

Un error silenciado en un pipeline significa datos mal cargados sin que nadie lo sepa. Es preferible que falle y avise.

## Lanzar errores

```python
if monto < 0:
    raise ValueError(f"Monto negativo: {monto}")
```

Y puedes definir los tuyos, para distinguir problemas de negocio:

```python
class FilaInvalida(Exception):
    pass
```

## EAFP

En Python es común **intentar y atrapar** ("es más fácil pedir perdón que permiso") en lugar de revisar todo antes.

## Leer el traceback

De abajo hacia arriba: tipo de error, mensaje y luego la línea donde ocurrió. La primera línea **tuya** que aparezca subiendo suele ser la pista.

## Depurar con método

1. **Reproduce** el error con el caso más pequeño.
2. Formula una **hipótesis**.
3. Compruébala: `print(repr(x))`, o un **depurador** (`breakpoint()` detiene el programa y deja inspeccionar).
4. Corrige **una** cosa.
5. Escribe una prueba para que no vuelva.

`repr` muestra lo invisible: `'1500 '` con un espacio, o `'\ufeffid'`.

## Leer código ajeno

Empieza por el punto de entrada, sigue un caso concreto y anota qué hace cada función. No intentes entender todo de una vez.

## Errores comunes

- `except Exception: pass`.
- Poner un `try` enorme: ya no sabes qué línea falló.
- Perder el error original. Usa `raise NuevoError("contexto") from e`.

## Para profundizar

- https://docs.python.org/es/3/tutorial/errors.html
