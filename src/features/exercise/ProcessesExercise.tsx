import { useState } from 'react'
import { checkProcesses, processLoad } from '../../lib/checkers'
import type { Exercise } from '../../lib/types'

type Props = {
  exercise: Extract<Exercise, { type: 'processes' }>
  onResult: (correct: boolean) => void
}

/** Administrador de procesos simulado: terminar el equivocado tiene consecuencias. */
export function ProcessesExercise({ exercise, onResult }: Props) {
  const [killed, setKilled] = useState<ReadonlySet<number>>(new Set())
  const load = processLoad(exercise.processes, exercise.ramMb, killed)

  const meter = (label: string, value: number, goal: number) => (
    <label className="meter">
      {label}: {value}% (meta: {goal}% o menos)
      <meter min={0} max={100} high={goal + 0.5} optimum={0} value={value} />
    </label>
  )

  return (
    <div>
      {meter('Memoria usada', load.ramPct, exercise.goal.ramPct)}
      {meter('Procesador', load.cpuPct, exercise.goal.cpuPct)}
      {load.broken.map((p) => (
        <p key={p.pid} className="notice bad" role="alert">
          Terminaste <code>{p.name}</code>: {p.keep}
        </p>
      ))}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>PID</th>
              <th>Proceso</th>
              <th>CPU</th>
              <th>Memoria</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {exercise.processes
              .filter((p) => !killed.has(p.pid))
              .map((p) => (
                <tr key={p.pid}>
                  <td>{p.pid}</td>
                  <td>{p.name}</td>
                  <td>{p.cpu}%</td>
                  <td>{p.ramMb} MB</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => setKilled(new Set([...killed, p.pid]))}
                      aria-label={`Terminar ${p.name}`}
                    >
                      Terminar
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div className="actions">
        <button className="primary" onClick={() => onResult(checkProcesses(exercise, killed))}>
          Comprobar
        </button>
        <button onClick={() => setKilled(new Set())}>Reiniciar equipo</button>
      </div>
    </div>
  )
}
