import { describe, expect, it } from 'vitest'
import { handle, parseRawRequest } from '../src/engines/http/api'
import { attemptsToCsv, parseBackup } from '../src/lib/backup'
import { checkAnswer, checkDrill, drillQuestion, parseNumber, shuffle } from '../src/lib/checkers'
import { applyAttempt, DAY } from '../src/lib/progress'
import type { DrillKind } from '../src/lib/types'

describe('correctores', () => {
  it('entiende números escritos como en Chile', () => {
    expect(parseNumber('1.234,5')).toBe(1234.5)
    expect(parseNumber('2.000')).toBe(2000)
    expect(parseNumber('0.5')).toBe(0.5)
    expect(parseNumber('hola')).toBeNaN()
  })
  it('ignora tildes y mayúsculas en texto', () => {
    const e = { id: 'x', prompt: 'p', explanation: 'e', type: 'text', accept: ['Núcleo'] } as const
    expect(checkAnswer({ ...e, accept: [...e.accept] }, { type: 'text', value: '  nucleo ' })).toBe(
      true,
    )
  })
  it('las series generan preguntas con respuesta correcta', () => {
    const kinds: DrillKind[] = [
      'bin-dec',
      'dec-bin',
      'hex-dec',
      'dec-hex',
      'units',
      'logic',
      'percent',
    ]
    for (const kind of kinds)
      for (let i = 0; i < 200; i++) {
        const q = drillQuestion(kind)
        expect(q.question).toBeTruthy()
        expect(checkDrill(q, q.answer)).toBe(true)
        expect(checkDrill(q, q.answer + '1')).toBe(false)
      }
  })
  it('nunca entrega una lista ya ordenada', () => {
    for (let i = 0; i < 100; i++) expect(shuffle([1, 2, 3])).not.toEqual([1, 2, 3])
  })
})

describe('repaso espaciado', () => {
  it('sube de caja solo cuando tocaba repasar y vuelve a cero al fallar', () => {
    let s = applyAttempt(undefined, 'a', true, 0)
    expect([s.box, s.due]).toEqual([1, DAY])
    s = applyAttempt(s, 'a', true, 10)
    expect([s.box, s.due]).toEqual([1, DAY])
    s = applyAttempt(s, 'a', true, DAY)
    expect([s.box, s.due]).toEqual([2, 4 * DAY])
    s = applyAttempt(s, 'a', false, 4 * DAY)
    expect([s.box, s.solved, s.fails]).toEqual([0, true, 1])
  })
})

describe('respaldo', () => {
  const backup = {
    app: 'data-path',
    version: 1,
    exportedAt: '',
    exercises: [],
    notes: [],
    reports: [],
    attempts: [],
  }
  it('acepta un respaldo válido y rechaza lo demás', () => {
    expect(parseBackup(JSON.stringify(backup)).app).toBe('data-path')
    expect(() => parseBackup('{')).toThrow('JSON')
    expect(() => parseBackup('{}')).toThrow('no es un respaldo')
    expect(() => parseBackup(JSON.stringify({ ...backup, notes: 1 }))).toThrow('dañado')
  })
  it('exporta intentos a CSV', () => {
    expect(attemptsToCsv([{ exerciseId: 'M0.1-01', correct: true, at: 0 }])).toBe(
      'exercise_id,attempted_at,correct\nM0.1-01,1970-01-01T00:00:00.000Z,true\n',
    )
  })
})

describe('API simulada', () => {
  const run = (raw: string) => handle(parseRawRequest(raw)).status
  it('responde con los códigos correctos', () => {
    expect(run('GET /clientes/1')).toBe(200)
    expect(run('GET /clientes/99')).toBe(404)
    expect(run('GET /nada')).toBe(404)
    expect(run('PUT /clientes')).toBe(405)
    expect(run('DELETE /clientes/1')).toBe(401)
    expect(run('DELETE /clientes/1\nAuthorization: Bearer banco-123')).toBe(204)
    expect(run('POST /clientes\nAuthorization: Bearer banco-123\n\n{}')).toBe(415)
    expect(
      run(
        'POST /clientes\nAuthorization: Bearer banco-123\nContent-Type: application/json\n\n{mal',
      ),
    ).toBe(400)
  })
})
