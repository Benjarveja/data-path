## Qué vas a lograr

- Entender qué hace un **sistema operativo**.
- Distinguir **programa**, **proceso** e **hilo**.
- Saber qué son los **usuarios** y **permisos**.
- Ubicar Windows, Linux y macOS.

## Para qué sirve

El **sistema operativo** (SO) administra el hardware y lo reparte entre los programas:

- decide qué programa usa el procesador y por cuánto rato;
- entrega memoria a cada uno y evita que se pisen;
- organiza los archivos en el disco;
- controla quién puede hacer qué.

Sin él, cada programa tendría que saber hablar con cada modelo de disco y de teclado.

## Programa, proceso e hilo

- **Programa**: las instrucciones guardadas en un archivo. No hace nada por sí solo.
- **Proceso**: un programa **en ejecución**, con su propia memoria. Si abres dos ventanas independientes de un programa puedes tener dos procesos.
- **Hilo**: una línea de ejecución dentro de un proceso. Los hilos de un mismo proceso comparten memoria.

Cada proceso tiene un número identificador, el **PID**. El administrador de tareas los muestra con su consumo de CPU y memoria, y permite **terminarlos**. Terminar un proceso es brusco: lo que no se guardó se pierde.

## Usuarios y permisos

Cada persona (y muchos programas) actúa como un **usuario**. Los permisos definen qué puede **leer**, **escribir** o **ejecutar**.

Existe un usuario con poder total: **administrador** en Windows, **root** en Linux. La regla profesional se llama **mínimo privilegio**: trabaja con los permisos justos y eleva solo cuando haga falta. Un programa malicioso o un error hacen tanto daño como permisos tenga quien lo ejecuta.

## Los sistemas que verás

| Sistema | Dónde predomina | Qué te importa |
| --- | --- | --- |
| **Windows** | Computadores de oficina | Probablemente tu equipo. Tiene **WSL** para usar Linux dentro |
| **Linux** | Servidores, nube, contenedores | Donde correrán casi todos tus pipelines. Hay muchas *distribuciones* (Ubuntu, Debian, Red Hat) |
| **macOS** | Equipos Apple | Su terminal se parece a la de Linux |

Por eso, desde la etapa 1 aprenderás la terminal de Linux.

## Errores comunes

- Trabajar siempre como administrador "para que no moleste".
- Terminar procesos sin saber qué son: algunos sostienen el sistema.
- Creer que cerrar una ventana siempre termina el proceso: muchos siguen en segundo plano.

## Para profundizar

- En el administrador de tareas, mira la pestaña **Detalles** y ubica los PID.
