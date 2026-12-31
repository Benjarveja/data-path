/** El mismo harness.py y el mismo Pyodide que usa el navegador, para las pruebas. */
import { readFileSync } from 'node:fs'
import { loadPyodide } from 'pyodide'
import type { PyResult } from '../../src/engines/python/types'

export async function startPython() {
  const py = await loadPyodide()
  py.runPython(readFileSync('src/engines/python/harness.py', 'utf8'))
  return {
    py,
    run(code: string, tests = '', files: Record<string, string> = {}): PyResult {
      const fn = py.globals.get('dp_run')
      const result = JSON.parse(fn(code, tests, '', JSON.stringify(files))) as PyResult
      fn.destroy()
      return result
    },
  }
}
