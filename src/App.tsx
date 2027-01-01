import { useEffect, useState } from 'react'
import { DiagnosticPage } from './features/DiagnosticPage'
import { LabPage } from './features/LabPage'
import { MapPage } from './features/MapPage'
import { ModulePage } from './features/ModulePage'
import { ProgressPage } from './features/ProgressPage'
import { ReviewPage } from './features/ReviewPage'
import { readPref, writePref } from './lib/prefs'
import { isDue } from './lib/progress'
import { href, useRoute } from './lib/router'
import { useStore } from './lib/store'
import { SaveNotice } from './ui/SaveNotice'

export function App() {
  const route = useRoute()
  const [page = '', a, b, c] = route
  const { states, blocked } = useStore()
  const [theme, setTheme] = useState(() => readPref('theme', 'dark'))
  const due = [...states.values()].filter((s) => isDue(s, Date.now())).length

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Al cambiar de pantalla o de parte de una lección se vuelve arriba;
  // moverse entre ejercicios no salta.
  const lessonPart = b === 'leccion' ? c : undefined
  useEffect(() => {
    scrollTo(0, 0)
  }, [page, a, b, lessonPart])

  const links = [
    ['', 'Ruta'],
    ['repaso', due ? `Repaso (${due})` : 'Repaso'],
    ['laboratorio', 'Laboratorio'],
    ['progreso', 'Progreso'],
  ]

  return (
    <>
      <header className="topbar">
        <a className="brand" href={href()}>
          data-path
        </a>
        <nav aria-label="Principal">
          {links.map(([key, label]) => (
            <a
              key={key}
              href={key ? href(key) : href()}
              aria-current={page === key ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => {
            const next = theme === 'dark' ? 'light' : 'dark'
            setTheme(next)
            writePref('theme', next)
          }}
        >
          Tema {theme === 'dark' ? 'claro' : 'oscuro'}
        </button>
      </header>
      <main>
        {blocked && (
          <p className="notice" role="alert">
            Cierra las otras pestañas de data-path para terminar de actualizar tu progreso.
          </p>
        )}
        {page === 'm' ? (
          <ModulePage id={a} tab={b} detail={c} />
        ) : page === 'repaso' ? (
          <ReviewPage />
        ) : page === 'laboratorio' ? (
          <LabPage tool={a} />
        ) : page === 'progreso' ? (
          <ProgressPage />
        ) : page === 'diagnostico' ? (
          <DiagnosticPage key={a} stageNumber={Number(a)} />
        ) : (
          <MapPage />
        )}
      </main>
      <SaveNotice />
    </>
  )
}
