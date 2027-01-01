import { openDB, type IDBPDatabase } from 'idb'
import { useSyncExternalStore } from 'react'
import type { Attempt, Backup, Note, Report } from './backup'
import { applyAttempt, type ExerciseState } from './progress'
import { renumberData, renumberDrafts } from './renumber'

const STORES = ['exercises', 'notes', 'reports', 'attempts'] as const

/**
 * Se guarda en IndexedDB y se mantiene una copia en memoria para leer sin
 * esperas. Si el navegador no permite guardar (modo privado), la app sigue
 * funcionando y lo avisa.
 */
class Store {
  states = new Map<string, ExerciseState>()
  notes = new Map<string, Note>()
  reports: Report[] = []
  persistent = true
  loaded = false
  /** Otra pestaña con la versión anterior impide actualizar lo guardado. */
  blocked = false
  version = 0
  private db?: IDBPDatabase
  private listeners = new Set<() => void>()

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private changed() {
    this.version++
    this.listeners.forEach((l) => l())
  }

  async init() {
    try {
      let renumbered = false
      this.db = await openDB('data-path', 2, {
        async upgrade(db, oldVersion, _newVersion, tx) {
          if (oldVersion < 1) {
            db.createObjectStore('exercises', { keyPath: 'id' })
            db.createObjectStore('notes', { keyPath: 'moduleId' })
            db.createObjectStore('reports', { keyPath: 'id', autoIncrement: true })
            db.createObjectStore('attempts', { keyPath: 'id', autoIncrement: true })
            return
          }
          // Versión 2: la etapa 2 cambió de números. Todo ocurre en la misma
          // transacción: o se mueve completo o queda como estaba.
          const data = renumberData({
            exercises: await tx.objectStore('exercises').getAll(),
            notes: await tx.objectStore('notes').getAll(),
            reports: await tx.objectStore('reports').getAll(),
            attempts: await tx.objectStore('attempts').getAll(),
          })
          for (const name of STORES) {
            await tx.objectStore(name).clear()
            for (const item of data[name]) await tx.objectStore(name).put(item)
          }
          renumbered = true
        },
        blocked: () => {
          this.blocked = true
          this.changed()
        },
        // Si una versión más nueva necesita actualizar, esta pestaña le deja paso.
        blocking: () => {
          this.db?.close()
          location.reload()
        },
      })
      this.blocked = false
      if (renumbered) renumberDrafts()
      await this.reload()
    } catch {
      this.persistent = false
    }
    this.loaded = true
    this.changed()
  }

  private async reload() {
    const db = this.db!
    this.states = new Map((await db.getAll('exercises')).map((s: ExerciseState) => [s.id, s]))
    this.notes = new Map((await db.getAll('notes')).map((n: Note) => [n.moduleId, n]))
    this.reports = await db.getAll('reports')
  }

  record(exerciseId: string, correct: boolean) {
    const now = Date.now()
    const state = applyAttempt(this.states.get(exerciseId), exerciseId, correct, now)
    this.states.set(exerciseId, state)
    void this.db?.put('exercises', state)
    void this.db?.add('attempts', { exerciseId, correct, at: now } satisfies Attempt)
    this.changed()
  }

  note(moduleId: string): Note {
    return this.notes.get(moduleId) ?? { moduleId, text: '', bookmarked: false }
  }

  saveNote(moduleId: string, patch: Partial<Note>) {
    const note = { ...this.note(moduleId), ...patch }
    this.notes.set(moduleId, note)
    void this.db?.put('notes', note)
    this.changed()
  }

  async addReport(exerciseId: string, text: string) {
    const report: Report = { exerciseId, text, createdAt: Date.now() }
    const id = await this.db?.add('reports', report)
    this.reports = [...this.reports, { ...report, id: id as number | undefined }]
    this.changed()
  }

  async export(): Promise<Backup> {
    return {
      app: 'data-path',
      version: 2,
      exportedAt: new Date().toISOString(),
      exercises: [...this.states.values()],
      notes: [...this.notes.values()],
      reports: this.reports,
      attempts: (await this.db?.getAll('attempts')) ?? [],
    }
  }

  /** Reemplaza todo en una sola transacción: o entra completo o no cambia nada. */
  async replace(backup: Backup) {
    if (!this.db) {
      this.states = new Map(backup.exercises.map((s) => [s.id, s]))
      this.notes = new Map(backup.notes.map((n) => [n.moduleId, n]))
      this.reports = backup.reports
    } else {
      const tx = this.db.transaction([...STORES], 'readwrite')
      for (const name of STORES) {
        await tx.objectStore(name).clear()
        for (const item of backup[name]) await tx.objectStore(name).put(item)
      }
      await tx.done
      await this.reload()
    }
    this.changed()
  }

  reset() {
    return this.replace({
      app: 'data-path',
      version: 2,
      exportedAt: '',
      exercises: [],
      notes: [],
      reports: [],
      attempts: [],
    })
  }
}

export const store = new Store()

/** Vuelve a dibujar el componente cuando cambia el progreso. */
export function useStore() {
  useSyncExternalStore(store.subscribe, () => store.version)
  return store
}
