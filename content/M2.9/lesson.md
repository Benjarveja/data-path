## Qué vas a lograr

- Entender qué es una **dependencia**.
- Crear **entornos virtuales**.
- Fijar versiones para que tu programa funcione igual en otra máquina.

## El problema

Tus programas usan librerías de terceros. Dos proyectos pueden necesitar versiones distintas de la misma. Si las instalas todas juntas, se pisan.

## Entorno virtual

Es una carpeta con su propio Python y sus propias librerías, **una por proyecto**.

```bash
python -m venv .venv
source .venv/bin/activate        # Linux y macOS
.venv\Scripts\activate           # Windows
pip install requests
```

La carpeta `.venv` **no se sube a Git**: se puede reconstruir.

## Declarar dependencias

La forma clásica:

```bash
pip freeze > requirements.txt
pip install -r requirements.txt
```

La forma actual es `pyproject.toml`, que describe el proyecto:

```toml
[project]
name = "carga-ventas"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = ["requests>=2.32,<3"]
```

## uv

**uv** es una herramienta rápida que crea el entorno, instala y genera un archivo de bloqueo:

```bash
uv init carga-ventas
uv add requests
uv run python carga.py
```

El **archivo de bloqueo** (`uv.lock`) guarda las versiones exactas de todo, incluidas las dependencias de las dependencias. Sí se sube a Git.

## Versiones

`2.32.3` = **mayor.menor.parche**. Por convención (versionado semántico), un cambio de número mayor puede romper tu código.

## Errores comunes

- `pip install` sin activar el entorno.
- No fijar versiones: "en mi computador funciona".
- Instalar un paquete con nombre parecido al real. Revisa el nombre: existen paquetes maliciosos que imitan a los conocidos.

## Para profundizar

- https://packaging.python.org/
- https://docs.astral.sh/uv/
- En la app no se instalan librerías reales. Lo harás en la misión en Codespaces cuando esté disponible.
