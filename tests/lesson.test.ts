import { describe, expect, it } from 'vitest'
import { CLOSING_TITLE, exercisesIn, segmentPart, splitLesson } from '../src/lib/lesson'
import { markdown } from '../src/lib/markdown'

const lesson = [
  '## Qué vas a lograr',
  'Algo.',
  '## 1. Listas',
  '```python',
  'print(1)',
  '```',
  '<!-- ejercicio M9.9-01 -->',
  '## 2. Tuplas',
  '```text',
  '## 9. esto es texto, no un título',
  '```',
  '## Errores comunes',
  'Uno.',
  '## Para profundizar',
].join('\n')

describe('lecciones por partes', () => {
  it('separa introducción, partes numeradas y cierre', () => {
    expect(splitLesson(lesson).map((p) => p.title)).toEqual([
      'Introducción',
      '1. Listas',
      '2. Tuplas',
      CLOSING_TITLE,
    ])
    expect(splitLesson(lesson).at(-1)!.body).toContain('## Para profundizar')
  })
  it('deja en una sola página una lección sin títulos numerados', () => {
    const old = '## Qué vas a lograr\n\n## Errores comunes'
    expect(splitLesson(old)).toEqual([{ title: '', body: old }])
  })
  it('distingue texto, ejemplos de Python y ejercicios', () => {
    const [, first] = splitLesson(lesson)
    expect(segmentPart(first.body)).toEqual([
      { kind: 'text', text: '## 1. Listas' },
      { kind: 'python', code: 'print(1)' },
      { kind: 'exercise', id: 'M9.9-01' },
    ])
    expect(exercisesIn(first.body)).toEqual(['M9.9-01'])
  })
  it('entrega los archivos de ejemplo a los ejemplos que vienen después', () => {
    const body = [
      '```python',
      'print(1)',
      '```',
      '```python archivo=banco/rut.py',
      'DV = "K"',
      '```',
      '```python',
      'from banco import rut',
      '```',
    ].join('\n')
    expect(segmentPart(body)).toEqual([
      { kind: 'python', code: 'print(1)' },
      { kind: 'file', name: 'banco/rut.py', content: 'DV = "K"' },
      { kind: 'python', code: 'from banco import rut', files: { 'banco/rut.py': 'DV = "K"' } },
    ])
  })
  it('no corta lo que está dentro de un desplegable ni otros lenguajes', () => {
    const body = '<details>\n\n```python\nx = 1\n```\n\n</details>\n\n```bash\nls\n```'
    expect(segmentPart(body)).toEqual([{ kind: 'text', text: body }])
  })
})

it('los diagramas no se parten en varias líneas en el celular', () => {
  const html = markdown.parse('```text\n┌──┐\n│<a>│\n└──┘\n```', { async: false })
  expect(html).toContain('<pre class="diagram" tabindex="0">')
  expect(html).toContain('&lt;a&gt;')
  expect(markdown.parse('```\nx = 1\n```', { async: false })).not.toContain('diagram')
})
