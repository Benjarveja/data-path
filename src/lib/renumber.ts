import type { Backup } from './backup'

/**
 * El 31-12-2026 la etapa 2 se renumeró para que el número siga el orden de la
 * ruta. El progreso guardado y los respaldos usan esos números, así que hay que
 * moverlos: si no, lo resuelto en un módulo aparecería en otro.
 */
const STAGE_2: Record<string, string> = {
  'M2.24': 'M2.5',
  'M2.5': 'M2.6',
  'M2.6': 'M2.7',
  'M2.7': 'M2.8',
  'M2.8': 'M2.9',
  'M2.9': 'M2.10',
  'M2.10': 'M2.11',
  'M2.18': 'M2.12',
  'M2.19': 'M2.13',
  'M2.20': 'M2.14',
  'M2.21': 'M2.15',
  'M2.11': 'M2.16',
  'M2.12': 'M2.17',
  'M2.13': 'M2.18',
  'M2.22': 'M2.19',
  'M2.23': 'M2.20',
  'M2.14': 'M2.21',
  'M2.15': 'M2.22',
  'M2.16': 'M2.23',
  'M2.17': 'M2.24',
}

/** Traduce un ID antiguo de módulo o de ejercicio; los demás quedan igual. */
export function renumber(id: string): string {
  const [moduleId, ...rest] = id.split('-')
  return [STAGE_2[moduleId] ?? moduleId, ...rest].join('-')
}

type Progress = Pick<Backup, 'exercises' | 'notes' | 'reports' | 'attempts'>

export function renumberData(data: Progress): Progress {
  return {
    exercises: data.exercises.map((e) => ({ ...e, id: renumber(e.id) })),
    notes: data.notes.map((n) => ({ ...n, moduleId: renumber(n.moduleId) })),
    reports: data.reports.map((r) => ({ ...r, exerciseId: renumber(r.exerciseId) })),
    attempts: data.attempts.map((a) => ({ ...a, exerciseId: renumber(a.exerciseId) })),
  }
}

/** El código a medio escribir se guarda aparte, en localStorage (ver prefs.ts). */
const DRAFT = 'data-path:draft:'

export function renumberDrafts(storage?: Storage) {
  try {
    const target = storage ?? localStorage
    const keys = Array.from({ length: target.length }, (_, i) => target.key(i)!)
    const moved = keys
      .filter((key) => key.startsWith(DRAFT))
      .map((key) => {
        const id = key.slice(DRAFT.length)
        return { from: key, to: DRAFT + renumber(id), code: target.getItem(key)! }
      })
      .filter(({ from, to }) => from !== to)
    // Primero se quitan todos: un número antiguo es el nuevo de otro módulo.
    moved.forEach(({ from }) => target.removeItem(from))
    moved.forEach(({ to, code }) => target.setItem(to, code))
  } catch {
    /* sin almacenamiento no hay borradores que mover */
  }
}
