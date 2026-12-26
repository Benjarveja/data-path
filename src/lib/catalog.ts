import markdown from '../../docs/03_CURRICULO.md?raw'
import index from 'virtual:content-index'
import { parseCurriculum, parseProjects } from './curriculum'
import type { Level } from './types'

export const stages = parseCurriculum(markdown)
export const modules = stages.flatMap((s) => s.modules)
export const projects = parseProjects(markdown, stages.length - 1)
/** Módulos y proyectos comparten pantalla: ambos tienen lección, práctica y notas. */
export const moduleById = new Map([...modules, ...projects].map((m) => [m.id, m]))

/** Ejercicios publicados por módulo. Un módulo sin entrada aún no está escrito. */
export const exerciseIds: Record<string, string[]> = index
export const hasContent = (id: string) => (exerciseIds[id]?.length ?? 0) > 0

export const LEVEL_NAMES: Record<Level, string> = {
  T: 'Trainee',
  J: 'Junior',
  SSR: 'Semi-senior',
  SR: 'Senior',
  X: 'Experto',
}
