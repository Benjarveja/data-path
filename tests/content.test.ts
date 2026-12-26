import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { loadPyodide, type PyodideInterface } from 'pyodide'
import { beforeAll, describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import type { PyResult } from '../src/engines/python/types'
import { parseCurriculum, parseProjects } from '../src/lib/curriculum'
import type { Exercise } from '../src/lib/types'
import { validateExercise } from '../src/lib/validate'

const curriculum = readFileSync('docs/03_CURRICULO.md', 'utf8')
const known = new Set(
  [...parseCurriculum(curriculum).flatMap((s) => s.modules), ...parseProjects(curriculum, 11)].map(
    (m) => m.id,
  ),
)
const modules = readdirSync('content')
const exercisesOf = (id: string) =>
  parse(readFileSync(`content/${id}/exercises.yaml`, 'utf8')) as Exercise[]

describe.each(modules)('contenido %s', (id) => {
  it('existe en el currículo y tiene lección y ejercicios', () => {
    expect(known.has(id)).toBe(true)
    expect(existsSync(`content/${id}/lesson.md`)).toBe(true)
    expect(exercisesOf(id).length).toBeGreaterThanOrEqual(5)
  })
  it('la lección sigue la estructura acordada', () => {
    const lesson = readFileSync(`content/${id}/lesson.md`, 'utf8')
    for (const heading of ['## Qué vas a lograr', '## Errores comunes', '## Para profundizar'])
      expect(lesson).toContain(heading)
  })
  it('todos los ejercicios son válidos y sus soluciones aprueban', () => {
    const list = exercisesOf(id)
    expect(list.flatMap((e) => validateExercise(e, id))).toEqual([])
    expect(new Set(list.map((e) => e.id)).size).toBe(list.length)
  })
})

const python = modules.flatMap((id) => exercisesOf(id).filter((e) => e.type === 'python'))

/** El mismo harness.py y el mismo Pyodide que usa el navegador. */
describe.skipIf(!python.length)('ejercicios de Python', () => {
  let py: PyodideInterface
  const run = (code: string, tests: string, files: Record<string, string> = {}): PyResult => {
    const fn = py.globals.get('dp_run')
    const result = JSON.parse(fn(code, tests, '', JSON.stringify(files))) as PyResult
    fn.destroy()
    return result
  }
  beforeAll(async () => {
    py = await loadPyodide()
    py.runPython(readFileSync('src/engines/python/harness.py', 'utf8'))
  }, 120_000)

  it.each(python.map((e) => [e.id, e] as const))('%s: la solución pasa y el inicio no', (_, e) => {
    if (e.type !== 'python') return
    const solved = run(e.solution, e.tests, e.files)
    expect(solved.error).toBeNull()
    expect(solved.tests.filter((t) => !t.passed)).toEqual([])
    expect(solved.tests.length).toBeGreaterThan(0)
    expect(run(e.starter, e.tests, e.files).ok).toBe(false)
  })
})
