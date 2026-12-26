import { useEffect, useState } from 'react'
import { moduleById } from '../lib/catalog'
import { loadExercises, moduleOf } from '../lib/content'
import { isDue } from '../lib/progress'
import { href } from '../lib/router'
import { store, useStore } from '../lib/store'
import type { Exercise } from '../lib/types'
import { ExerciseView } from './exercise/ExerciseView'

const dueIds = () => {
  const now = Date.now()
  return [...store.states.values()]
    .filter((s) => isDue(s, now))
    .sort((a, b) => a.due - b.due)
    .map((s) => s.id)
}

export function ReviewPage() {
  const { loaded } = useStore()
  // La cola se fija al entrar: resolver uno no la reordena mientras repasas.
  const [queue, setQueue] = useState<string[]>()
  const [at, setAt] = useState(0)
  const [exercise, setExercise] = useState<Exercise>()

  useEffect(() => {
    if (loaded && !queue) setQueue(dueIds())
  }, [loaded, queue])

  const id = queue?.[at]
  useEffect(() => {
    setExercise(undefined)
    if (id)
      void loadExercises(moduleOf(id)).then((list) => setExercise(list.find((e) => e.id === id)))
  }, [id])

  if (!queue) return <p>Cargando…</p>
  return (
    <>
      <h1>Repaso</h1>
      {!id ? (
        <p>
          {queue.length ? 'Terminaste el repaso de hoy.' : 'No tienes nada pendiente.'} Los
          ejercicios vuelven a aparecer al día siguiente y luego cada vez más espaciados.{' '}
          <a href={href()}>Seguir con la ruta</a>
        </p>
      ) : (
        <>
          <p className="muted">
            {at + 1} de {queue.length}: {moduleById.get(moduleOf(id))?.title}
          </p>
          {exercise && <ExerciseView key={exercise.id} exercise={exercise} />}
          <div className="actions">
            <button onClick={() => setAt(at + 1)}>Siguiente</button>
          </div>
        </>
      )}
    </>
  )
}
