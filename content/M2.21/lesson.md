## Qué vas a lograr

- Crear programas que se manejan desde la terminal con **argumentos**.
- **Validar** datos de entrada.
- Devolver **códigos de salida** correctos.

## argparse

Viene con Python y genera la ayuda automáticamente.

```python
import argparse
import sys

def main(argv=None):
    parser = argparse.ArgumentParser(description="Carga ventas")
    parser.add_argument("archivo")
    parser.add_argument("--sucursal", default="todas")
    parser.add_argument("--limite", type=int, default=100)
    parser.add_argument("--simular", action="store_true")
    args = parser.parse_args(argv)
    ...
    return 0

if __name__ == "__main__":
    sys.exit(main())
```

```bash
python carga.py ventas.csv --limite 10 --simular
python carga.py --help
```

Recibir `argv` como parámetro permite probar `main` sin usar la terminal. **Typer** es una librería popular que construye lo mismo a partir de las anotaciones de tipo.

`--simular` (o `--dry-run`) muestra lo que haría sin hacerlo: muy recomendable en procesos que modifican datos.

## Códigos de salida

`0` éxito; otro número, error. El orquestador que ejecute tu programa depende de eso. Los errores se escriben en la salida de error (`sys.stderr`).

## Validar la entrada

Todo lo que viene de fuera puede venir mal. **Pydantic** define la forma esperada y rechaza lo que no cumple:

```python
from pydantic import BaseModel, Field

class Venta(BaseModel):
    id: int
    sucursal: str
    monto: int = Field(gt=0)

Venta(id="7", sucursal="talca", monto=100)   # convierte "7" a 7
```

La idea es la misma sin librerías: validar **en el borde** y que el resto del programa confíe en los datos.

## Errores comunes

- Rutas y fechas escritas fijas en el código.
- Terminar con código 0 aunque haya fallado.
- Validar a medias y descubrir el problema muy adentro.

## Para profundizar

- https://docs.python.org/es/3/library/argparse.html
- https://docs.pydantic.dev/
