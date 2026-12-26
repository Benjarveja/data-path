import { useState } from 'react'
import { checkDrill, drillQuestion } from '../../lib/checkers'
import type { Exercise } from '../../lib/types'

type Props = {
  exercise: Extract<Exercise, { type: 'drill' }>
  onResult: (correct: boolean, finished: boolean) => void
}

export function Drill({ exercise, onResult }: Props) {
  const [question, setQuestion] = useState(() => drillQuestion(exercise.drill))
  const [value, setValue] = useState('')
  const [hits, setHits] = useState(0)
  const [message, setMessage] = useState('')
  const done = hits >= exercise.rounds

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim() || done) return
    const correct = checkDrill(question, value)
    const total = hits + (correct ? 1 : 0)
    setHits(total)
    setMessage(correct ? 'Correcto.' : `No. La respuesta era ${question.answer}. Prueba con otra.`)
    setValue('')
    if (total < exercise.rounds) setQuestion(drillQuestion(exercise.drill))
    onResult(correct, total >= exercise.rounds)
  }

  return (
    <form onSubmit={submit}>
      <p className="muted">
        Aciertos: {hits} de {exercise.rounds}
      </p>
      <progress value={hits} max={exercise.rounds} />
      {!done && (
        <label className="field">
          {question.question}
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
      )}
      <p role="status">{message}</p>
      {!done && <button className="primary">Comprobar</button>}
    </form>
  )
}
