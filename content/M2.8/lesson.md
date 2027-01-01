Antes de este módulo necesitas M2.6 (excepciones) y M2.7 (archivos, CSV y JSON).

## Por qué importa

La carga nocturna del banco falló. En la mañana solo encuentras la palabra `Error` en una pantalla: sin hora, sin archivo y sin saber cuánto alcanzó a cargar.

Además, el mismo programa tiene que correr en tu computador con datos de prueba y en el servidor con los reales, sin editar el código. Y alguien dejó escrita la clave de la base de datos dentro del programa, en un repositorio que ven veinte personas.

Un proceso que corre solo necesita dos cosas: **contar lo que hizo** y **recibir desde fuera lo que cambia**.

## Qué vas a lograr

- Registrar con `logging` qué hizo un programa y con qué gravedad.
- Enviar los registros a la pantalla y a un archivo.
- Sacar la configuración del código, con variables de entorno y archivos.
- Manejar **secretos** sin exponerlos.

Los ejemplos no muestran la hora en los registros, porque sería distinta en cada ejecución y no podrías comparar tu salida con la del texto.

## 1. De print a logging

### El problema

Con `print`, un aviso grave se ve igual que un detalle sin importancia. No puedes apagar los detalles sin borrar líneas, y los mensajes se mezclan con los resultados.

### La idea

El módulo `logging` le pone a cada mensaje un **nivel** de gravedad:

```python
import logging

logging.warning("Llegaron %s filas sin sucursal", 12)
logging.error("No se pudo abrir %s", "ventas.csv")
logging.info("Esto no se ve")
```

Salida:

```text
WARNING:root:Llegaron 12 filas sin sucursal
ERROR:root:No se pudo abrir ventas.csv
```

Cada línea trae el nivel, el nombre de quien registra (`root` es el general) y el mensaje. El `info` no apareció: si no dices otra cosa, solo se muestra de `WARNING` hacia arriba.

| Nivel | Valor | Para qué |
| --- | --- | --- |
| `DEBUG` | 10 | Detalle para investigar |
| `INFO` | 20 | Hitos normales: inicio, fin, cantidades |
| `WARNING` | 30 | Algo raro, pero se continúa |
| `ERROR` | 40 | Una operación falló |
| `CRITICAL` | 50 | El programa no puede seguir |

Hay un **umbral**: lo que está por debajo se descarta.

```text
 CRITICAL  50 ┐
 ERROR     40 │ se muestran
 WARNING   30 ┘ ◄ umbral
 INFO      20   se descartan
 DEBUG     10
```

### Los huecos %s

En `"Llegaron %s filas", 12`, el `%s` es un hueco que `logging` rellena con el valor que va después de la coma. Lo hace solo si el mensaje se va a mostrar. Una f-string también funciona, pero arma el texto aunque después se descarte.

### El error típico

Pasar un valor sin dejarle hueco:

```text
logging.warning("Filas:", 12)

--- Logging error ---
...
TypeError: not all arguments converted during string formatting
```

El programa sigue, pero el mensaje se pierde y en su lugar aparece ese informe. La forma correcta es `logging.warning("Filas: %s", 12)`.

<!-- ejercicio M2.8-04 -->

## 2. Configurar: basicConfig

### El problema

Quieres ver también los `INFO`, y con otro formato.

### La idea

`basicConfig` fija el umbral y la forma de cada línea:

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s: %(message)s",
)

logging.debug("Fila leída: %s", {"id": 1})
logging.info("Inicio de la carga")
logging.warning("Falta la sucursal")
```

Salida:

```text
INFO: Inicio de la carga
WARNING: Falta la sucursal
```

Con `level=logging.DEBUG` aparecería también la primera línea. Cambiar esa sola palabra enciende todo el detalle, sin tocar el resto del programa.

| En `format` | Se reemplaza por |
| --- | --- |
| `%(levelname)s` | El nivel |
| `%(message)s` | El mensaje |
| `%(name)s` | Quién registra |
| `%(asctime)s` | Fecha y hora |
| `%(funcName)s` | La función donde se llamó |
| `%(lineno)d` | El número de línea |

En un proceso real incluye siempre la hora. Es lo primero que vas a buscar:

```text
format="%(asctime)s %(levelname)s %(message)s"

