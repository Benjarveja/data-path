import { useState } from 'react'
import { runPython } from '../engines/python/client'
import type { PyResult, RunRequest } from '../engines/python/types'

/**
 * Estado de una ejecución de Python: lo comparten los ejercicios y los ejemplos
 * de las lecciones, para que ambos avisen y fallen de la misma forma.
 */
export function usePython() {
  const [result, setResult] = useState<PyResult>()
  const [status, setStatus] = useState('')

  /** Devuelve el resultado, o nada si Python se detuvo o ya había algo corriendo. */
  const run = async (request: RunRequest): Promise<PyResult | undefined> => {
    if (status) return
    setStatus('Cargando Python (la primera vez tarda más)…')
    try {
      const res = await runPython(request, () => setStatus('Ejecutando…'))
      setResult(res)
      return res
    } catch (e) {
      setResult({
        ok: false,
        stdout: '',
        tests: [],
        error: { type: 'Ejecución detenida', message: (e as Error).message, line: null },
      })
    } finally {
      setStatus('')
    }
  }

  return { result, status, run, clear: () => setResult(undefined) }
}
