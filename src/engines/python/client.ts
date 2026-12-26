import type { PyResult, RunRequest, WorkerReply } from './types'

const LOAD_LIMIT = 120_000
const RUN_LIMIT = 10_000

let worker: Worker | undefined
let busy = false

/**
 * El único modo seguro de detener un ciclo infinito es destruir el Worker.
 * La siguiente ejecución crea uno nuevo.
 */
function stop() {
  worker?.terminate()
  worker = undefined
}

export function runPython(request: RunRequest, onRunning?: () => void): Promise<PyResult> {
  if (busy) return Promise.reject(new Error('Python todavía está ejecutando el código anterior'))
  busy = true
  return new Promise<PyResult>((resolve, reject) => {
    worker ??= new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    let timer = 0
    const finish = () => {
      clearTimeout(timer)
      busy = false
    }
    const abort = (message: string) => {
      finish()
      stop()
      reject(new Error(message))
    }
    timer = window.setTimeout(
      () => abort('Python tardó demasiado en cargar. Revisa tu conexión e inténtalo de nuevo.'),
      LOAD_LIMIT,
    )
    worker.onerror = () => abort('No se pudo iniciar Python en este navegador.')
    worker.onmessage = (event: MessageEvent<WorkerReply>) => {
      const data = event.data
      if (data.kind === 'ready') {
        clearTimeout(timer)
        onRunning?.()
        timer = window.setTimeout(
          () =>
            abort(
              `El código superó los ${RUN_LIMIT / 1000} segundos. ¿Hay un ciclo que no termina?`,
            ),
          RUN_LIMIT,
        )
      } else if (data.kind === 'result') {
        finish()
        resolve(data.result)
      } else abort(`No se pudo ejecutar Python: ${data.message}`)
    }
    const indexURL = new URL('pyodide/', new URL(import.meta.env.BASE_URL, location.href)).href
    worker.postMessage({ ...request, indexURL })
  })
}
