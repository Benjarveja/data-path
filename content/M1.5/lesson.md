## Qué vas a lograr

- Leer y armar una petición **HTTP**.
- Interpretar los **códigos de estado**.
- Entender **JSON**, **REST**, autenticación y **paginación**.

Muchísimos datos llegan a un banco a través de APIs: proveedores, otras instituciones, sistemas internos.

## Qué es una API

Una **API** es la forma en que un programa pide cosas a otro siguiendo reglas acordadas. En la web casi siempre usa HTTP.

## La petición

```http
POST /clientes HTTP/1.1
Host: api.banco.cl
Authorization: Bearer abc123
Content-Type: application/json

{"nombre": "Ana", "ciudad": "Rancagua"}
```

- **Método** y **ruta**.
- **Cabeceras** (encabezados): datos sobre la petición.
- **Cuerpo**: lo que se envía (no siempre hay).

## Métodos

| Método | Para | ¿Repetirlo cambia algo más? |
| --- | --- | --- |
| `GET` | leer | No |
| `POST` | crear | Sí: puede crear duplicados |
| `PUT` | reemplazar | No |
| `PATCH` | modificar en parte | Depende |
| `DELETE` | borrar | No |

Que repetir no cambie el resultado se llama **idempotencia**. Es esencial para reintentar sin riesgo, y la volverás a ver en los pipelines.

## Códigos de estado

| Rango | Significa | Ejemplos |
| --- | --- | --- |
| 2xx | salió bien | 200 OK, 201 Creado, 204 Sin contenido |
| 3xx | redirección | 301 |
| 4xx | **tu** petición tiene un problema | 400 mal formada, 401 sin identificarte, 403 sin permiso, 404 no existe, 429 demasiadas peticiones |
| 5xx | falló el **servidor** | 500, 503 |

Reintentar sirve ante 429 y 5xx (esperando cada vez más). Ante un 400 o un 401, repetir lo mismo no arregla nada.

## JSON

El formato de texto más usado para intercambiar datos:

```json
{"id": 1, "activo": true, "saldo": 1500.5, "tarjetas": ["débito"], "correo": null}
```

Claves y textos van con comillas dobles; no se permiten comentarios ni comas al final.

## Autenticación

- **Clave de API** o **token** en una cabecera (`Authorization: Bearer ...`).
- **OAuth 2.0**: se obtiene un token temporal sin entregar tu contraseña a la aplicación.

Los tokens son secretos: nunca en el código ni en la URL.

## Paginación y límites

Una API no entrega un millón de registros de una vez: entrega **páginas** y tú pides la siguiente. Además limita cuántas peticiones puedes hacer por minuto.

## Webhooks

Al revés de preguntar a cada rato, el otro sistema **te llama** cuando ocurre algo.

## Errores comunes

- Leer solo la primera página y creer que son todos los datos.
- Reintentar un `POST` sin control y duplicar operaciones.
- Olvidar `Content-Type: application/json`.
- Tratar un 200 como garantía de que el contenido es correcto.

## Para profundizar

- Referencia de HTTP en MDN: https://developer.mozilla.org/es/docs/Web/HTTP
