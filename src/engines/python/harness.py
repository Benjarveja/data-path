# Se ejecuta una vez dentro de Pyodide. Corre el código del alumno en un
# espacio de nombres limpio y después cada prueba por separado.
import ast
import importlib
import io
import json
import linecache
import logging
import os
import shutil
import sys
import traceback

MAX_OUTPUT = 20_000


class _Output(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > MAX_OUTPUT:
            raise RuntimeError("Demasiada salida: revisa si tienes un ciclo que no termina")
        return super().write(text)


def _describe(error):
    line = getattr(error, "lineno", None) if isinstance(error, SyntaxError) else None
    if line is None:
        for frame in traceback.extract_tb(error.__traceback__):
            if frame.filename == "tu_codigo.py":
                line = frame.lineno
    return {"type": type(error).__name__, "message": str(error), "line": line}


def _reset(env):
    """El intérprete se reutiliza: se borra lo que dejó la ejecución anterior."""
    for name, module in list(sys.modules.items()):
        if str(getattr(module, "__file__", "")).startswith("/work/"):
            del sys.modules[name]
    importlib.invalidate_caches()
    logging.root.handlers.clear()
    logging.root.setLevel(logging.WARNING)
    logging.Logger.manager.loggerDict.clear()
    os.environ.clear()
    os.environ.update(env)
    sys.argv = ["tu_codigo.py"]
    if "/work" not in sys.path:
        sys.path.insert(0, "/work")


_ENVIRONMENT = dict(os.environ)


def dp_run(code, tests, stdin_text, files_json):
    # Carpeta de trabajo nueva en cada ejecución: los archivos no se arrastran.
    os.chdir("/")
    shutil.rmtree("/work", ignore_errors=True)
    os.makedirs("/work")
    os.chdir("/work")
    for name, content in json.loads(files_json).items():
        os.makedirs(os.path.dirname(name) or ".", exist_ok=True)
        with open(name, "w", encoding="utf-8", newline="") as handle:
            handle.write(content)
    _reset(_ENVIRONMENT)

    out = _Output()
    pending = iter(stdin_text.splitlines())

    def fake_input(prompt=""):
        out.write(str(prompt))
        try:
            value = next(pending)
        except StopIteration:
            raise EOFError("input() pidió un dato y no quedan más") from None
        out.write(value + "\n")
        return value

    scope = {"__name__": "__main__", "input": fake_input}
    result = {"ok": True, "error": None, "tests": []}
    previous = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    # El código no existe como archivo: sin esto, un traceback mostraría los
    # números de línea pero no las líneas, y no se podría aprender a leerlo.
    linecache.cache["tu_codigo.py"] = (len(code), None, code.splitlines(True), "tu_codigo.py")
    try:
        try:
            exec(compile(code, "tu_codigo.py", "exec"), scope)
        except BaseException as error:
            result["ok"] = False
            result["error"] = _describe(error)
        if result["ok"] and tests:
            scope["__salida__"] = out.getvalue()
            # Para pruebas que necesitan el código, por ejemplo importarlo como módulo.
            scope["__codigo__"] = code
            for node in ast.parse(tests).body:
                source = ast.get_source_segment(tests, node)
                module = ast.Module(body=[node], type_ignores=[])
                is_assert = isinstance(node, ast.Assert)
                try:
                    exec(compile(module, "pruebas.py", "exec"), scope)
                    if is_assert:
                        result["tests"].append({"source": source, "passed": True, "message": ""})
                except BaseException as error:
                    result["ok"] = False
                    message = "" if isinstance(error, AssertionError) and not str(error) else f"{type(error).__name__}: {error}"
                    result["tests"].append({"source": source, "passed": False, "message": message})
                    if not is_assert:
                        break
    finally:
        sys.stdout, sys.stderr = previous
    result["stdout"] = out.getvalue()
    return json.dumps(result)
