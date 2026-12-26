import { useState } from 'react'
import { exerciseIds, hasContent, LEVEL_NAMES, modules, projects, stages } from '../lib/catalog'
import { solvedCount } from '../lib/progress'
import { readPref, writePref } from '../lib/prefs'
import { href } from '../lib/router'
import { useStore } from '../lib/store'
import type { Level, ModuleInfo, StageInfo } from '../lib/types'

export function useModuleStatus() {
  const { states, notes } = useStore()
  return (id: string) => {
    const ids = exerciseIds[id] ?? []
    const solved = solvedCount(ids, states)
    const done = ids.length > 0 && solved === ids.length
    return { total: ids.length, solved, done, validated: !!notes.get(id)?.validated }
  }
}

export function MapPage() {
  const status = useModuleStatus()
  const { loaded } = useStore()
  const [level, setLevel] = useState(() => readPref('level', ''))

  const next = modules.find(
    (m) => hasContent(m.id) && !status(m.id).done && !status(m.id).validated,
  )
  const written = modules.filter((m) => hasContent(m.id)).length
  const started = modules.some((m) => status(m.id).solved > 0)

  return (
    <>
      <section className="intro">
        <h1>Tu ruta de ingeniería de datos</h1>
        <p>
          {modules.length} módulos, desde qué es un computador hasta diseñar una plataforma de
          datos. Hoy hay {written} con lección y práctica; el resto se está escribiendo.
        </p>
        {loaded && next && (
          <a className="button primary" href={href('m', next.id)}>
            {started ? 'Continuar' : 'Empezar'}: {next.title}
          </a>
        )}
      </section>

      <div className="filters" role="group" aria-label="Filtrar por nivel">
        {['', ...Object.keys(LEVEL_NAMES)].map((l) => (
          <button
            key={l}
            aria-pressed={level === l}
            onClick={() => {
              setLevel(l)
              writePref('level', l)
            }}
          >
            {l ? LEVEL_NAMES[l as Level] : 'Todos los niveles'}
          </button>
        ))}
      </div>

      <ol className="pipeline">
        {stages.map((stage) => (
          <Stage
            key={stage.number}
            stage={stage}
            level={level}
            open={next?.stage === stage.number}
          />
        ))}
      </ol>
    </>
  )
}

function Stage({ stage, level, open }: { stage: StageInfo; level: string; open: boolean }) {
  const status = useModuleStatus()
  const shown = (m: ModuleInfo) => !level || m.level === level
  const list = stage.modules.filter(shown)
  const closing = projects.filter((p) => p.stage === stage.number && hasContent(p.id) && shown(p))
  const done = stage.modules.filter((m) => status(m.id).done || status(m.id).validated).length
  const percent = Math.round((100 * done) / stage.modules.length)
  if (!list.length && !closing.length) return null
  const testable = stage.modules.some((m) => hasContent(m.id))
  return (
    <li className="stage">
      <span
        className="node"
        style={{ '--fill': `${percent}%` } as React.CSSProperties}
        aria-hidden
      />
      <details open={open || !!level}>
        <summary>
          <h2>
            Etapa {stage.number}. {stage.title}
          </h2>
          <span className="count">
            {done} de {stage.modules.length}
          </span>
        </summary>
        <p className="muted">Al terminar: {stage.goal}</p>
        {testable && (
          <p>
            <a href={href('diagnostico', String(stage.number))}>¿Ya lo sabes? Haz el diagnóstico</a>
          </p>
        )}
        <ul className="modules">
          {[...list, ...closing].map((m) => (
            <ModuleRow key={m.id} module={m} />
          ))}
        </ul>
      </details>
    </li>
  )
}

function ModuleRow({ module: m }: { module: ModuleInfo }) {
  const { done, solved, total, validated } = useModuleStatus()(m.id)
  const state = done
    ? 'Completado'
    : validated
      ? 'Convalidado'
      : total
        ? `${solved}/${total}`
        : 'En preparación'
  return (
    <li>
      <a href={href('m', m.id)} className={total ? '' : 'pending'}>
        <span className="module-id">{m.id}</span>
        <span className="module-title">{m.title}</span>
        <span className={`level level-${m.level}`} title={LEVEL_NAMES[m.level]}>
          {m.level}
        </span>
        <span className={done || validated ? 'state good-text' : 'state'}>{state}</span>
      </a>
    </li>
  )
}
