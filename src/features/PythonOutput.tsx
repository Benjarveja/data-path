import { explainPythonError } from '../engines/python/explain'
import type { PyResult } from '../engines/python/types'

export function PythonOutput({ result, status }: { result?: PyResult; status: string }) {
  if (status)
    return (
      <p className="status" role="status">
        {status}
      </p>
    )
  if (!result) return null
  return (
    <div className="output" role="status">
      {result.stdout && <pre>{result.stdout}</pre>}
      {result.error && (
        <div className="notice bad">
          <p>
            <strong>{result.error.type}</strong>
            {result.error.line ? ` en la línea ${result.error.line}` : ''}: {result.error.message}
          </p>
          {explainPythonError(result.error.type) && <p>{explainPythonError(result.error.type)}</p>}
        </div>
      )}
      {result.tests.length > 0 && (
        <ul className="tests">
          {result.tests.map((t, i) => (
            <li key={i} className={t.passed ? 'good' : 'bad'}>
              <span aria-label={t.passed ? 'Pasa' : 'Falla'}>{t.passed ? '✓' : '✗'}</span>{' '}
              <code>{t.source}</code>
              {t.message && <p>{t.message}</p>}
            </li>
          ))}
        </ul>
      )}
      {!result.stdout && !result.error && !result.tests.length && (
        <p className="muted">El código corrió sin mostrar nada. Usa print() para ver resultados.</p>
      )}
    </div>
  )
}
