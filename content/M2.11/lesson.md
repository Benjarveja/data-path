## Qué vas a lograr

- Escribir pruebas que demuestren que tu código funciona.
- Pensar en **casos límite**.
- Distinguir pruebas unitarias de integración.

## Qué es una prueba

Código que ejecuta tu código y **verifica el resultado**.

```python
def test_total_con_iva():
    assert total_con_iva(1000) == 1190
    assert total_con_iva(0) == 0
```

`assert` no hace nada si la condición es verdadera y lanza un error si es falsa.

## pytest

La herramienta más usada: busca archivos `test_*.py` y funciones `test_*`, y muestra qué falló.

```bash
pytest
```

```python
import pytest

def test_monto_negativo():
    with pytest.raises(ValueError):
        girar(100, -1)
```

Una **fixture** prepara algo que varias pruebas necesitan (datos, una carpeta temporal):

```python
@pytest.fixture
def ventas():
    return [("talca", 100)]

def test_resumen(ventas):
    assert resumen(ventas) == {"talca": 100}
```

## Casos límite

Donde se esconden los errores:

- lista **vacía**, un solo elemento, elementos repetidos;
- cero, negativos, números enormes;
- texto vacío, con espacios, con tildes;
- valores faltantes (`None`);
- el borde exacto: si la regla es "más de 1.000", prueba 1.000 y 1.001.

## Unitarias, integración y mocks

- **Unitaria**: una función aislada. Rápida.
- **Integración**: varias piezas juntas (tu código con una base de datos real de pruebas).
- **Mock**: un reemplazo falso de algo externo (una API, el reloj) para probar sin depender de él.

## Una buena prueba

Falla cuando el código está mal. Si nunca la has visto fallar, no sabes si sirve.

## Errores comunes

- Probar solo el caso feliz.
- Pruebas que dependen del orden o de la fecha de hoy.
- Usar datos personales reales en las pruebas.

## Para profundizar

- https://docs.pytest.org/
- En esta app escribes las verificaciones con `assert`; pytest lo usarás en tu equipo o en Codespaces.
