/**
 * Validador de contenido (lo usan las pruebas). Un ejercicio mal escrito no se
 * publica: además de revisar la forma, se ejecuta la solución modelo y se
 * comprueba que apruebe, y que sin hacer nada no se apruebe.
 * Python se prueba aparte porque necesita cargar el intérprete.
 */
import { handle, parseRawRequest, samePath } from '../engines/http/api'
import { runChecks } from '../engines/terminal/check'
import { Shell } from '../engines/terminal/shell'
import { checkProcesses, checkRegex } from './checkers'
import type { Exercise } from './types'

const FIELDS: Record<Exercise['type'], string[]> = {
  choice: ['options', 'answer'],
  multi: ['options', 'answers'],
  numeric: ['answer', 'unit?'],
  text: ['accept'],
  order: ['items'],
  match: ['categories', 'items'],
  drill: ['drill', 'rounds'],
  regex: ['match', 'reject', 'solution'],
  terminal: ['setup', 'checks', 'solution'],
  explorer: ['setup', 'checks', 'solution'],
  http: ['goal', 'solution'],
  processes: ['ramMb', 'processes', 'goal', 'solution'],
  python: ['starter', 'solution', 'tests', 'files?'],
}
const COMMON = ['id', 'type', 'prompt', 'explanation', 'hints?']
const DRILLS = ['bin-dec', 'dec-bin', 'hex-dec', 'dec-hex', 'units', 'logic', 'percent']
const CHECK_FIELDS: Record<string, string[]> = {
  file: ['path'],
  dir: ['path'],
  missing: ['path'],
  cwd: ['path'],
  output: ['equals'],
  used: ['command'],
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== ''
const texts = (v: unknown, min: number) => Array.isArray(v) && v.length >= min && v.every(text)
const unique = (list: unknown[]) => new Set(list).size === list.length
const index = (v: unknown, length: number) =>
  Number.isInteger(v) && (v as number) >= 0 && (v as number) < length

function shape(e: Exercise): string | undefined {
  switch (e.type) {
    case 'choice':
    case 'multi': {
      const options = e.options?.map((o) => (typeof o === 'string' ? o : o?.text))
      if (!texts(options, 2) || !unique(options)) return 'options: mínimo 2 textos distintos'
      if (e.type === 'choice')
        return index(e.answer, options.length) ? undefined : 'answer fuera de rango'
      return e.answers?.length &&
        unique(e.answers) &&
        e.answers.every((a) => index(a, options.length))
        ? undefined
        : 'answers inválidas'
    }
    case 'numeric':
      return Number.isFinite(e.answer) ? undefined : 'answer debe ser un número'
    case 'text':
      return texts(e.accept, 1) ? undefined : 'accept: lista de textos'
    case 'order':
      return texts(e.items, 3) && unique(e.items) ? undefined : 'items: mínimo 3 textos distintos'
    case 'match': {
      if (!texts(e.categories, 2) || !unique(e.categories)) return 'categories: mínimo 2'
      if (!e.items || e.items.length < 3 || !unique(e.items.map((i) => i.text)))
        return 'items: mínimo 3 distintos'
      const bad = e.items.find((i) => !text(i.text) || !e.categories.includes(i.category))
      return bad ? `categoría desconocida en "${bad.text}"` : undefined
    }
    case 'drill':
      return DRILLS.includes(e.drill) && e.rounds >= 3 && e.rounds <= 20
        ? undefined
        : 'drill o rounds inválido'
    case 'regex':
      if (!texts(e.match, 1) || !texts(e.reject, 1)) return 'match y reject: listas de textos'
      return checkRegex(e.solution, e.match, e.reject) ? undefined : 'la solución no pasa'
    case 'terminal':
    case 'explorer': {
      if (!e.setup || !e.checks?.length || !texts(e.solution, 1))
        return 'faltan setup, checks o solution'
      for (const check of e.checks) {
        const needed = CHECK_FIELDS[check.kind]
        if (!needed || needed.some((f) => !text((check as unknown as Record<string, unknown>)[f])))
          return `check inválido: ${JSON.stringify(check)}`
      }
      const failed = (shell: Shell) => runChecks(shell, e.checks).filter((c) => !c.passed)
      if (!failed(new Shell(e.setup)).length) return 'se aprueba sin hacer nada'
      const shell = new Shell(e.setup)
      for (const line of e.solution) {
        const run = shell.run(line)
        if (run.err) return `la solución da error en "${line}": ${run.err}`
      }
      const pending = failed(shell)
      return pending.length
        ? `la solución no cumple: ${pending.map((c) => c.label).join('; ')}`
        : undefined
    }
    case 'http': {
      if (!e.goal || !text(e.solution)) return 'faltan goal o solution'
      const request = parseRawRequest(e.solution)
      const response = handle(request)
      return request.method === e.goal.method &&
        samePath(request.path, e.goal.path) &&
        response.status === e.goal.status
        ? undefined
        : `la solución responde ${response.status} y se esperaba ${e.goal.status}`
    }
    case 'processes': {
      if (!e.processes?.length || !unique(e.processes.map((p) => p.pid)))
        return 'procesos inválidos'
      if (!e.solution?.every((pid) => e.processes.some((p) => p.pid === pid)))
        return 'solution: PID desconocido'
      if (checkProcesses(e, new Set())) return 'se aprueba sin hacer nada'
      return checkProcesses(e, new Set(e.solution)) ? undefined : 'la solución no cumple la meta'
    }
    case 'python':
      return text(e.starter) && text(e.solution) && text(e.tests)
        ? undefined
        : 'faltan starter, solution o tests'
  }
}

export function validateExercise(raw: unknown, moduleId: string): string[] {
  if (!raw || typeof raw !== 'object') return ['no es un objeto']
  const e = raw as Exercise
  const where = e.id ?? '(sin id)'
  const fields = Object.hasOwn(FIELDS, e.type) ? [...COMMON, ...FIELDS[e.type]] : undefined
  if (!fields) return [`${where}: tipo desconocido "${e.type}"`]
  const errors: string[] = []
  const names = fields.map((f) => f.replace('?', ''))
  // Detecta nombres mal escritos ("answre") que si no pasarían en silencio.
  for (const key of Object.keys(e))
    if (!names.includes(key)) errors.push(`campo desconocido "${key}"`)
  for (const f of fields) if (!f.endsWith('?') && !(f in e)) errors.push(`falta el campo "${f}"`)
  if (!new RegExp(`^${moduleId.replace('.', '\\.')}-\\d{2}$`).test(where))
    errors.push('id no calza con el módulo')
  if (!text(e.prompt) || !text(e.explanation))
    errors.push('prompt y explanation no pueden estar vacíos')
  if (e.hints !== undefined && !texts(e.hints, 1)) errors.push('hints: lista de textos')
  if (!errors.length) {
    const problem = shape(e)
    if (problem) errors.push(problem)
  }
  return errors.map((message) => `${where}: ${message}`)
}
