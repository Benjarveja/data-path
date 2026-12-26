import type { ExerciseState } from './progress'

export interface Note {
  moduleId: string
  text: string
  bookmarked: boolean
  /** Aprobó el diagnóstico: puede saltarse el módulo. */
  validated?: boolean
}
export interface Report {
  id?: number
  exerciseId: string
  text: string
  createdAt: number
}
/** Cada intento queda registrado: después se puede analizar con un pipeline propio. */
export interface Attempt {
  id?: number
  exerciseId: string
  correct: boolean
  at: number
}
export interface Backup {
  app: 'data-path'
  version: 1
  exportedAt: string
  exercises: ExerciseState[]
  notes: Note[]
  reports: Report[]
  attempts: Attempt[]
}

/** Un archivo importado es entrada externa: se valida antes de reemplazar nada. */
export function parseBackup(json: string): Backup {
  let data: Backup
  try {
    data = JSON.parse(json)
  } catch {
    throw new Error('El archivo no es un JSON válido')
  }
  if (data?.app !== 'data-path') throw new Error('El archivo no es un respaldo de data-path')
  if (data.version !== 1) throw new Error(`Versión de respaldo no soportada: ${data.version}`)
  const valid =
    Array.isArray(data.exercises) &&
    data.exercises.every((e) => typeof e?.id === 'string' && typeof e.due === 'number') &&
    Array.isArray(data.notes) &&
    data.notes.every((n) => typeof n?.moduleId === 'string') &&
    Array.isArray(data.reports) &&
    Array.isArray(data.attempts)
  if (!valid) throw new Error('El respaldo está incompleto o dañado')
  return data
}

export function attemptsToCsv(attempts: Attempt[]): string {
  const rows = attempts.map((a) => `${a.exerciseId},${new Date(a.at).toISOString()},${a.correct}`)
  return ['exercise_id,attempted_at,correct', ...rows].join('\n') + '\n'
}
