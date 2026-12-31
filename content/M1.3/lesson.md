## Qué vas a lograr

- Convertir una serie de comandos en un **script**.
- Entender permisos de ejecución, argumentos, códigos de salida y variables de entorno.
- Leer una programación de **cron**.

## Un script es una receta

Un script es un archivo de texto con comandos, uno por línea:

```bash
#!/usr/bin/env bash
# respaldo.sh: copia los datos del día
set -euo pipefail

origen="$1"
destino="$HOME/respaldos/$(date +%F)"

mkdir -p "$destino"
cp -r "$origen" "$destino"
echo "Respaldo listo en $destino"
```

- La primera línea (**shebang**) dice qué programa lo interpreta.
- `#` inicia un comentario.
- `set -euo pipefail` hace que el script **se detenga ante un error** en vez de seguir como si nada: corta si un comando falla (`-e`), si usas una variable que no existe (`-u`) o si falla cualquier paso de una tubería (`pipefail`).

## Permiso de ejecución

```bash
chmod +x respaldo.sh
./respaldo.sh datos
```

`chmod` cambia permisos. `+x` permite ejecutar. El `./` indica "el que está en esta carpeta".

## Variables y argumentos

| Escritura | Significa |
| --- | --- |
| `nombre="Ana"` | crear (sin espacios alrededor del `=`) |
| `"$nombre"` | usar su valor, entre comillas |
| `$1`, `$2` | primer y segundo argumento |
| `$#` | cuántos argumentos llegaron |
| `$(comando)` | la salida de un comando |

Las comillas evitan que un nombre con espacios se parta en dos.

## Códigos de salida

Todo comando termina con un número: **0 es éxito**, cualquier otro es error. `$?` muestra el último. Las herramientas que programan tareas miran ese número para saber si reintentar o avisar. Termina con `exit 1` cuando tu script detecte un problema.

## Variables de entorno

Son valores disponibles para los programas: `HOME`, `PATH` (dónde buscar comandos) o configuraciones tuyas:

```bash
export BANCO_BD="srv-datos-01"
```

Así el mismo script funciona en pruebas y en producción. Las **claves** no se escriben en el código: se entregan por variables de entorno o un gestor de secretos.

## cron

Ejecuta tareas en horarios. Cinco campos y el comando:

```
┌ minuto (0-59)
│ ┌ hora (0-23)
│ │ ┌ día del mes
│ │ │ ┌ mes
│ │ │ │ ┌ día de la semana (0 = domingo)
30 2 * * * /opt/banco/respaldo.sh /datos
```

`30 2 * * *` = todos los días a las 02:30. `*/15 * * * *` = cada 15 minutos.

cron no reintenta ni avisa por sí solo: en la etapa 9 verás los orquestadores, que sí lo hacen.

## Errores comunes

- `nombre = "Ana"` (con espacios, Bash cree que `nombre` es un comando).
- No usar comillas en `"$archivo"`.
- Que funcione a mano pero no en cron, porque cron corre con otro `PATH` y otra carpeta: usa rutas absolutas.
- Guardar contraseñas dentro del script.

## Para profundizar

- Manual de Bash: https://www.gnu.org/software/bash/manual/
- La terminal de esta app no ejecuta scripts. Los escribirás de verdad en la misión en Codespaces, cuando esté disponible.
