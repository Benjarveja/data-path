import { useState } from 'react'
import {
  DOCS,
  handle,
  parseHeaders,
  samePath,
  STATUS_TEXT,
  type HttpResponse,
} from '../../engines/http/api'
import type { Exercise } from '../../lib/types'
import { Markdown } from '../../ui/Markdown'

type Props = {
  exercise: Extract<Exercise, { type: 'http' }>
  onResult: (correct: boolean) => void
}

export function HttpExercise({ exercise, onResult }: Props) {
  const [method, setMethod] = useState('GET')
  const [path, setPath] = useState('/')
  const [headers, setHeaders] = useState('')
  const [body, setBody] = useState('')
  const [sent, setSent] = useState<{ method: string; path: string; response: HttpResponse }>()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const response = handle({ method, path, headers: parseHeaders(headers), body })
        setSent({ method, path, response })
      }}
    >
      <details open>
        <summary>Documentación de la API</summary>
        <Markdown text={DOCS} />
      </details>
      <div className="request-line">
        <label className="field">
          Método
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            {['GET', 'POST', 'PUT', 'DELETE'].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="field grow">
          Ruta
          <input
            className="mono"
            value={path}
            onChange={(e) => setPath(e.target.value)}
            spellCheck={false}
            autoCapitalize="off"
          />
        </label>
      </div>
      <label className="field">
        Encabezados (uno por línea, Nombre: valor)
        <textarea
          className="mono"
          rows={3}
          value={headers}
          onChange={(e) => setHeaders(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
        />
      </label>
      <label className="field">
        Cuerpo (JSON)
        <textarea
          className="mono"
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
        />
      </label>
      <div className="actions">
        <button>Enviar petición</button>
        <button
          type="button"
          className="primary"
          disabled={!sent}
          onClick={() =>
            onResult(
              sent!.method === exercise.goal.method &&
                samePath(sent!.path, exercise.goal.path) &&
                sent!.response.status === exercise.goal.status,
            )
          }
        >
          Comprobar
        </button>
      </div>
      {sent && (
        <div role="status">
          <p>
            <strong>
              {sent.response.status} {STATUS_TEXT[sent.response.status]}
            </strong>
          </p>
          {sent.response.body !== null && (
            <pre className="output">{JSON.stringify(sent.response.body, null, 2)}</pre>
          )}
        </div>
      )}
    </form>
  )
}
