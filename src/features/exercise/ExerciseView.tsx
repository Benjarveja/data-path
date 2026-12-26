import { useState } from 'react'
import { checkAnswer, optionText, type Answer } from '../../lib/checkers'
import { store, useStore } from '../../lib/store'
import type { Exercise } from '../../lib/types'
import { Inline, Markdown } from '../../ui/Markdown'
import { Drill } from './Drill'
import { ExplorerExercise } from './ExplorerExercise'
import { HttpExercise } from './HttpExercise'
import { SimpleInput } from './Inputs'
import { ProcessesExercise } from './ProcessesExercise'
import { PythonExercise } from './PythonExercise'
import { RegexExercise } from './RegexExercise'
import { TerminalExercise } from './TerminalExercise'

function solutionOf(e: Exercise): string {
  switch (e.type) {
    case 'choice':
      return optionText(e.options[e.answer])
    case 'multi':
      return e.answers.map((i) => `- ${optionText(e.options[i])}`).join('\n')
    case 'numeric':
      return `${e.answer}${e.unit ? ' ' + e.unit : ''}`
    case 'text':
      return '`' + e.accept[0] + '`'
    case 'order':
      return e.items.map((t, i) => `${i + 1}. ${t}`).join('\n')
    case 'match':
      return e.items.map((t) => `- ${t.text}: **${t.category}**`).join('\n')
    case 'regex':
      return '`' + e.solution + '`'
    case 'http':
      return '```http\n' + e.solution.trimEnd() + '\n```'
    case 'processes':
      return e.processes
        .filter((p) => e.solution.includes(p.pid))
        .map((p) => `- Terminar ${p.name} (PID ${p.pid})`)
        .join('\n')
    case 'explorer':
    case 'terminal':
      return '```bash\n' + e.solution.join('\n') + '\n```'
    case 'python':
      return '```python\n' + e.solution.trimEnd() + '\n```'
    case 'drill':
      return 'Las preguntas cambian cada vez. Revisa la lección para ver el método.'
  }
}

/** Se monta con key={exercise.id}: cada ejercicio parte con estado limpio. */
export function ExerciseView({ exercise }: { exercise: Exercise }) {
  const { states } = useStore()
  const [verdict, setVerdict] = useState<{ correct: boolean; feedback?: string }>()
  const [hints, setHints] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [reported, setReported] = useState(false)

  const result = (correct: boolean, feedback?: string) => {
    store.record(exercise.id, correct)
    setVerdict({ correct, feedback })
  }

  const onCheck = (answer: Answer) => {
    let feedback: string | undefined
    if (answer.type === 'choice' && exercise.type === 'choice') {
      const option = exercise.options[answer.value]
      if (typeof option !== 'string') feedback = option.feedback
    }
    result(checkAnswer(exercise, answer), feedback)
  }

  // Las actividades grandes se muestran en dos columnas en pantallas anchas.
  const wide = ['terminal', 'python', 'explorer', 'http', 'processes'].includes(exercise.type)

  const work = () => {
    switch (exercise.type) {
      case 'terminal':
        return <TerminalExercise exercise={exercise} onResult={result} />
      case 'python':
        return <PythonExercise exercise={exercise} onResult={result} />
      case 'explorer':
        return <ExplorerExercise exercise={exercise} onResult={result} />
      case 'http':
        return <HttpExercise exercise={exercise} onResult={result} />
      case 'processes':
        return <ProcessesExercise exercise={exercise} onResult={result} />
      case 'regex':
        return <RegexExercise exercise={exercise} onResult={result} />
      case 'drill':
        return (
          <Drill
            exercise={exercise}
            onResult={(correct, finished) => {
              // Un acierto parcial no aprueba el ejercicio; se registra al completar la serie.
              if (finished) result(true)
              else if (!correct) store.record(exercise.id, false)
            }}
          />
        )
      default:
        return <SimpleInput exercise={exercise} onCheck={onCheck} />
    }
  }

  return (
    <article className={wide ? 'exercise split' : 'exercise'}>
      <div className="exercise-text">
        {states.get(exercise.id)?.solved && <p className="done">✓ Ya lo resolviste</p>}
        <Markdown text={exercise.prompt} />

        {exercise.hints?.slice(0, hints).map((h, i) => (
          <p key={i} className="notice">
            <Inline text={h} />
          </p>
        ))}
        <div className="actions">
          {hints < (exercise.hints?.length ?? 0) && (
            <button onClick={() => setHints(hints + 1)}>
              Ver pista ({hints + 1} de {exercise.hints!.length})
            </button>
          )}
          {!showSolution && <button onClick={() => setShowSolution(true)}>Ver solución</button>}
        </div>
      </div>

      <div className="exercise-work">
        {work()}

        {verdict && (
          <div className={`notice ${verdict.correct ? 'good' : 'bad'}`} role="status">
            <p>
              <strong>{verdict.correct ? '¡Correcto!' : 'Todavía no.'}</strong> {verdict.feedback}
            </p>
            {verdict.correct ? (
              <Markdown text={exercise.explanation} />
            ) : (
              <p>Revisa tu respuesta e inténtalo de nuevo. Puedes pedir una pista.</p>
            )}
          </div>
        )}
        {showSolution && (
          <div className="notice">
            <p>
              <strong>Solución</strong>
            </p>
            <Markdown text={solutionOf(exercise)} />
            {!verdict?.correct && <Markdown text={exercise.explanation} />}
          </div>
        )}
        <button
          className="link"
          disabled={reported}
          onClick={() => {
            const text = prompt('¿Qué error encontraste en este ejercicio?')
            if (!text?.trim()) return
            void store.addReport(exercise.id, text.trim())
            setReported(true)
          }}
        >
          {reported ? 'Reporte guardado en Progreso' : 'Reportar un error'}
        </button>
      </div>
    </article>
  )
}