2027-01-04 03:00:01,532 INFO Inicio
```

### El error típico: se configura una sola vez

```python
import logging

logging.warning("Arrancando")
logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s: %(message)s",
)
logging.info("Inicio de la carga")
```

Salida:

```text
WARNING:root:Arrancando
```

El `INFO` desapareció. La primera llamada a `logging.warning` configuró todo con los valores por defecto, y un `basicConfig` posterior **no hace nada**. La regla: configura una vez, al comienzo del programa y antes de registrar algo. Para reemplazar una configuración existe `force=True`.

<!-- ejercicio M2.8-01 -->

## 3. Mensajes que sirven

### El problema

`Error en la carga` no ayuda a nadie.

### La idea

Un buen registro dice **qué** pasó, **cuánto** y **con qué**:

| Pobre | Útil |
| --- | --- |
| `Error` | `No se pudo abrir ventas.csv` |
| `Fila mala` | `Fila 3 rechazada: '15.000'` |
| `Terminado` | `Cargadas 1240, rechazadas 3` |

Registra el inicio y el fin con cantidades, cada fila que se aparta y cada falla. No registres en `INFO` cada fila de un millón: el archivo se vuelve enorme y nadie encuentra nada. Para eso está `DEBUG`.

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s %(message)s",
)

def cargar(filas):
    logging.info("Inicio: %s filas", len(filas))
    total = 0
    for numero, texto in enumerate(filas, start=1):
        logging.debug("Fila %s: %r", numero, texto)
        try:
            total += int(texto)
        except ValueError:
            logging.warning("Fila %s rechazada: %r", numero, texto)
    logging.info("Fin: total %s", total)
    return total

cargar(["1500", "15.000", "700"])
```

Salida:

```text
INFO Inicio: 3 filas
WARNING Fila 2 rechazada: '15.000'
INFO Fin: total 2200
```

`%r` es como `%s`, pero muestra el valor con `repr` (M2.6), así se ven las comillas y los caracteres invisibles.

### Un logger por módulo

Cuando el programa tiene varios archivos, quieres saber de cuál viene cada mensaje. Cada módulo pide su propio **logger** con `getLogger(__name__)`:

```python archivo=carga.py
import logging

log = logging.getLogger(__name__)

def cargar(filas):
    log.info("Cargando %s filas", len(filas))
```

```python
import logging
import carga

logging.basicConfig(
    level=logging.INFO,
    format="%(name)s %(levelname)s %(message)s",
)
log = logging.getLogger("principal")

log.info("Inicio")
carga.cargar([1, 2, 3])
```

Salida:

```text
principal INFO Inicio
carga INFO Cargando 3 filas
```

`__name__` vale el nombre del módulo (M2.4), por eso la segunda línea dice `carga`. El reparto es este: **los módulos piden un logger y escriben; solo el programa principal configura**.

<!-- ejercicio M2.8-06 -->

## 4. Registrar excepciones

### El problema

Atrapaste un error inesperado. Si registras solo una frase, se pierde dónde ocurrió.

### La idea

`logging.exception` se usa **dentro de un `except`**. Registra en nivel `ERROR` y agrega el traceback:

```python
import logging

logging.basicConfig(
    format="%(levelname)s %(message)s")

try:
    int("15.000")
except ValueError:
    logging.exception("No se pudo convertir el monto")
print("El programa sigue")
```

Salida:

```text
ERROR No se pudo convertir el monto
Traceback (most recent call last):
  File "tu_codigo.py", line 7, in <module>
    int("15.000")
    ~~~^^^^^^^^^^
ValueError: invalid literal for int() with base 10: '15.000'
El programa sigue
```

Es el mismo traceback que aprendiste a leer en M2.6, pero queda guardado y el programa continúa.

| Situación | Qué usar |
| --- | --- |
| Fila mala, algo previsto | `warning`, sin traceback |
| Falla que no esperabas | `exception`, con traceback |

