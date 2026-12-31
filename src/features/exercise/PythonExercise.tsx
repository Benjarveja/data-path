import { useState } from 'react'
import { readPref, writePref } from '../../lib/prefs'
import type { Exercise } from '../../lib/types'
import { CodeEditor } from '../../ui/CodeEditor'
import { PythonOutput } from '../PythonOutput'
import { usePython } from '../usePython'

type Props = {
  exercise: Extract<Exercise, { type: 'python' }>
  onResult: (correct: boolean) => void
}

export function PythonExercise({ exercise, onResult }: Props) {
  const draft = `draft:${exercise.id}`
  const [code, setCode] = useState(() => readPref(draft, exercise.starter))
  const [version, setVersion] = useState(0)
  const python = usePython()
  const { result, status } = python

  const run = async (check: boolean) => {
    const res = await python.run({
      code,
      tests: check ? exercise.tests : '',
      files: exercise.files,
    })
    if (res && check) onResult(res.ok)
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
            python.clear()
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
