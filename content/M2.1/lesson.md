## Qué vas a lograr

- Entender qué es un **algoritmo**.
- Reconocer las tres estructuras de todo programa: secuencia, decisión y repetición.
- Leer pseudocódigo y seguirlo a mano.

## Algoritmo

Es una lista finita de pasos, sin ambigüedad, que resuelve un problema. Una receta se parece, pero "sal a gusto" no sirve: el computador no tiene gusto.

## Variables

Una **variable** es un nombre que guarda un valor, y ese valor puede cambiar.

```
total = 0
total = total + 500     // ahora vale 500
total = total + 200     // ahora vale 700
```

El `=` no es una igualdad matemática: es "**guarda** a la izquierda lo que resulta a la derecha".

## Las tres estructuras

**Secuencia**: un paso tras otro, de arriba hacia abajo.

**Decisión**: según una condición, se hace una cosa u otra.

```
SI monto > 1.000.000 ENTONCES
    marcar para revisión
SI NO
    aprobar
```

**Repetición (ciclo)**: se repite un bloque.

```
total = 0
PARA CADA venta EN ventas
    total = total + venta
MOSTRAR total
```

Con estas tres piezas se escribe cualquier programa.

## Seguir un algoritmo a mano

Anota en una tabla cómo cambian las variables. Para `ventas = [500, 200, 300]`:

| venta | total |
| --- | --- |
| (antes) | 0 |
| 500 | 500 |
| 200 | 700 |
| 300 | 1000 |

A esto se le llama **traza**, y es la mejor herramienta para entender por qué un programa hace lo que hace.

## Diagramas de flujo

Dibujan el algoritmo: óvalos para inicio y fin, rectángulos para acciones, rombos para decisiones y flechas para el orden.

## Errores comunes

- Olvidar dar un valor inicial (`total = 0`) antes de acumular.
- Poner la inicialización **dentro** del ciclo: se reinicia en cada vuelta.
- Ciclos que nunca cambian su condición y no terminan.
- No pensar en la lista vacía.

## Para profundizar

- Haz la traza de un algoritmo tuyo en papel antes de programarlo.