En M2.6 viste que `except Exception` con `pass` esconde las fallas. En el programa principal de un proceso sí tiene sentido un último `except Exception`, **siempre que registre el traceback**: así una falla nocturna no pasa sin dejar rastro.

### El error típico: registrar lo mismo tres veces

Si una función registra el error y lo vuelve a lanzar con `raise`, y la que la llamó hace lo mismo, el archivo muestra tres fallas donde hubo una. Registra **donde decides qué hacer** con el problema.

<!-- ejercicio M2.8-07 -->

## 5. A dónde van los registros

### El problema

A las tres de la mañana no hay nadie mirando la pantalla.

### Escribir en un archivo

```python
import logging
from pathlib import Path

logging.basicConfig(
    filename="carga.log",
    encoding="utf-8",
    level=logging.INFO,
    format="%(levelname)s %(message)s",
)
logging.info("Inicio de la carga")
logging.warning("Falta la sucursal")

print("En el archivo:")
ruta = Path("carga.log")
texto = ruta.read_text(encoding="utf-8")
print(texto)
```

Salida:

```text
En el archivo:
INFO Inicio de la carga
WARNING Falta la sucursal
```

Con `filename`, `logging` ya no escribe en la pantalla. El archivo se abre para **agregar**, así que se conservan las ejecuciones anteriores.

### Dos destinos a la vez

Un **handler** es un destino. Puedes tener varios, cada uno con su propio umbral:

```python
import logging
from pathlib import Path

consola = logging.StreamHandler()
consola.setLevel(logging.INFO)
archivo = logging.FileHandler("detalle.log", encoding="utf-8")

logging.basicConfig(
    level=logging.DEBUG,
    format="%(levelname)s %(message)s",
    handlers=[consola, archivo],
)
logging.debug("Fila 1 leída")
logging.info("Fin de la carga")

print("--- archivo ---")
ruta = Path("detalle.log")
texto = ruta.read_text(encoding="utf-8")
print(texto)
```

Salida:

```text
INFO Fin de la carga
--- archivo ---
DEBUG Fila 1 leída
INFO Fin de la carga
```

```text
     logging.debug / info
             │
      umbral: DEBUG
       ┌─────┴──────┐
       ▼            ▼
    consola      archivo
   (INFO o más)   (todo)
```

Así la pantalla queda limpia y el detalle completo está guardado para cuando haga falta.

<!-- ejercicio M2.8-08 -->

## 6. Lo que nunca se registra

### El problema

Los registros se copian a otros sistemas, se guardan meses y los lee mucha gente que no debería ver datos de clientes.

### La regla

Nunca registres:

- Claves, tokens ni ningún dato que dé acceso.
- Números de tarjeta completos.
- Datos personales que no hagan falta: nombre, RUT, correo, dirección.

Registra el **identificador de la operación**, no a la persona. Si un dato sensible tiene que aparecer, ocúltalo en parte:

```python
def ocultar_correo(correo):
    usuario, dominio = correo.split("@")
    return usuario[0] + "***@" + dominio

correo = "ana.soto@ejemplo.cl"
print(ocultar_correo(correo))
```

Salida:

```text
a***@ejemplo.cl
```

### El error típico: registrar el diccionario completo

```python
import logging

logging.basicConfig(
    format="%(levelname)s %(message)s")
cliente = {"id": 81, "nombre": "Ana Soto", "clave": "gato123"}

logging.warning("Fallo con %s", cliente)
logging.warning("Fallo con el cliente id=%s", cliente["id"])
```

Salida:

```text
WARNING Fallo con {'id': 81, 'nombre': 'Ana Soto', 'clave': 'gato123'}
WARNING Fallo con el cliente id=81
```

La primera línea dejó una clave escrita en un archivo. Es cómodo volcar el registro entero, y es así como se filtran datos. Revisa también los mensajes de tus excepciones: terminan en el traceback.

<!-- ejercicio M2.8-03 -->

<!-- ejercicio M2.8-09 -->

## 7. Configuración fuera del código

### El problema

La carpeta y el límite están escritos dentro del programa. Para cambiarlos hay que editarlo, y un descuido deja la prueba apuntando a los datos reales.

### La idea

