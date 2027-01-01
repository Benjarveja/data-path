# Qué "piezas" de Python usa un trozo de código. Sirve para comprobar que ningún
# ejercicio pida algo que las lecciones todavía no mostraron. Corre en Pyodide.
import ast
import builtins
import json

NODOS = {
    ast.For: "ciclo for",
    ast.While: "ciclo while",
    ast.If: "if",
    ast.IfExp: "if dentro de una expresión",
    ast.ListComp: "comprensión de lista",
    ast.DictComp: "comprensión de diccionario",
    ast.SetComp: "comprensión de conjunto",
    ast.GeneratorExp: "expresión generadora",
    ast.Lambda: "lambda",
    ast.FunctionDef: "def",
    ast.ClassDef: "class",
    ast.Return: "return",
    ast.Yield: "yield",
    ast.Try: "try",
    ast.Raise: "raise",
    ast.With: "with",
    ast.JoinedStr: "f-string",
    ast.AugAssign: "+= y similares",
    ast.Break: "break",
    ast.Continue: "continue",
    ast.Delete: "del",
    ast.Match: "match",
    ast.Nonlocal: "nonlocal",
    ast.Starred: "asterisco para repartir (*)",
    ast.Slice: "porción [a:b]",
    ast.In: "operador in",
    ast.NotIn: "operador in",
    ast.BitAnd: "operador &",
    ast.BitOr: "operador |",
    ast.BitXor: "operador ^",
}


def _rasgos(arbol):
    for nodo in ast.walk(arbol):
        for tipo, nombre in NODOS.items():
            if isinstance(nodo, tipo):
                yield nombre
        if isinstance(nodo, ast.Call):
            if isinstance(nodo.func, ast.Name) and hasattr(builtins, nodo.func.id):
                # Crear una excepción no es una pieza aparte: lo que se enseña es raise.
                objeto = getattr(builtins, nodo.func.id)
                if not (isinstance(objeto, type) and issubclass(objeto, BaseException)):
                    yield f"función {nodo.func.id}()"
            if isinstance(nodo.func, ast.Attribute):
                yield f"método .{nodo.func.attr}()"
            for argumento in nodo.keywords:
                if argumento.arg:
                    yield f"argumento {argumento.arg}="
        if isinstance(nodo, (ast.Import, ast.ImportFrom)):
            modulos = [nodo.module] if isinstance(nodo, ast.ImportFrom) else [a.name for a in nodo.names]
            for modulo in modulos:
                yield f"import {modulo}"
        if isinstance(nodo, ast.FunctionDef) and nodo.decorator_list:
            yield "decorador"
        # Los asteriscos de una definición y el ** de una llamada no son nodos propios.
        if isinstance(nodo, (ast.FunctionDef, ast.Lambda)):
            if nodo.args.vararg:
                yield "parámetro con * (como *args)"
            if nodo.args.kwarg:
                yield "parámetro con ** (como **kwargs)"
        if isinstance(nodo, ast.Call) and any(k.arg is None for k in nodo.keywords):
            yield "repartir un diccionario con **"
        if isinstance(nodo, (ast.For, ast.comprehension, ast.Assign)):
            destinos = nodo.targets if isinstance(nodo, ast.Assign) else [nodo.target]
            if any(isinstance(d, ast.Tuple) for d in destinos):
                yield "desempaquetar en varias variables"


def dp_rasgos(codigo):
    """Lista de rasgos en JSON, o null si el texto no es Python."""
    try:
        arbol = ast.parse(codigo)
    except SyntaxError:
        return "null"
    return json.dumps(sorted(set(_rasgos(arbol))))
