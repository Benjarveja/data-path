import { parse } from 'yaml'
import type { Exercise } from './types'

// Carga diferida: cada lección se descarga solo cuando se abre.
const lessons = import.meta.glob<string>('/content/*/lesson.md', {
  query: '?raw',
  import: 'default',
})
const exercises = import.meta.glob<string>('/content/*/exercises.yaml', {
  query: '?raw',
  import: 'default',
})

export async function loadLesson(moduleId: string): Promise<string | undefined> {
  return lessons[`/content/${moduleId}/lesson.md`]?.()
}

export async function loadExercises(moduleId: string): Promise<Exercise[]> {
  const load = exercises[`/content/${moduleId}/exercises.yaml`]
  return load ? (parse(await load()) as Exercise[]) : []
}

/** El ID de un ejercicio empieza con el ID de su módulo: "M0.1-03" → "M0.1". */
export const moduleOf = (exerciseId: string) => exerciseId.slice(0, exerciseId.lastIndexOf('-'))