Lo que cambia de un lugar a otro se entrega desde fuera. Una **variable de entorno** es un par nombre y valor que el sistema le pasa a cada programa. En Python están en `os.environ`, que se usa como un diccionario:

```python
import os

os.environ["LIMITE_FILAS"] = "500"

print(os.environ["LIMITE_FILAS"])
print(os.environ.get("CARPETA", "entradas"))
limite = int(os.environ.get("LIMITE_FILAS", "1000"))
print(limite + 1)
```

Salida:

```text
500
entradas
501
```

La primera línea solo **simula** la variable para este ejemplo. En la vida real se define fuera del programa, al lanzarlo:

```text
# Linux y macOS
LIMITE_FILAS=500 python carga.py

# PowerShell (Windows)
$env:LIMITE_FILAS = "500"
python carga.py
```

### Obligatorias y opcionales

| Se lee con | Si falta | Para |
| --- | --- | --- |
| `os.environ["X"]` | `KeyError` | Lo obligatorio |
| `os.environ.get("X", "v")` | Usa `"v"` | Lo que tiene un valor razonable |

```python
import os

servidor = os.environ["BD_SERVIDOR"]
```

Salida:

```text
KeyError: 'BD_SERVIDOR'
```

Esto es bueno: fallar al comienzo es mucho mejor que fallar a la mitad, o peor, seguir con un valor inventado.

### El error típico: todo llega como texto

```python
print(bool("False"))
print(bool("0"))
print(bool(""))
```

Salida:

```text
True
True
False
```

`bool` responde `True` para cualquier texto que no esté vacío, también para `"False"`. Un "modo de prueba" mal leído queda siempre encendido. Hay que comparar el texto: `valor.strip().lower() == "true"`.

<!-- ejercicio M2.8-10 -->

<!-- ejercicio M2.8-11 -->

## 8. Reunir y validar al comenzar

### El problema

Si cada función lee `os.environ` por su cuenta, nadie sabe qué necesita el programa, y los errores aparecen tarde.

### La idea

Una sola función lee todo al comienzo, convierte los tipos, revisa que tenga sentido y entrega un diccionario. El resto del programa usa ese diccionario.

```python
def leer_config(entorno):
    if "CARPETA" not in entorno:
        raise ValueError("falta la variable CARPETA")
    limite = int(entorno.get("LIMITE", "1000"))
    if limite <= 0:
        raise ValueError(f"LIMITE debe ser positivo: {limite}")
    return {"carpeta": entorno["CARPETA"], "limite": limite}

print(leer_config({"CARPETA": "entradas"}))
print(leer_config({"CARPETA": "entradas", "LIMITE": "-5"}))
```

Salida:

```text
{'carpeta': 'entradas', 'limite': 1000}
ValueError: LIMITE debe ser positivo: -5
```

La función **recibe** el entorno en vez de leerlo directamente. En el programa real la llamas con `leer_config(os.environ)`; para probarla le pasas un diccionario cualquiera, sin tocar tu sistema.

<!-- ejercicio M2.8-02 -->

<!-- ejercicio M2.8-12 -->

## 9. Archivos de configuración

### El problema

Con veinte ajustes, definirlos uno por uno como variables es incómodo y propenso a errores.

### La idea

Se guardan en un archivo. Puede ser JSON (M2.7) o **TOML**, pensado para que lo escriba una persona. Desde Python 3.11 se lee con `tomllib`:

```toml archivo=config.toml
carpeta = "entradas"
limite = 500

[base]
servidor = "db.pruebas.local"
puerto = 5432
```

```python
import tomllib

with open("config.toml", "rb") as archivo:
    config = tomllib.load(archivo)

print(config["limite"] + 1)
print(config["base"]["servidor"])
```

Salida:

```text
501
db.pruebas.local
```

TOML conserva los tipos: `500` llega como número. Los nombres entre corchetes forman diccionarios dentro del principal. `tomllib` pide el archivo en modo binario (`"rb"`) y solo sirve para leer.

### Quién manda

Lo habitual es combinar tres fuentes. Cada una pisa a la anterior:

```text
 valores por defecto
         │  los pisa
         ▼
 archivo de configuración
         │  lo pisa
         ▼
 variables de entorno
```

