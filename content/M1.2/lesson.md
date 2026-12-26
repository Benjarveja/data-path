## Qué vas a lograr

- Mirar archivos grandes sin abrirlos enteros.
- Buscar, contar, ordenar y extraer columnas.
- **Encadenar** comandos con tuberías y guardar resultados.

Con esto puedes investigar un registro de millones de líneas en un servidor donde no hay planilla.

## Mirar

| Comando | Qué hace |
| --- | --- |
| `head -n 5 archivo` | primeras 5 líneas |
| `tail -n 5 archivo` | últimas 5 líneas |
| `wc -l archivo` | cuenta líneas |
| `cat -n archivo` | muestra numerado |

## Buscar

`grep PATRÓN archivo` muestra las líneas que contienen el patrón.

| Opción | Efecto |
| --- | --- |
| `-i` | ignora mayúsculas |
| `-v` | muestra las que **no** calzan |
| `-c` | cuenta las líneas |
| `-n` | muestra el número de línea |
| `-r` | busca en una carpeta completa |

`find . -name "*.csv"` busca **archivos** por nombre; `grep` busca **dentro** de ellos.

## Tuberías y redirecciones

- `|` entrega la salida de un comando como entrada del siguiente.
- `>` guarda la salida en un archivo (**reemplaza** lo que había).
- `>>` agrega al final.
- `<` toma la entrada desde un archivo.

```bash
grep ERROR app.log | wc -l
```

"Toma las líneas con ERROR y cuéntalas."

## Ordenar, contar y cortar

| Comando | Qué hace |
| --- | --- |
| `cut -d , -f 2` | se queda con la columna 2, separada por comas |
| `sort` | ordena (`-n` como números, `-r` al revés) |
| `uniq -c` | cuenta repeticiones **consecutivas** |

La combinación más útil de este módulo:

```bash
cut -d , -f 2 movimientos.csv | sort | uniq -c | sort -nr
```

1. se queda con la columna;
2. ordena para juntar iguales;
3. cuenta cada grupo;
4. ordena de mayor a menor.

Es el equivalente de un `GROUP BY` de SQL.

## sed y awk

Los verás en servidores reales: `sed` transforma texto línea a línea (`sed 's/antes/despues/g' archivo`) y `awk` trabaja por columnas (`awk -F, '{print $2}' archivo`). La terminal de esta app todavía no los simula.

## Errores comunes

- Usar `uniq` sin `sort` antes: cuenta mal.
- Ordenar números como texto: "100" queda antes que "20". Usa `sort -n`.
- Redirigir sobre el mismo archivo que se lee (`sort a.txt > a.txt`): en una terminal real lo deja **vacío**.
- Olvidar la línea de encabezado al contar registros de un CSV.

## Para profundizar

- Manual de GNU Coreutils: https://www.gnu.org/software/coreutils/manual/
