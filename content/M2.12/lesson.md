## Qué vas a lograr

- Conectarte a una base de datos desde Python.
- Usar **parámetros** para evitar inyección de SQL.
- Manejar **transacciones** y cargas masivas.

El lenguaje SQL lo aprenderás a fondo en la etapa 5. Aquí basta con sentencias simples.

## El patrón

Casi todos los controladores de Python siguen la misma interfaz (DB-API). Con SQLite, que viene incluido:

```python
import sqlite3

conexion = sqlite3.connect("banco.db")
cursor = conexion.execute("SELECT id, nombre FROM clientes")
for fila in cursor:
    print(fila)
conexion.close()
```

Con PostgreSQL se usa **psycopg**, con una forma muy parecida. Un detalle: el marcador de parámetros es `?` en SQLite y `%s` en psycopg.

## El SQL mínimo que usarás aquí

| Sentencia | Qué hace |
| --- | --- |
| `SELECT nombre FROM clientes WHERE id = 1` | Lee columnas de las filas que cumplen la condición |
| `SELECT SUM(monto) FROM ventas` | Suma una columna (`COUNT(*)` cuenta filas) |
| `INSERT INTO ventas VALUES ('talca', 100)` | Agrega una fila |
| `UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1` | Cambia las filas que cumplen la condición |

Desde Python:

```python
import sqlite3

conexion = sqlite3.connect(":memory:")   # base temporal, en memoria
conexion.execute("CREATE TABLE ventas (sucursal TEXT, monto INTEGER)")
conexion.executemany("INSERT INTO ventas VALUES (?, ?)", [("talca", 100), ("rancagua", 500)])
conexion.commit()                         # confirma los cambios

fila = conexion.execute("SELECT SUM(monto) FROM ventas").fetchone()
print(fila[0])                            # 600
```

- `executemany` ejecuta la misma sentencia una vez por cada elemento de la lista.
- `fetchone` entrega **una** fila como tupla; por eso el valor se saca con `[0]`.
- `commit` hace permanentes los cambios. Sin él se pierden al cerrar.

## Parámetros: la regla que no se rompe

```python
# PELIGRO: el texto del usuario pasa a ser parte de la consulta
conexion.execute(f"SELECT * FROM clientes WHERE nombre = '{nombre}'")

# Correcto
conexion.execute("SELECT * FROM clientes WHERE nombre = ?", (nombre,))
```

Con la primera forma, un "nombre" como `' OR '1'='1` devuelve **todos** los clientes. Se llama **inyección de SQL**.

## Transacciones

Un grupo de cambios que se aplica **completo o nada**. En una transferencia no puede descontarse de una cuenta sin abonarse a la otra.

```python
with conexion:      # confirma si todo va bien; deshace si hay un error
    conexion.execute("UPDATE cuentas SET saldo = saldo - ? WHERE id = ?", (100, 1))
    conexion.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", (100, 2))
```

(`with` en `sqlite3` maneja la transacción, **no** cierra la conexión.)

## Cargas masivas

Insertar fila por fila con confirmación en cada una es muy lento. Usa `executemany` dentro de una transacción, o la carga nativa de la base (`COPY` en PostgreSQL).

## SQLAlchemy y pools

**SQLAlchemy** es una librería que unifica distintas bases y permite trabajar con objetos. Un **pool de conexiones** mantiene conexiones abiertas para reutilizarlas, porque abrirlas es caro.

## Errores comunes

- Armar SQL con f-strings usando datos externos.
- Olvidar confirmar (`commit`) y perder los cambios.
- Dejar la contraseña de la base en el código.
- `SELECT *` de una tabla enorme cargada entera en memoria.

## Para profundizar

- https://docs.python.org/es/3/library/sqlite3.html
