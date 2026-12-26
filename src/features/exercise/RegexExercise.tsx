import { useState } from 'react'
import { checkRegex, testRegex } from '../../lib/checkers'
import type { Exercise } from '../../lib/types'

type Props = {
  exercise: Extract<Exercise, { type: 'regex' }>
  onResult: (correct: boolean) => void
}

/** Probador en vivo: cada tecla muestra qué textos calzan. */
export function RegexExercise({ exercise, onResult }: Props) {
  const [pattern, setPattern] = useState('')
  const invalid = testRegex(pattern, []) === null

  const list = (title: string, texts: string[], wanted: boolean) => {
    const found = pattern && !invalid ? testRegex(pattern, texts)! : texts.map(() => false)
    return (
      <div>
        <h3>{title}</h3>
        <ul className="tests">
          {texts.map((text, i) => (
            <li
              key={text}
              className={!pattern || invalid ? '' : found[i] === wanted ? 'good' : 'bad'}
            >
              <span>{!pattern || invalid ? '·' : found[i] ? 'calza' : 'no calza'}</span>{' '}
              <code>{text}</code>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onResult(checkRegex(pattern, exercise.match, exercise.reject))
      }}
    >
      <label className="field">
        Tu expresión regular
        <input
          className="mono"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-invalid={invalid}
        />
      </label>
      {invalid && (
        <p className="notice bad">La expresión está incompleta o tiene un error de sintaxis.</p>
      )}
      {list('Deben calzar', exercise.match, true)}
      {list('No deben calzar', exercise.reject, false)}
      <button className="primary" disabled={!pattern || invalid}>
        Comprobar
      </button>
    </form>
  )
}