El método `update` de un diccionario copia encima las claves de otro:

```python
import tomllib

# 1. Valores por defecto
config = {"carpeta": "datos", "limite": 1000, "nivel": "INFO"}
# 2. El archivo los pisa
with open("config.toml", "rb") as archivo:
    extra = tomllib.load(archivo)
    config.update(extra)
# 3. El entorno manda más
entorno = {"LIMITE": "50"}
if "LIMITE" in entorno:
    config["limite"] = int(entorno["LIMITE"])

print(config["carpeta"], config["limite"], config["nivel"])
```

Salida:

```text
entradas 50 INFO
```

<!-- ejercicio M2.8-13 -->

## 10. Secretos

### El problema

Un **secreto** es lo que da acceso: una clave, un token, una llave privada. Si queda en el código, lo tiene cualquiera que vea el código. Y Git, la herramienta que guarda el historial del código (etapa 4), lo conserva aunque lo borres después.

### Dónde sí

- En variables de entorno.
- En producción, en un **gestor de secretos**: un servicio que los guarda y registra quién los pide.
- En tu computador, en un archivo `.env` que Git no guarde. Los archivos que Git debe ignorar se anotan en otro, llamado `.gitignore`.

```text
# .env  (nunca se sube)
BD_SERVIDOR=localhost
BD_CLAVE=solo-para-pruebas

# .env.ejemplo  (sí se sube)
BD_SERVIDOR=
BD_CLAVE=

# .gitignore
.env
```

El archivo de ejemplo muestra a tu equipo qué variables definir, sin entregar valores. Python no lee un `.env` por su cuenta: hay librerías que lo hacen, como `python-dotenv`, y en M2.10 verás cómo se instalan.

Para cortar cada línea te servirá un detalle de `split`. Con un segundo dato, corta solo esa cantidad de veces, así un `=` dentro del valor no se pierde:

```python
linea = "TOKEN=abc=123"
print(linea.split("="))
print(linea.split("=", 1))
```

Salida:

```text
['TOKEN', 'abc', '123']
['TOKEN', 'abc=123']
```

### Ocultar antes de mostrar

Si registras la configuración al comenzar, que es muy útil, oculta los secretos:

```python
config = {"servidor": "db1", "clave": "solo-para-pruebas"}
visible = {k: ("***" if k == "clave" else v) for k, v in config.items()}
print(visible)
```

Salida:

```text
{'servidor': 'db1', 'clave': '***'}
```

### Si un secreto se filtró

1. **Cámbialo** de inmediato: el anterior deja de servir.
2. Avisa a quien corresponda.
3. Sácalo del código.

Borrar el archivo en un cambio posterior no basta, porque el historial guarda las versiones anteriores.

<!-- ejercicio M2.8-05 -->

<!-- ejercicio M2.8-14 -->

## 11. Caso guiado: la carga configurable

La carga de pagos, ahora lista para correr sola: la configuración viene de fuera, cada problema queda registrado y no hay que editar el código para cambiar de archivo.

```text archivo=entradas/pagos.csv
id,monto
P1,15000
P2,abc
P3,8990
```

```python
import csv
import logging
import os

def leer_config(entorno):
    return {
        "ruta": entorno.get("RUTA_PAGOS", "entradas/pagos.csv"),
        "nivel": entorno.get("NIVEL", "INFO"),
    }

def cargar(ruta):
    total = 0
    rechazadas = 0
    with open(ruta, encoding="utf-8", newline="") as archivo:
        for fila in csv.DictReader(archivo):
            try:
                total += int(fila["monto"])
            except ValueError:
                rechazadas += 1
                logging.warning("Pago %s rechazado", fila["id"])
    return total, rechazadas

def main():
    config = leer_config(os.environ)
    logging.basicConfig(
        level=config["nivel"],
        format="%(levelname)s %(message)s",
    )
    logging.info("Inicio: %s", config["ruta"])
    try:
        total, rechazadas = cargar(config["ruta"])
    except FileNotFoundError:
        logging.error("No existe el archivo %s", config["ruta"])
        return
    logging.info("Fin: total %s, rechazadas %s", total, rechazadas)

if __name__ == "__main__":
    main()
```

