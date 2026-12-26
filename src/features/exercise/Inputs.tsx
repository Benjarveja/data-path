import { useMemo, useState } from 'react'
import { optionText, shuffle, type Answer } from '../../lib/checkers'
import type { Exercise } from '../../lib/types'
import { Inline } from '../../ui/Markdown'

type Simple = Extract<Exercise, { type: Answer['type'] }>

interface Props {
  exercise: Simple
  onCheck: (answer: Answer) => void
}

/** Formularios de los ejercicios que no ejecutan código. */
export function SimpleInput({ exercise, onCheck }: Props) {
  const [picked, setPicked] = useState<number[]>([])
  const [text, setText] = useState('')
  const [order, setOrder] = useState(() =>
    exercise.type === 'order' ? shuffle(exercise.items) : [],
  )
  const [match, setMatch] = useState<string[]>(() =>
    exercise.type === 'match' ? exercise.items.map(() => '') : [],
  )
  // Las alternativas se barajan para que no se memorice la posición.
  const shuffled = useMemo(
    () =>
      exercise.type === 'choice' || exercise.type === 'multi'
        ? shuffle(exercise.options.map((_, i) => i))
        : [],
    [exercise],
  )

  const answer = (): Answer => {
    switch (exercise.type) {
      case 'choice':
        return { type: 'choice', value: picked[0] }
      case 'multi':
        return { type: 'multi', value: picked }
      case 'numeric':
      case 'text':
        return { type: exercise.type, value: text }
      case 'order':
        return { type: 'order', value: order }
      case 'match':
        return { type: 'match', value: match }
    }
  }

  const ready =
    exercise.type === 'choice' || exercise.type === 'multi'
      ? picked.length > 0
      : exercise.type === 'order'
        ? true
        : exercise.type === 'match'
          ? match.every(Boolean)
          : text.trim() !== ''

  const move = (from: number, by: number) =>
    setOrder((list) => {
      const next = [...list]
      ;[next[from], next[from + by]] = [next[from + by], next[from]]
      return next
    })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (ready) onCheck(answer())
      }}
    >
      {(exercise.type === 'choice' || exercise.type === 'multi') && (
        <fieldset>
          <legend>{exercise.type === 'multi' ? 'Marca todas las correctas' : 'Elige una'}</legend>
          {shuffled.map((i) => (
            <label key={i} className="option">
              <input
                type={exercise.type === 'multi' ? 'checkbox' : 'radio'}
                name={exercise.id}
                checked={picked.includes(i)}
                onChange={(e) =>
                  setPicked((p) =>
                    exercise.type === 'choice'
                      ? [i]
                      : e.target.checked
                        ? [...p, i]
                        : p.filter((x) => x !== i),
                  )
                }
              />
              <Inline text={optionText(exercise.options[i])} />
            </label>
          ))}
        </fieldset>
      )}
      {(exercise.type === 'numeric' || exercise.type === 'text') && (
        <label className="field">
          Tu respuesta{exercise.type === 'numeric' && exercise.unit ? ` (${exercise.unit})` : ''}
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            inputMode={exercise.type === 'numeric' ? 'decimal' : 'text'}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </label>
      )}
      {exercise.type === 'order' && (
        <ol className="order">
          {order.map((item, i) => (
            <li key={item}>
              <Inline text={item} />
              <span>
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`Subir ${item}`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === order.length - 1}
                  aria-label={`Bajar ${item}`}
                >
                  ↓
                </button>
              </span>
            </li>
          ))}
        </ol>
      )}
      {exercise.type === 'match' && (
        <div className="match">
          {exercise.items.map((item, i) => (
            <label key={item.text}>
              <Inline text={item.text} />
              <select
                value={match[i]}
                onChange={(e) => setMatch((m) => m.map((v, j) => (j === i ? e.target.value : v)))}
              >
                <option value="">Elige…</option>
                {exercise.categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}
      <button className="primary" disabled={!ready}>
        Comprobar
      </button>
    </form>
  )
}
