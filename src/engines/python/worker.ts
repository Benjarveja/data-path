import { loadPyodide, type PyodideInterface } from 'pyodide'
import harness from './harness.py?raw'
import type { RunRequest, WorkerReply } from './types'

const reply = (message: WorkerReply) => self.postMessage(message)
let python: Promise<PyodideInterface> | undefined

self.onmessage = async (event: MessageEvent<RunRequest & { indexURL: string }>) => {
  const { indexURL, code, tests = '', stdin = '', files = {} } = event.data
  try {
    python ??= loadPyodide({ indexURL }).then((py) => {
      py.runPython(harness)
      return py
    })
    const py = await python
    reply({ kind: 'ready' })
    const run = py.globals.get('dp_run')
    const json: string = run(code, tests, stdin, JSON.stringify(files))
    run.destroy()
    reply({ kind: 'result', result: JSON.parse(json) })
  } catch (error) {
    python = undefined
    reply({ kind: 'fatal', message: String(error) })
  }
}
