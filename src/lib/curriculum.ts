import type { Level, ModuleInfo, StageInfo } from './types'

const STAGE = /^## Etapa (\d+) · (.+)$/
const MODULE = /^### (M\d+\.\d+) (.+?) `\[(T|J|SSR|SR|X)\]`$/

/**
 * Convierte docs/03_CURRICULO.md en datos. Se usa el mismo documento que se
 * edita a mano para que el mapa de la app y el plan nunca se contradigan.
 */
export function parseCurriculum(markdown: string): StageInfo[] {
  const stages: StageInfo[] = []
  let stage: StageInfo | undefined
  for (const line of markdown.split(/\r?\n/)) {
    const s = STAGE.exec(line)
    if (s) {
      stage = { number: Number(s[1]), title: s[2], goal: '', modules: [] }
      stages.push(stage)
      continue
    }
    if (line.startsWith('## ')) stage = undefined
    if (!stage) continue
    const m = MODULE.exec(line)
    if (m) {
      const [, id, title, level] = m
      stage.modules.push({
        id,
        title,
        level: level as Level,
        stage: stage.number,
        topics: '',
        practice: '',
      })
      continue
    }
    const current = stage.modules.at(-1)
    if (line.startsWith('Al terminar:')) stage.goal = line.slice('Al terminar:'.length).trim()
    else if (current && line.startsWith('- Temas:')) current.topics = line.slice(8).trim()
    else if (current && line.startsWith('- Práctica:')) current.practice = line.slice(11).trim()
  }
  return stages
}

/** Filas de la tabla de proyectos: | PF-1 | T | Título | Requiere | */
const PROJECT = /^\| (PF-\d+) \| (T|J|SSR|SR|X) \| (.+?) \| (.+?) \|$/

/** Cada proyecto se muestra al final de la última etapa que exige ("Etapas 0 a 2" → 2). */
export function parseProjects(markdown: string, lastStage: number): ModuleInfo[] {
  return markdown.split(/\r?\n/).flatMap((line) => {
    const row = PROJECT.exec(line)
    if (!row) return []
    const [, id, level, title, requires] = row
    const stage = Number(requires.match(/\d+/g)?.at(-1) ?? lastStage)
    return { id, title, level: level as Level, stage, topics: requires, practice: 'Proyecto' }
  })
}
