## Qué vas a lograr

Construir tu primer proceso de datos completo, de principio a fin: **ordenar, validar y resumir** los archivos de ventas que envían las sucursales.

Junta lo de las etapas 0 a 2: archivos, rutas, listas, diccionarios, funciones, errores, CSV y códigos de salida.

## El encargo

Cada día llegan a la carpeta `entrada/` archivos como estos:

```
ventas_rancagua_2026-03-01.csv
ventas_talca_2026-03-01.csv
notas.txt
```

Cada CSV tiene las columnas `id,monto`. Algunas filas vienen mal.

Te piden:

1. Reconocer qué archivos son de ventas y ordenarlos.
2. Leerlos apartando las filas inválidas, **sin perderlas**.
3. Resumir cantidad y total por sucursal.
4. Escribir el resumen en un CSV.
5. Unir todo en un programa que termine con un código de salida correcto.

## Cómo está planteado

Cada paso es un ejercicio con sus pruebas. En el paso 5 los pasos anteriores ya vienen resueltos en `herramientas.py`, para que te concentres en unirlos. Así se trabaja: funciones pequeñas, probadas por separado y combinadas al final.

Es el mismo recorrido de un pipeline: **extraer, validar, transformar y cargar**.

## Una herramienta que te servirá

```python
nombre = "ventas_talca_2026-03-01.csv"
sin_extension = nombre.removesuffix(".csv")
print(sin_extension.split("_"))   # ['ventas', 'talca', '2026-03-01']
```

`removesuffix` quita ese final si está; si no está, deja el texto igual.

## Errores comunes

- Descartar filas malas sin dejar registro. Después nadie puede explicar por qué no cuadran los totales.
- Ordenar por nombre de archivo completo: agrupa por sucursal antes que por fecha.
- Fallar si no llegó ningún archivo, en vez de informarlo.
- Sumar los montos como texto.

## Para profundizar

- Repite el proyecto en tu computador, sin mirar la solución, con archivos que inventes tú.
- Agrega una opción `--simular` que informe lo que haría sin escribir nada.
