## Qué vas a lograr

- Entender **clases** y **objetos**.
- Usar `dataclass`.
- Elegir entre composición y herencia.

## Clase y objeto

Una **clase** es un molde; un **objeto** es un caso concreto. Juntan datos (**atributos**) y comportamiento (**métodos**).

```python
class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("Monto inválido")
        self.saldo += monto

cuenta = Cuenta("Ana")
cuenta.depositar(500)
```

`__init__` inicializa el objeto; `self` es el propio objeto.

## dataclass

Para clases que principalmente guardan datos:

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Venta:
    id: int
    sucursal: str
    monto: int

Venta(1, "talca", 500) == Venta(1, "talca", 500)   # True
```

Escribe por ti la inicialización, la comparación y la representación. `frozen=True` impide modificarla.

## Sumar o buscar en una sola línea

Cuando solo quieres un resultado (no una lista), puedes pasarle a la función una comprensión sin corchetes, llamada **expresión generadora**:

```python
ventas = [Venta(1, "talca", 500), Venta(2, "talca", 300)]
total = sum(v.monto for v in ventas)         # 800
hay_grandes = any(v.monto > 400 for v in ventas)   # True
```

Calcula los valores uno a uno, sin construir una lista intermedia en memoria.

## Herencia y composición

**Herencia**: "es un". `class CuentaVista(Cuenta)`. Reutiliza y puede redefinir métodos.

**Composición**: "tiene un". Un `Pipeline` tiene un lector y un escritor:

```python
class Pipeline:
    def __init__(self, lector, escritor):
        self.lector = lector
        self.escritor = escritor

    def ejecutar(self):
        self.escritor.guardar(self.lector.leer())
```

Prefiere composición: permite cambiar piezas (por ejemplo, un escritor falso para probar).

## Cuándo no usar clases

Si es una sola operación sin estado, una **función** es mejor. No conviertas todo en clases.

## Errores comunes

- Olvidar `self`.
- Atributos definidos en la clase (no en `__init__`) y compartidos entre objetos.
- Jerarquías de herencia profundas que nadie entiende.

## Para profundizar

- https://docs.python.org/es/3/tutorial/classes.html
