## Qué vas a lograr

- Saber qué hace el **procesador** y qué son sus **núcleos**.
- Explicar la diferencia entre **RAM** y **disco**, y entre SSD y HDD.
- Tener una noción de las **diferencias de velocidad**: la base para entender por qué un proceso de datos es lento.

## El procesador (CPU)

Ejecuta instrucciones, una tras otra, miles de millones por segundo. La velocidad del reloj se mide en GHz.

Un procesador actual tiene varios **núcleos**: cada uno puede ejecutar instrucciones de forma independiente. Con 8 núcleos pueden avanzar 8 cosas a la vez, **siempre que el trabajo se pueda dividir**. Un programa que no fue escrito para repartir su trabajo usa un solo núcleo, tenga tu equipo los que tenga.

## La memoria en niveles

Ninguna memoria es a la vez muy rápida, muy grande y barata. Por eso se combinan varias:

| Nivel | Tamaño típico | Tiempo de acceso aproximado | ¿Sobrevive al apagado? |
| --- | --- | --- | --- |
| **Caché** (dentro de la CPU) | MB | ~1 nanosegundo | No |
| **RAM** | GB | ~100 nanosegundos | No |
| **SSD** | cientos de GB o TB | ~100 microsegundos | Sí |
| **HDD** (disco con platos) | TB | ~10 milisegundos | Sí |
| **Otro computador por internet** | ilimitado | decenas o cientos de milisegundos | Sí |

1 milisegundo = 1.000 microsegundos = 1.000.000 de nanosegundos.

Para sentir la escala: si leer de la caché tomara **1 segundo**, la RAM tomaría un par de minutos, el SSD más de un día y el HDD **varios meses**.

## SSD y HDD

- **HDD**: platos que giran y un cabezal que se mueve. Barato por GB; lento sobre todo cuando salta entre posiciones.
- **SSD**: chips sin partes móviles. Mucho más rápido, en especial en lecturas dispersas.

Ambos leen **datos seguidos** (secuenciales) mucho más rápido que datos repartidos. Los formatos y bases de datos analíticas se diseñan alrededor de esta idea.

## Qué pasa si falta memoria

Cuando la RAM se llena, el sistema operativo usa parte del disco como si fuera memoria (**memoria virtual** o *swap*). Nada falla de inmediato, pero todo se vuelve muy lento porque el disco es miles de veces más lento. Si tampoco alcanza, el programa se cierra con un error de memoria.

Para datos grandes hay dos salidas: **procesar por partes** (leer un bloque, resumirlo, soltarlo y seguir) o usar **más máquinas**.

## Diagnosticar lentitud

| Síntoma en el monitor | Cuello de botella probable |
| --- | --- |
| CPU al 100%, memoria y disco tranquilos | Cálculo |
| Memoria llena y disco muy activo | Falta RAM (swap) |
| CPU baja y disco al 100% | Lectura o escritura |
| Todo bajo, pero el programa espera | Red u otro servicio |

## Errores comunes

- Creer que más núcleos aceleran cualquier programa.
- Comprar más CPU cuando el problema es el disco o la memoria. **Primero mide.**
- Pensar que "guardar en caché" es guardar en disco. Una caché es una copia temporal cercana para no volver a buscar lejos.

## Para profundizar

- Abre el administrador de tareas (Windows: `Ctrl + Shift + Esc`) y observa CPU, memoria y disco mientras abres varios programas.
