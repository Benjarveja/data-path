import { useState } from 'react'
import { runPython } from '../engines/python/client'
import type { PyResult } from '../engines/python/types'
import { Shell } from '../engines/terminal/shell'
import { readPref, writePref } from '../lib/prefs'
import { href } from '../lib/router'
import { CodeEditor } from '../ui/CodeEditor'
import { Terminal } from '../ui/Terminal'
import { PythonOutput } from './PythonOutput'

const SAMPLE = {
  files: {
    'datos/transferencias.csv':
      'id,origen,destino,monto,canal\n1,CTA-001,CTA-002,15000,web\n2,CTA-003,CTA-001,2500000,app\n3,CTA-002,CTA-003,8990,app\n4,CTA-001,CTA-003,120000,sucursal\n',
    'logs/app.log':
      'INFO inicio\nERROR timeout en servicio de saldos\nINFO reintento\nERROR timeout en servicio de saldos\n',
  },
}

export function LabPage({ tool = 'python' }: { tool?: string }) {
  return (
    <>
      <h1>Laboratorio</h1>
      <p>Practica sin consigna ni corrección. Nada de lo que hagas aquí toca tu computador.</p>
      <nav className="tabs" aria-label="Herramientas">
        <a
          href={href('laboratorio', 'python')}
          aria-current={tool === 'python' ? 'page' : undefined}
        >
          Python
        </a>
        <a
          href={href('laboratorio', 'terminal')}
          aria-current={tool === 'terminal' ? 'page' : undefined}
        >
          Terminal
        </a>
      </nav>
      {tool === 'terminal' ? <TerminalLab /> : <PythonLab />}
    </>
  )
}

function TerminalLab() {
  const [shell, setShell] = useState(() => ({ id: 0, value: new Shell(SAMPLE) }))
  return (
    <>
      <p className="muted">
        Escribe help para ver los comandos. Hay archivos de ejemplo en datos/ y logs/.
      </p>
      <Terminal key={shell.id} shell={shell.value} />
      <div className="actions">
        <button onClick={() => setShell((s) => ({ id: s.id + 1, value: new Shell(SAMPLE) }))}>
          Reiniciar terminal
        </button>
      </div>
    </>
  )
}

function PythonLab() {
  const [code, setCode] = useState(() => readPref('lab', 'print("Hola, banco")\n'))
  const [stdin, setStdin] = useState('')
  const [files, setFiles] = useState<Record<string, string>>({})
  const [result, setResult] = useState<PyResult>()
  const [status, setStatus] = useState('')

  const run = async () => {
    if (status) return
    setStatus('Cargando Python (la primera vez tarda más)…')
    try {
      setResult(await runPython({ code, stdin, files }, () => setStatus('Ejecutando…')))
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
    <>
      <CodeEditor
        initial={code}
        label="Editor de Python"
        onChange={(c) => {
          setCode(c)
          writePref('lab', c)
        }}
        onRun={() => void run()}
      />
      <div className="actions">
        <button className="primary" disabled={!!status} onClick={() => void run()}>
          Ejecutar
        </button>
      </div>
      <label className="field">
        Entrada para input(), una línea por dato
        <textarea rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} />
      </label>
      <label className="field">
        Usar tus propios archivos de texto (se leen solo en tu navegador)
        <input
          type="file"
          multiple
          accept=".csv,.json,.txt,.log,.tsv"
          onChange={async (e) => {
            const picked = await Promise.all(
              [...(e.target.files ?? [])].map(async (f) => [f.name, await f.text()] as const),
            )
            setFiles(Object.fromEntries(picked))
          }}
        />
      </label>
      {Object.keys(files).length > 0 && (
        <p className="muted">Disponibles: {Object.keys(files).join(', ')}</p>
      )}
      <PythonOutput result={result} status={status} />
    </>
  )
}
