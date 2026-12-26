## Qué vas a lograr

- Entender qué es una **terminal** y una **shell**.
- Moverte por las carpetas y saber siempre dónde estás.
- Crear, copiar, mover y borrar sin usar el mouse.

## Para qué sirve

La **terminal** es una ventana donde das instrucciones escribiendo. La **shell** es el programa que las interpreta (en Linux, casi siempre Bash).

Los servidores normalmente no tienen ventanas ni mouse: se manejan así. Además, lo que escribes se puede guardar y repetir, que es la base de la automatización.

## El indicador

```
alumno@banco:~/reportes$
```

Significa: usuario `alumno`, en el equipo `banco`, dentro de `~/reportes` (`~` es tu carpeta personal). El `$` indica que espera una orden.

## La forma de un comando

```
comando  -opciones  argumentos
ls       -l         reportes
```

Las mayúsculas importan y los espacios separan. Un nombre con espacios va entre comillas.

## Ubicarse y moverse

| Comando | Qué hace |
| --- | --- |
| `pwd` | muestra la carpeta actual |
| `ls` | lista el contenido (`-l` detalles, `-a` incluye ocultos) |
| `cd reportes` | entra en una carpeta |
| `cd ..` | sube un nivel |
| `cd` | vuelve a tu carpeta personal |

Los archivos cuyo nombre empieza con punto (`.env`) están ocultos.

## Crear, copiar, mover, borrar

| Comando | Qué hace |
| --- | --- |
| `mkdir datos` | crea una carpeta (`-p` crea también las intermedias) |
| `touch notas.txt` | crea un archivo vacío |
| `cp origen destino` | copia (`-r` para carpetas) |
| `mv origen destino` | mueve **o** cambia el nombre |
| `rm archivo` | borra (`-r` para carpetas) |
| `cat archivo` | muestra el contenido |

**`rm` no tiene papelera.** Antes de borrar con comodines, ejecuta `ls` con el mismo patrón para ver qué se va a borrar.

El comodín `*` significa "cualquier texto": `ls *.csv` lista los CSV.

## Trabajar rápido

- **Tab** completa nombres. Úsalo siempre: evita errores de escritura.
- **Flecha arriba** recupera comandos anteriores; `history` los lista.
- `man comando` o `comando --help` muestran la ayuda (en esta app: `help` y `man`).
- **Ctrl + C** interrumpe el comando en curso en una terminal real.

## En Windows

PowerShell acepta `pwd`, `ls`, `cd`, `cp`, `mv`, `rm` y `cat` como nombres cortos de sus propios comandos, pero **las opciones son distintas**. Para practicar Linux de verdad en Windows existe **WSL** (Subsistema de Windows para Linux); en esta app usas una terminal simulada que no puede dañar nada.

## Errores comunes

- Ejecutar un borrado sin comprobar antes con `pwd` dónde estás.
- Escribir `cd..` sin espacio.
- Creer que `mv` solo mueve: sobre un archivo en la misma carpeta, cambia el nombre. Y si el destino existe, **lo reemplaza sin preguntar**.

## Para profundizar

- En el Laboratorio tienes una terminal libre para experimentar, incluso con `rm`.