Salida:

```text
INFO Inicio: entradas/pagos.csv
WARNING Pago P2 rechazado
INFO Fin: total 23990, rechazadas 1
```

**Por qué está así:**

- `leer_config` reúne en un lugar todo lo que se puede ajustar.
- `level` acepta el nombre como texto (`"INFO"`, `"DEBUG"`), justo lo que entrega una variable de entorno.
- `basicConfig` está en `main`, se llama una vez y antes de registrar.
- Una fila mala es un `WARNING`; que falte el archivo es un `ERROR`.
- Se registra el `id` del pago, nada de la persona.

Prueba a agregar `os.environ["RUTA_PAGOS"] = "no.csv"` antes de llamar a `main()`.

<!-- ejercicio M2.8-15 -->

## Errores comunes

| Lo que ves o haces | Causa probable | Qué hacer |
| --- | --- | --- |
| Los `INFO` no aparecen | El umbral es `WARNING` | `basicConfig(level=...)` |
| `basicConfig` no tiene efecto | Ya se había registrado algo | Configura al comienzo |
| `--- Logging error ---` | Faltó un `%s` | Un hueco por cada valor |
| Un error sin detalle | Usaste `error` en el `except` | Usa `exception` |
| El modo de prueba nunca se apaga | `bool("False")` es `True` | Compara el texto |
| `KeyError` al arrancar | Falta una variable obligatoria | Defínela antes de lanzar |
| Claves en los registros | Volcaste el diccionario entero | Registra solo el `id` |
| Clave subida a Git | Estaba en el código | Cámbiala de inmediato |

## En una entrevista

<details>
<summary>¿Por qué <code>logging</code> y no <code>print</code>?</summary>

Porque cada mensaje tiene nivel, se puede filtrar sin editar el código, lleva hora y origen, y se puede enviar a un archivo u otros destinos.

</details>

<details>
<summary>¿Qué nivel usas para una fila que rechazaste?</summary>

`WARNING`: es algo anormal que conviene revisar, pero el proceso continúa. `ERROR` queda para una operación que no se pudo hacer.

</details>

<details>
<summary>¿Dónde guardas la clave de una base de datos?</summary>

Fuera del código: en un gestor de secretos o en variables de entorno, y en local en un `.env` ignorado por Git. Nunca en los registros.

</details>

<details>
<summary>Subiste una clave al repositorio. ¿Qué haces?</summary>

La cambio de inmediato, aviso y después la saco del código. Borrarla en un commit nuevo no sirve porque queda en el historial.

</details>

<details>
<summary>¿Cómo haces que un proceso corra igual en pruebas y en producción?</summary>

El código es el mismo y lo que cambia (rutas, servidores, límites) llega por configuración, validada al arrancar.

</details>

## Resumen

| Idea | Se escribe |
| --- | --- |
| Registrar | `logging.warning("Fila %s", n)` |
| Configurar | `logging.basicConfig(level=..., format=...)` |
| Logger del módulo | `log = logging.getLogger(__name__)` |
| Con traceback | `logging.exception("...")` |
| A un archivo | `filename="carga.log"` |
| Varios destinos | `handlers=[...]` |
| Variable obligatoria | `os.environ["X"]` |
| Variable opcional | `os.environ.get("X", "v")` |
| Leer TOML | `tomllib.load(archivo_binario)` |
| Pisar valores | `config.update(otros)` |

## Para profundizar

- Guía oficial de `logging`: https://docs.python.org/es/3/howto/logging.html
- El módulo `os`: https://docs.python.org/es/3/library/os.html
- El módulo `tomllib`: https://docs.python.org/es/3/library/tomllib.html
- La documentación en español está traducida solo en parte: algunas páginas mezclan español e inglés.
- Lo que este módulo **no** cubre: configurar `logging` desde un archivo, rotar archivos de registro, registros en formato JSON, herramientas de monitoreo (etapas 8 y 10), gestores de secretos concretos (etapa 8), instalar `python-dotenv` (M2.10) y recibir argumentos por la línea de comandos (M2.15).
