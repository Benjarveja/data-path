import type { ExerciseState } from './progress'
import { renumberData } from './renumber'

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
  /** 2 desde que la etapa 2 se renumeró; los de versión 1 se traducen al importar. */
  version: 2
  exportedAt: string
  exercises: ExerciseState[]
  notes: Note[]
  reports: Report[]
  attempts: Attempt[]
}

/** Un archivo importado es entrada externa: se valida antes de reemplazar nada. */
export function parseBackup(json: string): Backup {
  let data: Omit<Backup, 'version'> & { version: number }
  try {
    data = JSON.parse(json)
  } catch {
    throw new Error('El archivo no es un JSON válido')
  }
  if (data?.app !== 'data-path') throw new Error('El archivo no es un respaldo de data-path')
  if (data.version !== 1 && data.version !== 2)
    throw new Error(`Versión de respaldo no soportada: ${data.version}`)
  const valid =
    Array.isArray(data.exercises) &&
    data.exercises.every((e) => typeof e?.id === 'string' && typeof e.due === 'number') &&
    Array.isArray(data.notes) &&
    data.notes.every((n) => typeof n?.moduleId === 'string') &&
    Array.isArray(data.reports) &&
    data.reports.every((r) => typeof r?.exerciseId === 'string') &&
    Array.isArray(data.attempts) &&
    data.attempts.every((a) => typeof a?.exerciseId === 'string')
  if (!valid) throw new Error('El respaldo está incompleto o dañado')
  return { ...data, ...(data.version === 1 ? renumberData(data) : {}), version: 2 }
}

export function attemptsToCsv(attempts: Attempt[]): string {
  const rows = attempts.map((a) => `${a.exerciseId},${new Date(a.at).toISOString()},${a.correct}`)
  return ['exercise_id,attempted_at,correct', ...rows].join('\n') + '\n'
}
