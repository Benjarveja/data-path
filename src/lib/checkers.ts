import type { DrillKind, Exercise, Process } from './types'

export const optionText = (o: string | { text: string }) => (typeof o === 'string' ? o : o.text)

/** Ignora mayúsculas, tildes y espacios sobrantes: se evalúa el concepto, no la ortografía. */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/\s+/g, ' ').toLowerCase()
}

/** Acepta "1.234,5" (Chile) y "1234.5". */
export function parseNumber(text: string): number {
  let t = text.trim().replace(/\s/g, '')
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.')
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '')
  return t === '' ? Number.NaN : Number(t)
}

export type Answer =
  | { type: 'choice'; value: number }
  | { type: 'multi'; value: number[] }
  | { type: 'numeric'; value: string }
  | { type: 'text'; value: string }
  | { type: 'order'; value: string[] }
  | { type: 'match'; value: string[] }

/** Corrige los ejercicios que no necesitan ejecutar código. */
export function checkAnswer(exercise: Exercise, answer: Answer): boolean {
  switch (exercise.type) {
    case 'choice':
      return answer.type === 'choice' && answer.value === exercise.answer
    case 'multi':
      return (
        answer.type === 'multi' &&
        answer.value.length === exercise.answers.length &&
        exercise.answers.every((a) => answer.value.includes(a))
      )
    case 'numeric':
      return (
        answer.type === 'numeric' && Math.abs(parseNumber(answer.value) - exercise.answer) < 1e-9
      )
    case 'text':
      return (
        answer.type === 'text' &&
        exercise.accept.some((a) => normalize(a) === normalize(answer.value))
      )
    case 'order':
      return answer.type === 'order' && exercise.items.every((item, i) => answer.value[i] === item)
    case 'match':
      return (
        answer.type === 'match' &&
        exercise.items.every((item, i) => answer.value[i] === item.category)
      )
    default:
      return false
  }
}

export interface DrillQuestion {
  question: string
  answer: string
}

/** Genera preguntas nuevas cada vez: práctica sin fin y sin memorizar respuestas. */
export function drillQuestion(kind: DrillKind, random: () => number = Math.random): DrillQuestion {
  const int = (min: number, max: number) => min + Math.floor(random() * (max - min + 1))
  const pick = <T>(list: T[]) => list[int(0, list.length - 1)]
  const n = int(2, kind.includes('hex') ? 255 : 63)
  const bin = n.toString(2)
  const hex = n.toString(16).toUpperCase()
  switch (kind) {
    case 'bin-dec':
      return { question: `¿Cuánto es el binario ${bin} en decimal?`, answer: String(n) }
    case 'dec-bin':
      return { question: `Escribe ${n} en binario.`, answer: bin }
    case 'hex-dec':
      return { question: `¿Cuánto es el hexadecimal ${hex} en decimal?`, answer: String(n) }
    case 'dec-hex':
      return { question: `Escribe ${n} en hexadecimal.`, answer: hex }
    case 'units': {
      const units = ['KB', 'MB', 'GB', 'TB']
      const i = int(1, units.length - 1)
      const value = int(2, 9)
      return {
        question: `¿Cuántos ${units[i - 1]} son ${value} ${units[i]}? (unidades decimales)`,
        answer: String(value * 1000),
      }
    }
    case 'logic': {
      const [a, b, c] = [random() < 0.5, random() < 0.5, random() < 0.5]
      const v = (x: boolean) => (x ? 'V' : 'F')
      const [text, value] = pick<[string, boolean]>([
        [`${v(a)} y ${v(b)}`, a && b],
        [`${v(a)} o ${v(b)}`, a || b],
        [`no ${v(a)} y ${v(b)}`, !a && b],
        [`no (${v(a)} o ${v(b)})`, !(a || b)],
        [`(${v(a)} y ${v(b)}) o ${v(c)}`, (a && b) || c],
        [`${v(a)} y (${v(b)} o no ${v(c)})`, a && (b || !c)],
      ])
      return { question: `¿Cuál es el valor de: ${text}? Responde V o F.`, answer: v(value) }
    }
    case 'percent': {
      const percent = pick([5, 10, 20, 25, 50, 75])
      const total = int(1, 40) * 20
      return {
        question: `¿Cuánto es el ${percent}% de ${total}?`,
        answer: String((percent * total) / 100),
      }
    }
  }
}

export function checkDrill(q: DrillQuestion, value: string): boolean {
  let clean = value
    .trim()
    .toUpperCase()
    .replace(/^0[XB](?=.)/, '')
    .replace(/^0+(?=.)/, '')
  if (clean === 'VERDADERO') clean = 'V'
  if (clean === 'FALSO') clean = 'F'
  // Acepta "2.000" además de "2000" (separador de miles chileno).
  if (/^\d{1,3}(\.\d{3})+$/.test(clean)) clean = clean.replace(/\./g, '')
  return clean === q.answer
}

/** ¿La expresión calza con todo lo que debe y con nada de lo que no debe? */
export function testRegex(pattern: string, texts: string[]): boolean[] | null {
  try {
    const regex = new RegExp(pattern)
    return texts.map((t) => regex.test(t))
  } catch {
    return null
  }
}

export function checkRegex(pattern: string, match: string[], reject: string[]): boolean {
  if (!pattern) return false
  const yes = testRegex(pattern, match)
  const no = testRegex(pattern, reject)
  return !!yes && !!no && yes.every(Boolean) && !no.some(Boolean)
}

/** Estado del computador simulado después de terminar algunos procesos. */
export function processLoad(
  processes: Process[],
  ramMb: number,
  killed: ReadonlySet<number>,
): { ramPct: number; cpuPct: number; broken: Process[] } {
  const alive = processes.filter((p) => !killed.has(p.pid))
  return {
    ramPct: Math.round((alive.reduce((sum, p) => sum + p.ramMb, 0) / ramMb) * 100),
    cpuPct: Math.min(
      100,
      alive.reduce((sum, p) => sum + p.cpu, 0),
    ),
    broken: processes.filter((p) => p.keep && killed.has(p.pid)),
  }
}

export function checkProcesses(
  e: Extract<Exercise, { type: 'processes' }>,
  killed: ReadonlySet<number>,
): boolean {
  const load = processLoad(e.processes, e.ramMb, killed)
  return !load.broken.length && load.ramPct <= e.goal.ramPct && load.cpuPct <= e.goal.cpuPct
}

/** Baraja sin modificar el original y evita entregar el orden ya resuelto. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  if (out.length > 1 && out.every((v, i) => v === items[i])) out.push(out.shift()!)
  return out
}
