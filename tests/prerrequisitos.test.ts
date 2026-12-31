/**
 * Regla: nada se usa antes de enseñarse. Se recorren los módulos en el orden de
 * la ruta, se anota lo que muestra cada lección y se comprueba que cada
 * ejercicio solo pida cosas ya mostradas (en las lecciones por partes, antes del
 * punto exacto donde aparece).
 */
import { existsSync, readFileSync } from 'node:fs'
import { beforeAll, expect, it } from 'vitest'
import { parse } from 'yaml'
import { parseCurriculum, parseProjects } from '../src/lib/curriculum'
import { segmentPart } from '../src/lib/lesson'
import type { Exercise } from '../src/lib/types'
import { startPython } from './util/python'

const curriculum = readFileSync('docs/03_CURRICULO.md', 'utf8')
const stages = parseCurriculum(curriculum)
const projects = parseProjects(curriculum, stages.length - 1)
/** Orden de la ruta: los proyectos van al final de su etapa. */
const route = stages
  .flatMap((s) => [...s.modules, ...projects.filter((p) => p.stage === s.number)])
  .map((m) => m.id)
  .filter((id) => existsSync(`content/${id}/lesson.md`))

let features: (code: string) => string[]
beforeAll(async () => {
  const { py } = await startPython()
  py.runPython(readFileSync('tests/util/rasgos.py', 'utf8'))
  features = (code) => {
    const fn = py.globals.get('dp_rasgos')
    const result = JSON.parse(fn(code)) as string[] | null
    fn.destroy()
    return result ?? []
  }
}, 120_000)

const fences = (text: string) => [...text.matchAll(/```python\n([\s\S]*?)```/g)].map((m) => m[1])
const inline = (text: string) =>
  [...text.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1])

/** Código que el alumno debe entender o escribir. Las pruebas no cuentan: no las escribe. */
function needed(e: Exercise): string[] {
  const texts = [e.prompt]
  if (e.type === 'choice' || e.type === 'multi')
    texts.push(...e.options.map((o) => (typeof o === 'string' ? o : o.text)))
  const code = texts.flatMap(fences)
  if (e.type === 'python') code.push(e.starter, e.solution)
  return code
}

it('ningún ejercicio usa Python que no se haya enseñado antes', () => {
  const taught = new Set<string>()
  const found: Record<string, string[]> = {}
  const teach = (code: string) => features(code).forEach((f) => taught.add(f))

  for (const id of route) {
    const lesson = readFileSync(`content/${id}/lesson.md`, 'utf8')
    const exercises = parse(readFileSync(`content/${id}/exercises.yaml`, 'utf8')) as Exercise[]
    const check = (e: Exercise) => {
      // Importar un archivo que trae el propio ejercicio no es algo que haya que enseñar.
      const own = e.type === 'python' ? Object.keys(e.files ?? {}) : []
      // "banco/rut.py" permite importar banco y banco.rut
      const given = new Set(
        own.flatMap((f) => {
          const names = f.replace(/(\/__init__)?\.py$/, '').split('/')
          return names.map((_, i) => `import ${names.slice(0, i + 1).join('.')}`)
        }),
      )
      const missing = [...new Set(needed(e).flatMap(features))].filter(
        (f) => !taught.has(f) && !given.has(f),
      )
      if (missing.length) found[e.id] = missing.sort()
    }
    const hasPython = fences(lesson).length > 0
    const pending = new Map(exercises.map((e) => [e.id, e]))
    for (const segment of segmentPart(lesson)) {
      if (segment.kind === 'python') teach(segment.code)
      else if (segment.kind === 'file') teach(segment.content)
      else if (segment.kind === 'text') {
        fences(segment.text).forEach(teach)
        // El código entre comillas invertidas solo cuenta en lecciones que programan.
        if (hasPython) inline(segment.text).forEach(teach)
      } else {
        const e = pending.get(segment.id)
        if (e) check(e)
        pending.delete(segment.id)
      }
    }
    // Lecciones de una página: los ejercicios vienen después de leerla entera.
    pending.forEach(check)
  }

  // Cada entrada es un ejercicio y lo que pide sin haberse mostrado.
  expect(found).toEqual({})
})
