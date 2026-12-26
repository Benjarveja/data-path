import { useState } from 'react'
import { runPython } from '../../engines/python/client'
import type { PyResult } from '../../engines/python/types'
import { readPref, writePref } from '../../lib/prefs'
import type { Exercise } from '../../lib/types'
import { CodeEditor } from '../../ui/CodeEditor'
import { PythonOutput } from '../PythonOutput'

type Props = {
  exercise: Extract<Exercise, { type: 'python' }>
  onResult: (correct: boolean) => void
}

export function PythonExercise({ exercise, onResult }: Props) {
  const draft = `draft:${exercise.id}`
  const [code, setCode] = useState(() => readPref(draft, exercise.starter))
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState<PyResult>()
  const [status, setStatus] = useState('')

  const run = async (check: boolean) => {
    if (status) return
    setStatus('Cargando Python (la primera vez tarda más)…')
    try {
      const res = await runPython(
        { code, tests: check ? exercise.tests : '', files: exercise.files },
        () => setStatus('Ejecutando…'),
      )
      setResult(res)
      if (check) onResult(res.ok)
    } catch (e) {
      setResult({
        ok: false,
        stdout: '',
        tests: [],
        error: { type: 'Ejecución detenida', message: (e as Error).message, line: null },
      })
    }
    setStatus('')
  }

  return (
    <div>
      {exercise.files && (
        <details>
          <summary>Archivos disponibles: {Object.keys(exercise.files).join(', ')}</summary>
          {Object.entries(exercise.files).map(([name, content]) => (
            <figure key={name}>
              <figcaption>
                <code>{name}</code>
              </figcaption>
              <pre>{content}</pre>
            </figure>
          ))}
        </details>
      )}
      <CodeEditor
        key={version}
        initial={code}
        label="Editor de Python"
        onChange={(c) => {
          setCode(c)
          writePref(draft, c)
        }}
        onRun={() => void run(false)}
      />
      <div className="actions">
        <button className="primary" disabled={!!status} onClick={() => void run(true)}>
          Comprobar
        </button>
        <button disabled={!!status} onClick={() => void run(false)} title="Ctrl + Enter">
          Ejecutar
        </button>
        <button
          onClick={() => {
            if (!confirm('¿Volver al código inicial? Se pierde lo que escribiste.')) return
            writePref(draft, null)
            setCode(exercise.starter)
            setResult(undefined)
            setVersion((v) => v + 1)
          }}
        >
          Restablecer
        </button>
      </div>
      <PythonOutput result={result} status={status} />
    </div>
  )
}
