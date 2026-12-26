/**
 * API de un banco ficticio que vive dentro del navegador. Permite aprender
 * métodos, códigos de estado y encabezados sin servidor y sin conexión.
 */
export interface HttpRequest {
  method: string
  /** Ruta con parámetros: /clientes?ciudad=Rancagua */
  path: string
  headers: Record<string, string>
  body: string
}
export interface HttpResponse {
  status: number
  body: unknown
}

export const TOKEN = 'banco-123'

export const STATUS_TEXT: Record<number, string> = {
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  400: 'Bad Request',
  401: 'Unauthorized',
  404: 'Not Found',
  405: 'Method Not Allowed',
  415: 'Unsupported Media Type',
}

export const DOCS = `| Método y ruta | Qué hace | Requisitos |
| --- | --- | --- |
| \`GET /clientes\` | Lista clientes. Filtro opcional \`?ciudad=\` | |
| \`GET /clientes/{id}\` | Un cliente | |
| \`POST /clientes\` | Crea un cliente con \`nombre\` y \`ciudad\` | token y cuerpo JSON |
| \`GET /clientes/{id}/movimientos\` | Movimientos, de a 2 por página (\`?pagina=\`) | |
| \`DELETE /clientes/{id}\` | Borra un cliente | token |

El token se envía en el encabezado \`Authorization: Bearer ${TOKEN}\`.
El cuerpo JSON se anuncia con \`Content-Type: application/json\`.`

const CLIENTS = [
  { id: 1, nombre: 'Ana Soto', ciudad: 'Rancagua' },
  { id: 2, nombre: 'Luis Pérez', ciudad: 'Santiago' },
  { id: 3, nombre: 'Marta Díaz', ciudad: 'Rancagua' },
]
const MOVEMENTS = [
  { fecha: '2026-03-02', monto: -12990 },
  { fecha: '2026-03-05', monto: 450000 },
  { fecha: '2026-03-09', monto: -30000 },
  { fecha: '2026-03-15', monto: -8500 },
  { fecha: '2026-03-28', monto: -64990 },
]

const reply = (status: number, body: unknown = null): HttpResponse => ({ status, body })
const error = (status: number, mensaje: string) => reply(status, { error: mensaje })

/** Sin estado: cada petición se responde igual, así los ejercicios son repetibles. */
export function handle(request: HttpRequest): HttpResponse {
  const method = request.method.toUpperCase()
  const url = new URL(request.path.trim().replace(/^\/?/, '/'), 'http://banco.test')
  const headers = new Map(
    Object.entries(request.headers).map(([k, v]) => [k.toLowerCase(), v.trim()]),
  )
  const authorized = headers.get('authorization') === `Bearer ${TOKEN}`
  const [resource, id, sub, ...rest] = url.pathname.split('/').filter(Boolean)
  if (resource !== 'clientes' || rest.length || (sub && sub !== 'movimientos'))
    return error(404, 'Esa ruta no existe')

  if (!id) {
    if (method === 'GET') {
      const city = url.searchParams.get('ciudad')?.toLowerCase()
      return reply(200, city ? CLIENTS.filter((c) => c.ciudad.toLowerCase() === city) : CLIENTS)
    }
    if (method !== 'POST') return error(405, 'Método no permitido en esta ruta')
    if (!authorized) return error(401, 'Falta el token o no es válido')
    if (!headers.get('content-type')?.startsWith('application/json'))
      return error(415, 'Indica Content-Type: application/json')
    let data: { nombre?: unknown; ciudad?: unknown }
    try {
      data = JSON.parse(request.body)
    } catch {
      return error(400, 'El cuerpo no es un JSON válido')
    }
    if (typeof data?.nombre !== 'string' || typeof data.ciudad !== 'string')
      return error(400, 'Faltan los campos "nombre" y "ciudad" como texto')
    return reply(201, { id: CLIENTS.length + 1, nombre: data.nombre, ciudad: data.ciudad })
  }

  const client = CLIENTS.find((c) => String(c.id) === id)
  if (sub) {
    if (method !== 'GET') return error(405, 'Método no permitido en esta ruta')
    if (!client) return error(404, 'Ese cliente no existe')
    const page = Number(url.searchParams.get('pagina') ?? 1)
    if (!Number.isInteger(page) || page < 1) return error(400, 'Página no válida')
    const pages = Math.ceil(MOVEMENTS.length / 2)
    return reply(200, {
      pagina: page,
      total_paginas: pages,
      datos: MOVEMENTS.slice((page - 1) * 2, page * 2),
    })
  }
  if (method === 'GET') return client ? reply(200, client) : error(404, 'Ese cliente no existe')
  if (method !== 'DELETE') return error(405, 'Método no permitido en esta ruta')
  if (!authorized) return error(401, 'Falta el token o no es válido')
  return client ? reply(204) : error(404, 'Ese cliente no existe')
}

/** "Nombre: valor" por línea, como se ven los encabezados reales. */
export function parseHeaders(text: string): Record<string, string> {
  const headers: Record<string, string> = {}
  for (const line of text.split('\n')) {
    const colon = line.indexOf(':')
    if (colon > 0) headers[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
  }
  return headers
}

/** Compara rutas sin importar el orden de los parámetros ni las mayúsculas del filtro. */
export function samePath(a: string, b: string): boolean {
  const normal = (path: string) => {
    const url = new URL(path.trim().replace(/^\/?/, '/'), 'http://banco.test')
    url.searchParams.sort()
    return (url.pathname.replace(/\/$/, '') + url.search).toLowerCase()
  }
  return normal(a) === normal(b)
}

/** Lee una petición escrita como texto HTTP: línea inicial, encabezados, línea vacía y cuerpo. */
export function parseRawRequest(raw: string): HttpRequest {
  const [head, ...body] = raw.trim().split(/\n\s*\n/)
  const [first, ...headerLines] = head.split('\n')
  const space = first.indexOf(' ')
  return {
    method: first.slice(0, space),
    path: first.slice(space + 1).trim(),
    headers: parseHeaders(headerLines.join('\n')),
    body: body.join('\n\n'),
  }
}
