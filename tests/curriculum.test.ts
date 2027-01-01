import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCurriculum, parseProjects } from '../src/lib/curriculum'

const markdown = readFileSync('docs/03_CURRICULO.md', 'utf8')
const stages = parseCurriculum(markdown)
const modules = stages.flatMap((s) => s.modules)

describe('currículo', () => {
  it('lee todos los módulos escritos en el documento', () => {
    // Si un título no respeta el formato, el módulo desaparecería sin aviso.
    expect(modules).toHaveLength(markdown.match(/^### M\d+\.\d+ /gm)!.length)
  })
  it('tiene las etapas 0 a 11 con meta', () => {
    expect(stages.map((s) => s.number)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    expect(stages.every((s) => s.goal && s.modules.length)).toBe(true)
  })
  it('no repite IDs y cada módulo tiene temas', () => {
    expect(new Set(modules.map((m) => m.id)).size).toBe(modules.length)
    expect(modules.filter((m) => !m.topics).map((m) => m.id)).toEqual([])
  })
  it('la etapa 2 está numerada en el orden de la ruta', () => {
    const ids = stages[2].modules.map((m) => m.id)
    expect(ids).toEqual(ids.map((_, i) => `M2.${i + 1}`))
  })
  it('lee los proyectos y los ubica al final de su etapa', () => {
    const projects = parseProjects(markdown, 11)
    expect(projects.map((p) => p.id)).toEqual([1, 2, 3, 4, 5, 6, 7].map((n) => `PF-${n}`))
    expect([projects[0].stage, projects[1].stage, projects[6].stage]).toEqual([2, 5, 11])
  })
})
