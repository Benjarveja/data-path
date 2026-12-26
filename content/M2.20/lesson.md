## Qué vas a lograr

- Saber qué es un **notebook** y para qué sirve.
- Explorar datos con orden.
- Decidir cuándo convertir un notebook en un programa.

## Qué es

Un documento con **celdas** de código y de texto. Ejecutas una celda, ves el resultado debajo y sigues. **Jupyter** es el más conocido; las plataformas de datos (como Databricks) usan notebooks propios.

Las celdas comparten memoria: una variable creada en una celda existe en las demás. **El orden en que las ejecutas importa**, aunque no sea el orden en que se leen.

## Explorar un conjunto de datos

Preguntas que conviene responder siempre:

1. ¿Cuántas filas y columnas hay?
2. ¿Qué representa **una fila**?
3. ¿Qué tipo tiene cada columna?
4. ¿Cuántos valores faltan?
5. ¿Hay duplicados?
6. ¿Qué rango tienen los números y las fechas? ¿Algo imposible?
7. ¿Qué categorías aparecen, y están escritas de varias formas?

## Buenas prácticas

- Antes de compartir: **reiniciar y ejecutar todo**. Si falla, el notebook dependía de un estado que ya no existe.
- Un título y explicaciones entre celdas.
- Las importaciones al principio.
- **Limpia las salidas** con datos sensibles antes de guardar o subir.

## Notebook o programa

| Notebook | Script o paquete |
| --- | --- |
| Explorar, probar ideas, presentar un análisis | Procesos que corren solos y se repiten |
| Interactivo | Se prueba, se revisa y se versiona con facilidad |

Cuando algo debe correr todos los días, se convierte en funciones dentro de archivos `.py`, con pruebas.

## Errores comunes

- Ejecutar celdas en desorden y obtener resultados que no se pueden reproducir.
- Dejar claves o datos de clientes en las salidas.
- Dejar en producción un notebook lleno de pruebas.

## Para profundizar

- https://docs.jupyter.org/
