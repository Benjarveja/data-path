import { useEffect, useState } from 'react'
import { hasContent, LEVEL_NAMES, moduleById, modules } from '../lib/catalog'
import { loadExercises, loadLesson } from '../lib/content'
import { href } from '../lib/router'
import { store, useStore } from '../lib/store'
import type { Exercise, ModuleInfo } from '../lib/types'
import { Markdown } from '../ui/Markdown'
import { ExerciseView } from './exercise/ExerciseView'

export function ModulePage({
  id,
  tab = 'leccion',
  exerciseId,
}: {
  id: string
  tab?: string
  exerciseId?: string
}) {
  const module = moduleById.get(id)
  const { notes, loaded } = useStore()
  if (!module)
    return (
      <p>
        No existe el módulo {id}. <a href={href()}>Volver a la ruta</a>
      </p>
    )
  const index = modules.indexOf(module)
  // Un proyecto no está en la lista de módulos: al terminarlo se vuelve a la ruta.
  const next = index < 0 ? undefined : modules.slice(index + 1).find((m) => hasContent(m.id))
  const bookmarked = !!notes.get(id)?.bookmarked
  const tabs = [
    ['leccion', 'Lección'],
    ['practica', 'Práctica'],
    ['notas', 'Mis notas'],
  ]
  return (
    <>
      <p>
        <a href={href()}>Volver a la ruta</a>
      </p>
      <header className="module-header">
        <h1>{module.title}</h1>
        <p className="muted">
          {module.id}
          {index < 0 ? ', proyecto de cierre' : ''}, nivel {LEVEL_NAMES[module.level].toLowerCase()}
        </p>
        <button
          aria-pressed={bookmarked}
          // Antes de leer lo guardado, marcar podría pisar la nota con una vacía.
          disabled={!loaded}
          onClick={() => store.saveNote(id, { bookmarked: !bookmarked })}
        >
          {bookmarked ? '★ Marcado' : '☆ Marcar'}
        </button>
      </header>
      <nav className="tabs" aria-label="Secciones del módulo">
        {tabs.map(([key, label]) => (
          <a key={key} href={href('m', id, key)} aria-current={tab === key ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      {tab === 'notas' ? (
        <Notes key={id} id={id} />
      ) : !hasContent(id) ? (
        <Pending module={module} />
      ) : tab === 'practica' ? (
        <Practice key={id} id={id} exerciseId={exerciseId} nextModule={next} />
      ) : (
        <Lesson key={id} id={id} />
      )}
    </>
  )
}

function Pending({ module }: { module: ModuleInfo }) {
  return (
    <div className="notice">
      <p>
        <strong>Este módulo todavía no está escrito.</strong> Esto es lo que va a cubrir:
      </p>
      <p>{module.topics}</p>
      <p className="muted">Práctica prevista: {module.practice}</p>
    </div>
  )
}

function Lesson({ id }: { id: string }) {
  const [text, setText] = useState<string>()
  useEffect(() => {
    void loadLesson(id).then((t) => setText(t ?? 'Lección no disponible.'))
  }, [id])
  if (text === undefined) return <p>Cargando…</p>
  return (
    <>
      <Markdown text={text} className="lesson" />
      <p>
        <a className="button primary" href={href('m', id, 'practica')}>
          Ir a la práctica
        </a>
      </p>
    </>
  )
}

function Practice({
  id,
  exerciseId,
  nextModule,
}: {
  id: string
  exerciseId?: string
  nextModule?: ModuleInfo
}) {
  const [exercises, setExercises] = useState<Exercise[]>()
  const { states } = useStore()
  useEffect(() => {
    void loadExercises(id).then(setExercises)
  }, [id])
  if (!exercises) return <p>Cargando…</p>
  const at = Math.max(
    0,
    exercises.findIndex((e) => e.id === exerciseId),
  )
  const current = exercises[at]
  return (
    <>
      <ol className="steps" aria-label="Ejercicios">
        {exercises.map((e, i) => (
          <li key={e.id}>
            <a
              href={href('m', id, 'practica', e.id)}
              aria-current={i === at ? 'step' : undefined}
              className={states.get(e.id)?.solved ? 'solved' : ''}
              aria-label={`Ejercicio ${i + 1}${states.get(e.id)?.solved ? ', resuelto' : ''}`}
            >
              {i + 1}
            </a>
          </li>
        ))}
      </ol>
      <ExerciseView key={current.id} exercise={current} />
      <div className="actions spread">
        {at > 0 ? (
          <a className="button" href={href('m', id, 'practica', exercises[at - 1].id)}>
            Anterior
          </a>
        ) : (
          <span />
        )}
        {at < exercises.length - 1 ? (
          <a className="button" href={href('m', id, 'practica', exercises[at + 1].id)}>
            Siguiente
          </a>
        ) : nextModule ? (
          <a className="button" href={href('m', nextModule.id)}>
            Siguiente módulo: {nextModule.title}
          </a>
        ) : (
          <a className="button" href={href()}>
            Volver a la ruta
          </a>
        )}
      </div>
    </>
  )
}

function Notes({ id }: { id: string }) {
  const { loaded } = useStore()
  if (!loaded) return <p>Cargando…</p>
  return (
    <label className="field">
      Se guardan solas en este navegador.
      <textarea
        rows={12}
        defaultValue={store.note(id).text}
        onChange={(e) => store.saveNote(id, { text: e.target.value })}
      />
    </label>
  )
}
