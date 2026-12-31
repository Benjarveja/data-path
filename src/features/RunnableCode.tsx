import { useState } from 'react'
import { CodeEditor } from '../ui/CodeEditor'
import { PythonOutput } from './PythonOutput'
import { usePython } from './usePython'

/**
 * Un ejemplo de la lección que se puede ejecutar. Parte como texto; el editor
 * solo se crea si se pide, porque una parte puede tener más de diez ejemplos.
 */
export function RunnableCode({ code, files }: { code: string; files?: Record<string, string> }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(code)
  const { result, status, run, clear } = usePython()

  if (!editing)
    return (
      <div className="example">
        <pre>
          <code>{code}</code>
        </pre>
        <button
          onClick={() => {
            setEditing(true)
            void run({ code, files })
          }}
        >
          Ejecutar y modificar
        </button>
      </div>
    )

  return (
    <div className="example">
      <CodeEditor
        initial={draft}
        label="Ejemplo editable"
        onChange={setDraft}
        onRun={() => void run({ code: draft, files })}
      />
      <div className="actions">
        <button
          className="primary"
          disabled={!!status}
          onClick={() => void run({ code: draft, files })}
        >
          Ejecutar
        </button>
        <button
          onClick={() => {
            setEditing(false)
            setDraft(code)
            clear()
          }}
        >
          Volver al ejemplo original
        </button>
      </div>
      <PythonOutput result={result} status={status} />
    </div>
  )
}
