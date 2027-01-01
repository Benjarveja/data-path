import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseBackup } from '../src/lib/backup'
import { parseCurriculum } from '../src/lib/curriculum'
import { renumber, renumberDrafts } from '../src/lib/renumber'

const stage2 = parseCurriculum(readFileSync('docs/03_CURRICULO.md', 'utf8'))[2].modules
const title = (id: string) => stage2.find((m) => m.id === id)?.title

/** Un localStorage mínimo en memoria. */
function fakeStorage(initial: Record<string, string>) {
  const data = new Map(Object.entries(initial))
  const storage = {
    get length() {
      return data.size
    },
    key: (i: number) => [...data.keys()][i] ?? null,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  } as Storage
  return { storage, data }
}

describe('renumeración de la etapa 2', () => {
  it('cada número antiguo lleva a uno distinto, dentro de la etapa', () => {
    const ids = stage2.map((m) => m.id)
    expect(ids.map(renumber).sort()).toEqual([...ids].sort())
  })

  it('el número nuevo es el del mismo módulo', () => {
    expect(title(renumber('M2.4'))).toBe('Funciones y módulos')
    expect(title(renumber('M2.24'))).toBe('Herramientas de Python del día a día')
    expect(title(renumber('M2.5'))).toBe('Errores y depuración')
    expect(title(renumber('M2.18'))).toBe('Python y bases de datos')
    expect(title(renumber('M2.17'))).toBe('Otros lenguajes del oficio')
  })

  it('traduce ejercicios y deja igual lo que no es de la etapa 2', () => {
    expect(renumber('M2.10-03')).toBe('M2.11-03')
    expect(renumber('M1.5-01')).toBe('M1.5-01')
    expect(renumber('PF-1-02')).toBe('PF-1-02')
  })

  it('mueve los borradores aunque dos módulos intercambien números', () => {
    const { storage, data } = fakeStorage({
      'data-path:draft:M2.5-01': 'errores',
      'data-path:draft:M2.6-01': 'archivos',
      'data-path:theme': 'dark',
    })
    renumberDrafts(storage)
    expect(Object.fromEntries(data)).toEqual({
      'data-path:draft:M2.6-01': 'errores',
      'data-path:draft:M2.7-01': 'archivos',
      'data-path:theme': 'dark',
    })
  })

  const progress = {
    app: 'data-path',
    exportedAt: '',
    exercises: [{ id: 'M2.5-01', due: 0 }],
    notes: [{ moduleId: 'M2.6', text: 'archivos', bookmarked: true }],
    reports: [{ exerciseId: 'M2.19-02', text: 'x', createdAt: 0 }],
    attempts: [{ exerciseId: 'M2.5-01', correct: true, at: 0 }],
  }

  it('un respaldo antiguo se importa con los números nuevos', () => {
    const backup = parseBackup(JSON.stringify({ ...progress, version: 1 }))
    expect(backup.version).toBe(2)
    expect(backup.exercises[0].id).toBe('M2.6-01')
    expect(backup.notes[0]).toEqual({ moduleId: 'M2.7', text: 'archivos', bookmarked: true })
    expect(backup.reports[0].exerciseId).toBe('M2.13-02')
    expect(backup.attempts[0].exerciseId).toBe('M2.6-01')
  })

  it('un respaldo nuevo no se vuelve a traducir', () => {
    const backup = parseBackup(JSON.stringify({ ...progress, version: 2 }))
    expect(backup.exercises[0].id).toBe('M2.5-01')
  })
})
