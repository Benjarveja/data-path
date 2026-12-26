/** Reglas de progreso y repaso. Son funciones puras: se pueden probar sin navegador. */
export interface ExerciseState {
  id: string
  solved: boolean
  attempts: number
  fails: number
  lastCorrect: boolean
  /** Caja de Leitner: mientras más alta, más espaciado el repaso. */
  box: number
  due: number
  updatedAt: number
}

export const DAY = 24 * 60 * 60 * 1000
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30]

export function applyAttempt(
  prev: ExerciseState | undefined,
  id: string,
  correct: boolean,
  now: number,
): ExerciseState {
  const box = prev?.box ?? 0
  // Solo sube de caja si ya tocaba repasar: repetir 5 veces seguidas no es recordar.
  const wasDue = !prev || prev.due <= now || !prev.lastCorrect
  const nextBox = correct ? (wasDue ? Math.min(box + 1, INTERVAL_DAYS.length - 1) : box) : 0
  return {
    id,
    solved: correct || (prev?.solved ?? false),
    attempts: (prev?.attempts ?? 0) + 1,
    fails: (prev?.fails ?? 0) + (correct ? 0 : 1),
    lastCorrect: correct,
    box: nextBox,
    due: correct && !wasDue ? prev!.due : now + INTERVAL_DAYS[nextBox] * DAY,
    updatedAt: now,
  }
}

export const isDue = (s: ExerciseState, now: number) => s.due <= now

export function solvedCount(ids: string[], states: ReadonlyMap<string, ExerciseState>): number {
  return ids.filter((id) => states.get(id)?.solved).length
}
