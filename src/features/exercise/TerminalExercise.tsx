import { useState } from 'react'
import { runChecks, type CheckResult } from '../../engines/terminal/check'
import { Shell } from '../../engines/terminal/shell'
import type { Exercise } from '../../lib/types'
import { Terminal } from '../../ui/Terminal'

type Props = {
  exercise: Extract<Exercise, { type: 'terminal' }>
  onResult: (correct: boolean) => void
}

export function TerminalExercise({ exercise, onResult }: Props) {
  const [session, setSession] = useState(() => ({ id: 0, shell: new Shell(exercise.setup) }))
  const [checks, setChecks] = useState<CheckResult[]>()

  return (
    <div>
      <Terminal key={session.id} shell={session.shell} onRun={() => setChecks(undefined)} />
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            const results = runChecks(session.shell, exercise.checks)
            setChecks(results)
            onResult(results.every((r) => r.passed))
          }}
        >
          Comprobar
        </button>
        <button
          onClick={() => {
            setSession((s) => ({ id: s.id + 1, shell: new Shell(exercise.setup) }))
            setChecks(undefined)
          }}
        >
          Reiniciar terminal
        </button>
      </div>
      {checks && (
        <ul className="tests" role="status">
          {checks.map((c, i) => (
            <li key={i} className={c.passed ? 'good' : 'bad'}>
              <span aria-label={c.passed ? 'Cumplido' : 'Pendiente'}>{c.passed ? '✓' : '✗'}</span>{' '}
              {c.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
