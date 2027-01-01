## Qué vas a lograr

- Registrar lo que hace un programa con `logging`.
- Separar la **configuración** del código.
- Manejar **secretos** sin exponerlos.

Un proceso que corre de madrugada no tiene a nadie mirando. Los registros son la única forma de saber qué pasó.

## logging en vez de print

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger(__name__)

log.info("Inicio de la carga")
log.warning("Llegaron %s filas sin sucursal", 12)
log.error("No se pudo conectar")
```

| Nivel | Para |
| --- | --- |
| `DEBUG` | detalle para investigar |
| `INFO` | hitos normales |
| `WARNING` | algo raro, se continúa |
| `ERROR` | una operación falló |
| `CRITICAL` | no se puede seguir |

El nivel configurado filtra: con `INFO` no se muestran los `DEBUG`. Dentro de un `except`, `log.exception("...")` incluye el traceback.

Un buen registro dice **qué**, **cuánto** y **con qué**: "cargadas 1.240 filas de ventas_2026-03-05.csv en 8 s".

## Nunca en los registros

Contraseñas, tokens, números de tarjeta ni datos personales. Los registros se copian y se guardan mucho tiempo.

## Configuración

Lo que cambia entre ambientes (rutas, servidores, límites) no va escrito en el código:

```python
import os

limite = int(os.environ.get("LIMITE_FILAS", "1000"))
servidor = os.environ["BD_SERVIDOR"]     # si falta, falla de inmediato
```

Fallar al comienzo es mejor que fallar a mitad del proceso.

## Secretos

- Variables de entorno o un gestor de secretos.
- Un archivo `.env` local **agregado a `.gitignore`**.
- Si un secreto se subió a Git, **cámbialo**: borrar el archivo no lo quita del historial.

## Errores comunes

- Usar `print` en procesos desatendidos.
- Registrar todo como `ERROR`: se deja de mirar.
- Valores por defecto para credenciales.

## Para profundizar

- https://docs.python.org/es/3/howto/logging.html
