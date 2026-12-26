## Qué vas a lograr

- Moverte entre carpetas usando **rutas** absolutas y relativas.
- Saber qué indica (y qué no) una **extensión**.
- Distinguir archivos de **texto** y **binarios**.
- Entender **UTF-8** y por qué a veces aparece "Ã±" donde debía ir una "ñ".

## Archivos y carpetas

Un **archivo** es un conjunto de bytes con un nombre. Una **carpeta** (o *directorio*) contiene archivos y otras carpetas. Juntos forman un **árbol**.

## Rutas

Una **ruta** dice dónde está algo.

- **Absoluta**: parte desde la raíz y funciona desde cualquier lugar.
  - Linux: `/home/ana/reportes/ventas.csv`
  - Windows: `C:\Users\ana\reportes\ventas.csv`
- **Relativa**: parte desde la carpeta en la que estás.
  - `reportes/ventas.csv`

Atajos: `.` es la carpeta actual, `..` es la carpeta de arriba y `~` tu carpeta personal.

Si estás en `/home/ana/reportes` y escribes `../fotos`, llegas a `/home/ana/fotos`.

En Linux las mayúsculas importan: `Ventas.csv` y `ventas.csv` son archivos distintos. En los nombres evita espacios y tildes: `ventas_2026_03.csv` es mejor que `Ventas marzo (final).csv`.

## Extensiones

La extensión (`.csv`, `.pdf`, `.py`) es una **pista** sobre el contenido, no una garantía. Renombrar `foto.jpg` a `foto.csv` no lo convierte en tabla.

## Texto y binario

- **Texto**: sus bytes representan caracteres. Se puede abrir con un editor: `.txt`, `.csv`, `.json`, `.sql`, `.py`.
- **Binario**: tiene una estructura propia que solo ciertos programas entienden: `.jpg`, `.zip`, `.xlsx`, `.parquet`.

## Codificaciones

Para guardar texto hay que acordar qué número representa cada letra. Ese acuerdo es la **codificación**.

- **ASCII**: 128 caracteres, sin ñ ni tildes.
- **UTF-8**: puede representar todos los alfabetos y emojis. Usa 1 byte para los caracteres ASCII y entre 2 y 4 para los demás. **Es la que debes usar.**
- **Latin-1 / Windows-1252**: antiguas, todavía aparecen en sistemas viejos.

Si un archivo se escribe con una codificación y se lee con otra, aparecen cosas como `AÃ±o` en vez de `Año`. Los datos no están necesariamente dañados: se están **interpretando mal**.

Otro detalle clásico: Windows termina las líneas con dos caracteres (CRLF) y Linux con uno (LF).

## Compresión

Comprimir es guardar lo mismo en menos bytes aprovechando repeticiones (`.zip`, `.gz`). Es **sin pérdida**: se recupera idéntico. Fotos y videos suelen usar compresión **con pérdida**, que descarta detalle; jamás se usa para datos como montos.

## Errores comunes

- Usar una ruta absoluta de tu computador dentro de un programa: en otro equipo no existe.
- Abrir un CSV en una planilla y guardarlo sin mirar: puede cambiar fechas, borrar ceros a la izquierda o cambiar la codificación.
- Creer que la extensión define el contenido.

## Para profundizar

- Activa en tu explorador de archivos la opción de **ver extensiones**.
