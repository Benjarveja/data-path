import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import { parseCurriculum } from '../src/lib/curriculum'

const modules = new Map(
  parseCurriculum(readFileSync('docs/03_CURRICULO.md', 'utf8'))
    .flatMap((s) => s.modules)
    .map((m) => [m.id, `${m.title} ${m.topics} ${m.practice}`.toLowerCase()]),
)
const { cubiertos, descartados } = parse(readFileSync('tests/cobertura.yaml', 'utf8')) as {
  cubiertos: [tema: string, modulos: string[], palabra: string][]
  descartados: [tema: string, razon: string][]
}

describe('cobertura del currículo', () => {
  it.each(cubiertos)('%s está en el temario', (_, ids, word) => {
    expect(ids.filter((id) => !modules.has(id))).toEqual([])
    expect(ids.some((id) => modules.get(id)!.includes(word.toLowerCase()))).toBe(true)
  })
  it('todo lo descartado tiene una razón', () => {
    expect(descartados.every(([tema, razon]) => tema && razon)).toBe(true)
  })
})
