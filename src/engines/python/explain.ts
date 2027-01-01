/** Traduce los errores más comunes a una pista concreta en español (RF-27). */
const HELP: Record<string, string> = {
  SyntaxError:
    'Python no entiende cómo está escrita la línea. Revisa dos puntos (:), paréntesis, corchetes y comillas sin cerrar, también en la línea anterior.',
  IndentationError:
    'La sangría no calza. Dentro de if, for, while y def las líneas van con 4 espacios, todas al mismo nivel.',
  TabError: 'Mezclaste tabulaciones y espacios. Usa solo espacios.',
  NameError:
    'Usaste un nombre que no existe todavía. Revisa que esté bien escrito (mayúsculas incluidas), que lo hayas definido antes y que el texto vaya entre comillas.',
  UnboundLocalError:
    'Dentro de la función usas una variable antes de darle un valor. Crea la variable al comienzo de la función.',
  TypeError:
    'Mezclaste tipos que no se pueden combinar (por ejemplo, texto con número) o llamaste una función con argumentos equivocados.',
  ValueError: 'El tipo es correcto pero el valor no sirve, como int("hola").',
  KeyError:
    'La clave no existe en el diccionario. Comprueba con "in" o usa .get(clave, valor_por_defecto).',
  IndexError: 'Pediste una posición que no existe. Las posiciones van de 0 a len(lista) - 1.',
  AttributeError: 'Ese objeto no tiene ese atributo o método. Revisa de qué tipo es con type().',
  ZeroDivisionError: 'Estás dividiendo por cero. Revisa el divisor antes de dividir.',
  FileNotFoundError: 'El archivo no existe en esa ruta. Revisa el nombre y la carpeta.',
  FileExistsError: 'Ya existe algo con ese nombre. El modo "x" solo crea archivos nuevos.',
  UnicodeDecodeError:
    'El archivo no está en la codificación con la que intentas leerlo. Prueba indicando encoding, por ejemplo "cp1252" o "latin-1".',
  JSONDecodeError:
    'El texto no es JSON válido. Revisa la línea y la columna del mensaje: comillas dobles, sin coma al final.',
  ModuleNotFoundError:
    'No existe un módulo con ese nombre. Revisa cómo está escrito: dentro de la app están la biblioteca estándar y los archivos que trae el ejemplo o el ejercicio.',
  ImportError: 'El módulo existe, pero no tiene ese nombre adentro. Revisa cómo está escrito.',
  RecursionError: 'La función se llama a sí misma sin detenerse. Falta el caso que termina.',
  EOFError:
    'input() pidió un dato y no había más entrada. Escribe los datos en el cuadro de entrada.',
}

export const explainPythonError = (type: string) => HELP[type]
