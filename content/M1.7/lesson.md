## Qué vas a lograr

- Leer y escribir **expresiones regulares** sencillas.
- Validar formatos como fechas o códigos.
- Usarlas en `grep`, Python y SQL.

## Qué son

Una expresión regular (*regex*) describe **un patrón de texto**. En lugar de buscar "ERR-001" exacto, buscas "ERR- seguido de tres dígitos".

## Los ladrillos

| Símbolo | Significa |
| --- | --- |
| `abc` | exactamente esos caracteres |
| `.` | cualquier carácter |
| `\d` | un dígito (`[0-9]`) |
| `\w` | letra, dígito o `_` |
| `\s` | un espacio |
| `[aeiou]` | uno de la lista |
| `[A-Z]` | uno del rango |
| `[^0-9]` | uno que **no** esté en la lista |
| `^` | inicio |
| `$` | final |

## Repeticiones

| Símbolo | Cuántas veces lo anterior |
| --- | --- |
| `?` | 0 o 1 |
| `*` | 0 o más |
| `+` | 1 o más |
| `{4}` | exactamente 4 |
| `{2,5}` | entre 2 y 5 |

## Grupos y alternativas

`(ERROR|WARN)` calza con cualquiera de las dos. Los paréntesis también agrupan: `(ab)+`.

Para buscar un símbolo especial de forma literal se antepone `\`: `\.` es un punto de verdad.

## Las anclas importan

`\d{4}` encuentra cuatro dígitos **en cualquier parte**: también calza con `123456`. Para validar que **todo** el texto sea un año: `^\d{4}$`.

## Dónde las usarás

```bash
grep -E "ERR-[0-9]{3}" app.log
```

```python
import re
re.fullmatch(r"\d{4}-\d{2}-\d{2}", "2026-03-05")
```

```sql
SELECT * FROM clientes WHERE codigo ~ '^CL-[0-9]+$';  -- PostgreSQL
```

Cada herramienta tiene pequeñas diferencias; por ejemplo, `grep` sin `-E` usa otra sintaxis.

## Errores comunes

- Olvidar `^` y `$` al validar.
- Usar `.` cuando se quería un punto.
- Creer que un formato correcto implica un dato correcto: `2026-99-99` tiene forma de fecha y no existe.
- Escribir una expresión enorme que nadie puede mantener.

## Para profundizar

- Documentación de Python, módulo `re`: https://docs.python.org/es/3/library/re.html
