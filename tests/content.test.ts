import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import { parseCurriculum, parseProjects } from '../src/lib/curriculum'
import { exercisesIn, segmentPart, splitLesson } from '../src/lib/lesson'
import type { Exercise } from '../src/lib/types'
import { validateExercise } from '../src/lib/validate'
import { startPython } from './util/python'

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

const lessonOf = (id: string) => readFileSync(`content/${id}/lesson.md`, 'utf8')
/** Lecciones con el formato por partes (ver src/lib/lesson.ts). */
const inParts = modules.filter((id) => splitLesson(lessonOf(id)).length > 1)

describe.each(inParts)('lección por partes %s', (id) => {
  const parts = splitLesson(lessonOf(id))
  const numbered = parts.filter((p) => /^\d+\. /.test(p.title))

  it('cada parte numerada tiene al menos un ejercicio para practicar de inmediato', () => {
    expect(numbered.filter((p) => !exercisesIn(p.body).length).map((p) => p.title)).toEqual([])
  })
  it('todos los ejercicios aparecen una vez, en el mismo orden que en Práctica', () => {
    const marked = parts.flatMap((p) => exercisesIn(p.body))
    expect(marked).toEqual(exercisesOf(id).map((e) => e.id))
  })
})

const python = modules.flatMap((id) => exercisesOf(id).filter((e) => e.type === 'python'))

/** Lecciones sin ejemplos ejecutables: M2.1 usa solo pseudocódigo, antes de ver un lenguaje. */
const onlyPseudocode = new Set(['M2.1'])

it.each([...onlyPseudocode])('%s: no tiene código Python', (id) => {
  expect(lessonOf(id)).not.toContain('```python')
})

describe('código de Python', () => {
  let run: Awaited<ReturnType<typeof startPython>>['run']
  beforeAll(async () => {
    run = (await startPython()).run
  }, 120_000)

  it.each(python.map((e) => [e.id, e] as const))('%s: la solución pasa y el inicio no', (_, e) => {
    if (e.type !== 'python') return
    const solved = run(e.solution, e.tests, e.files)
    expect(solved.error).toBeNull()
    expect(solved.tests.filter((t) => !t.passed)).toEqual([])
    expect(solved.tests.length).toBeGreaterThan(0)
    expect(run(e.starter, e.tests, e.files).ok).toBe(false)
  })

  // En las lecciones por partes cada ejemplo tiene botón "Ejecutar": lo que
  // promete el texto debe ser exactamente lo que el alumno verá.
  const withExamples = inParts.filter((id) => !onlyPseudocode.has(id))
  it.each(withExamples)('%s: cada ejemplo muestra la salida que dice la lección', (id) => {
    // Parte por parte, como en la app: un archivo de ejemplo no pasa a la siguiente.
    const segments = splitLesson(lessonOf(id)).flatMap((part) => segmentPart(part.body))
    let examples = 0
    segments.forEach((segment, i) => {
      if (segment.kind !== 'python') return
      examples++
      const next = segments[i + 1]
      const expected =
        next?.kind === 'text' && /^Salida:\n\n```text\n([\s\S]*?)\n```/.exec(next.text)?.[1]
      expect(expected, `falta "Salida:" tras:\n${segment.code}`).toBeTruthy()
      const { stdout, error } = run(segment.code, '', segment.files)
      const shown = stdout + (error ? `${error.type}: ${error.message}` : '')
      expect(shown.trimEnd(), segment.code).toBe((expected as string).trimEnd())
    })
    expect(examples).toBeGreaterThan(0)
  })
})
