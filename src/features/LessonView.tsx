import { useEffect, useState } from 'react'
import { loadExercises, loadLesson } from '../lib/content'
import { exercisesIn, segmentPart, splitLesson, type LessonPart } from '../lib/lesson'
import { href } from '../lib/router'
import { useStore } from '../lib/store'
import type { Exercise, ModuleInfo } from '../lib/types'
import { Markdown } from '../ui/Markdown'
import { ExerciseView } from './exercise/ExerciseView'
import { RunnableCode } from './RunnableCode'

export function LessonView({
  id,
  part,
  nextModule,
}: {
  id: string
  part?: string
  nextModule?: ModuleInfo
}) {
  const [lesson, setLesson] = useState<{ text: string; exercises: Exercise[] }>()
  useEffect(() => {
    void Promise.all([loadLesson(id), loadExercises(id)]).then(([text, exercises]) =>
      setLesson({ text: text ?? 'Lección no disponible.', exercises }),
    )
  }, [id])
  if (!lesson) return <p>Cargando…</p>

  const parts = splitLesson(lesson.text)
  // Lección de una sola página: el formato anterior a las partes.
  if (parts.length === 1)
    return (
      <>
        <Markdown text={lesson.text} className="lesson" />
        <p>
          <a className="button primary" href={href('m', id, 'practica')}>
            Ir a la práctica
          </a>
        </p>
      </>
    )

  const at = Math.min(Math.max(Math.trunc(Number(part)) || 0, 0), parts.length - 1)
  const to = (i: number) => href('m', id, 'leccion', String(i))
  return (
    <div className="lesson">
      <PartsMenu key={at} id={id} parts={parts} at={at} />
      {/* La key reinicia ejemplos y ejercicios al cambiar de parte. */}
      <div key={`part-${at}`}>
        {segmentPart(parts[at].body).map((segment, i) => {
          if (segment.kind === 'text') return <Markdown key={i} text={segment.text} />
          if (segment.kind === 'python')
            return <RunnableCode key={i} code={segment.code} files={segment.files} />
          if (segment.kind === 'file')
            return (
              <figure key={i}>
                <figcaption>
                  Archivo <code>{segment.name}</code>
                </figcaption>
                <pre>
                  <code>{segment.content}</code>
                </pre>
              </figure>
            )
          const n = lesson.exercises.findIndex((e) => e.id === segment.id)
          if (n < 0) return null
          const label = `Ejercicio ${n + 1} de ${lesson.exercises.length}`
          return (
            <section key={segment.id} className="practice-now" aria-label={label}>
              <h3>
                Practica ahora <span className="count">{label}</span>
              </h3>
              <ExerciseView exercise={lesson.exercises[n]} />
            </section>
          )
        })}
      </div>
      <div className="actions spread">
        {at > 0 ? (
          <a className="button" href={to(at - 1)}>
            Anterior
          </a>
        ) : (
          <span />
        )}
        {at < parts.length - 1 ? (
          <a className="button primary" href={to(at + 1)}>
            Siguiente: {parts[at + 1].title}
          </a>
        ) : nextModule ? (
          <a className="button primary" href={href('m', nextModule.id)}>
            Siguiente módulo: {nextModule.title}
          </a>
        ) : (
          <a className="button primary" href={href()}>
            Volver a la ruta
          </a>
        )}
      </div>
    </div>
  )
}

/** Índice de la lección, con el avance de los ejercicios de cada parte. */
function PartsMenu({ id, parts, at }: { id: string; parts: LessonPart[]; at: number }) {
  const { states } = useStore()
  return (
    <details className="parts" open={at === 0}>
      <summary>Contenido del módulo{at > 0 && `: estás en ${parts[at].title}`}</summary>
      <ul>
        {parts.map((p, i) => {
          const ids = exercisesIn(p.body)
          const solved = ids.filter((x) => states.get(x)?.solved).length
          const complete = solved === ids.length
          return (
            <li key={p.title}>
              <a href={href('m', id, 'leccion', String(i))} aria-current={i === at || undefined}>
                {p.title}
              </a>
              {ids.length > 0 && (
                <span className={complete ? 'count done' : 'count'}>
                  {complete && '✓ '}
                  {solved}/{ids.length} ejercicios
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </details>
  )
}
