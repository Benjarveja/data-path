## Qué vas a lograr

- Consumir una API desde Python.
- Recorrer **páginas**.
- **Reintentar** con espera creciente.
- Conocer los límites legales del *scraping*.

## Con requests

```python
import os
import requests

respuesta = requests.get(
    "https://api.ejemplo.cl/clientes",
    params={"ciudad": "Talca"},
    headers={"Authorization": f"Bearer {os.environ['API_TOKEN']}"},
    timeout=10,
)
respuesta.raise_for_status()      # lanza error en 4xx y 5xx
datos = respuesta.json()
```

**Siempre pon `timeout`**: sin él, tu proceso puede quedar esperando para siempre. **httpx** es una alternativa similar que además permite peticiones asíncronas.

## Paginación

```python
pagina, filas = 1, []
while True:
    datos = pedir(pagina)
    filas += datos["datos"]
    if pagina >= datos["total_paginas"]:
        break
    pagina += 1
```

## Reintentos

Ante `429` o `5xx`, espera y reintenta, **duplicando** la espera (1 s, 2 s, 4 s…) y con un máximo de intentos. Se llama *exponential backoff*. Ante un `400` o `401`, no reintentes.

```python
import time

def pedir_con_reintentos(pedir):
    for intento in range(4):
        estado, datos = pedir()
        if estado == 200:
            return datos
        if estado != 429 and estado < 500:
            break                      # un 400 o 401 no se arregla repitiendo
        if intento < 3:                # tras el último intento no se espera
            time.sleep(2 ** intento)   # espera 1, 2 y 4 segundos
    raise RuntimeError(f"No hubo respuesta válida (estado {estado})")
```

La función termina de dos formas: entrega los datos o lanza un error. Nunca devuelve "nada" en silencio, que después se confundiría con una respuesta vacía.

## Web scraping

Extraer datos de una página web. Antes de hacerlo:

- ¿Hay una API o descarga oficial? Úsala.
- Revisa los **términos de uso** y `robots.txt`.
- No sobrecargues el servidor.
- Que algo sea visible **no** significa que puedas recopilarlo, sobre todo si son datos personales.

## Errores comunes

- Quedarse con la primera página.
- Sin `timeout`.
- Reintentar de inmediato y en bucle, empeorando la caída.
- Token escrito en el código.

## Para profundizar

- https://requests.readthedocs.io/
- En la app no hay internet desde Python: los ejercicios traen un archivo `api.py` que imita a una API.
