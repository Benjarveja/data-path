import { useEffect, useState } from 'react'
import { hasContent, stages } from '../lib/catalog'
import { checkAnswer, shuffle, type Answer } from '../lib/checkers'
import { loadExercises, moduleOf } from '../lib/content'
import { href } from '../lib/router'
import { store } from '../lib/store'
import type { Exercise } from '../lib/types'
import { Markdown } from '../ui/Markdown'
import { SimpleInput } from './exercise/Inputs'

type Gradable = Extract<Exercise, { type: Answer['type'] }>
const gradable = (e: Exercise): e is Gradable =>
  ['choice', 'multi', 'numeric', 'text', 'order', 'match'].includes(e.type)

/** Dos preguntas por módulo. Acertar ambas lo convalida. */
export function DiagnosticPage({ stageNumber }: { stageNumber: number }) {
  const stage = stages.find((s) => s.number === stageNumber)
  const [questions, setQuestions] = useState<Gradable[]>()
  const [results, setResults] = useState<boolean[]>([])

  useEffect(() => {
    const ids = stage?.modules.filter((m) => hasContent(m.id)).map((m) => m.id) ?? []
    void Promise.all(ids.map(loadExercises)).then((lists) =>
      // Con una sola pregunta no basta para saltarse un módulo: esos no se diagnostican.
      setQuestions(
        lists
          .map((l) => l.filter(gradable))
          .filter((l) => l.length >= 2)
          .flatMap((l) => shuffle(l).slice(0, 2)),
      ),
    )
  }, [stage])

  if (!stage) return <p>No existe esa etapa.</p>
  if (!questions) return <p>Cargando…</p>
  const current = questions[results.length]

  const answer = (a: Answer) => {
    const next = [...results, checkAnswer(current, a)]
    setResults(next)
    if (next.length < questions.length) return
    const byModule = new Map<string, boolean>()
    questions.forEach((q, i) =>
      byModule.set(moduleOf(q.id), (byModule.get(moduleOf(q.id)) ?? true) && next[i]),
    )
    byModule.forEach((validated, id) => store.saveNote(id, { validated }))
  }

  return (
    <>
      <p>
        <a href={href()}>Volver a la ruta</a>
      </p>
      <h1>Diagnóstico: {stage.title}</h1>
      {current ? (
        <article className="exercise">
          <p className="muted">
            Pregunta {results.length + 1} de {questions.length}. Si no sabes, sáltala.
          </p>
          <Markdown text={current.prompt} />
          <SimpleInput key={current.id} exercise={current} onCheck={answer} />
          <button className="link" onClick={() => answer({ type: 'text', value: '\u0000' })}>
            No lo sé
          </button>
        </article>
      ) : (
        <>
          <p>
            Acertaste {results.filter(Boolean).length} de {questions.length}.
          </p>
          <ul className="tests">
            {[...new Set(questions.map((q) => moduleOf(q.id)))].map((id) => {
              const ok = questions.every((q, i) => moduleOf(q.id) !== id || results[i])
              return (
                <li key={id} className={ok ? 'good' : 'bad'}>
                  <a href={href('m', id)}>{stage.modules.find((m) => m.id === id)?.title}</a>:{' '}
                  {ok ? 'convalidado' : 'conviene estudiarlo'}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </>
  )
}
