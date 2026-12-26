import { useState } from 'react'
import { exerciseIds, moduleById, projects, stages } from '../lib/catalog'
import { attemptsToCsv, parseBackup } from '../lib/backup'
import { moduleOf } from '../lib/content'
import { download } from '../lib/download'
import { solvedCount } from '../lib/progress'
import { readPref, writePref } from '../lib/prefs'
import { href } from '../lib/router'
import { store, useStore } from '../lib/store'

export function ProgressPage() {
  const { states, notes, reports, persistent } = useStore()
  const [message, setMessage] = useState('')
  const [scale, setScale] = useState(() => readPref('scale', '100'))
  const all = Object.values(exerciseIds).flat()
  const mistakes = [...states.values()].filter((s) => !s.lastCorrect)
  const marked = [...notes.values()].filter((n) => n.bookmarked || n.text.trim())

  return (
    <>
      <h1>Progreso</h1>
      {!persistent && (
        <p className="notice bad">
          Este navegador no permite guardar. Exporta tu progreso antes de cerrar.
        </p>
      )}
      <p>
        Has resuelto {solvedCount(all, states)} de {all.length} ejercicios publicados.
      </p>
      <table>
        <thead>
          <tr>
            <th>Etapa</th>
            <th>Resueltos</th>
            <th>Avance</th>
          </tr>
        </thead>
        <tbody>
          {stages.map((s) => {
            const ids = [...s.modules, ...projects.filter((p) => p.stage === s.number)].flatMap(
              (m) => exerciseIds[m.id] ?? [],
            )
            const done = solvedCount(ids, states)
            return (
              <tr key={s.number}>
                <td>
                  {s.number}. {s.title}
                </td>
                <td>{ids.length ? `${done} de ${ids.length}` : 'En preparación'}</td>
                <td>
                  {ids.length > 0 && (
                    <progress value={done} max={ids.length} aria-label={s.title} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <h2>Mis errores</h2>
      {mistakes.length === 0 ? (
        <p>Aquí aparecerán los ejercicios que te fallen, para reforzarlos.</p>
      ) : (
        <ul>
          {[...new Set(mistakes.map((s) => moduleOf(s.id)))].map((id) => (
            <li key={id}>
              <strong>{moduleById.get(id)?.title}</strong>:{' '}
              <a href={href('m', id)}>repasar la lección</a>
              <ul>
                {mistakes
                  .filter((s) => moduleOf(s.id) === id)
                  .map((s) => (
                    <li key={s.id}>
                      <a href={href('m', id, 'practica', s.id)}>
                        Ejercicio {Number(s.id.split('-').pop())}
                      </a>{' '}
                      ({s.fails} {s.fails === 1 ? 'fallo' : 'fallos'})
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      )}

      <h2>Marcadores y notas</h2>
      {marked.length === 0 ? (
        <p>Marca un módulo o escribe una nota y aparecerá aquí.</p>
      ) : (
        <ul>
          {marked.map((n) => (
            <li key={n.moduleId}>
              <a href={href('m', n.moduleId, 'notas')}>{moduleById.get(n.moduleId)?.title}</a>
              {n.bookmarked && ' ★'}
            </li>
          ))}
        </ul>
      )}

      {reports.length > 0 && (
        <>
          <h2>Errores de contenido reportados</h2>
          <ul>
            {reports.map((r, i) => (
              <li key={r.id ?? i}>
                {r.exerciseId}: {r.text}
              </li>
            ))}
          </ul>
          <button
            onClick={() =>
              download(
                'reportes.txt',
                reports.map((r) => `${r.exerciseId}: ${r.text}`).join('\n'),
                'text/plain',
              )
            }
          >
            Descargar reportes
          </button>
        </>
      )}

      <h2>Respaldo</h2>
      <p>Tu progreso vive solo en este navegador. Exporta un respaldo de vez en cuando.</p>
      <div className="actions">
        <button
          onClick={async () => {
            const backup = await store.export()
            download(
              `data-path-${backup.exportedAt.slice(0, 10)}.json`,
              JSON.stringify(backup, null, 2),
              'application/json',
            )
          }}
        >
          Exportar progreso
        </button>
        <button
          onClick={async () =>
            download('intentos.csv', attemptsToCsv((await store.export()).attempts), 'text/csv')
          }
        >
          Descargar intentos (CSV)
        </button>
        <label className="button">
          Importar respaldo
          <input
            type="file"
            accept="application/json"
            className="visually-hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (!file) return
              try {
                const backup = parseBackup(await file.text())
                if (!confirm('Esto reemplaza el progreso actual. ¿Continuar?')) return
                await store.replace(backup)
                setMessage('Respaldo importado.')
              } catch (error) {
                setMessage((error as Error).message)
              }
            }}
          />
        </label>
        <button
          onClick={() => {
            if (confirm('¿Borrar todo tu progreso y tus notas? No se puede deshacer.'))
              void store.reset()
          }}
        >
          Borrar progreso
        </button>
      </div>
      <p role="status">{message}</p>

      <h2>Tamaño del texto</h2>
      <select
        aria-label="Tamaño del texto"
        value={scale}
        onChange={(e) => {
          setScale(e.target.value)
          writePref('scale', e.target.value)
          document.documentElement.style.fontSize = `${e.target.value}%`
        }}
      >
        <option value="90">Pequeño</option>
        <option value="100">Normal</option>
        <option value="115">Grande</option>
        <option value="130">Muy grande</option>
      </select>
    </>
  )
}
