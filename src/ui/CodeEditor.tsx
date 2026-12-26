import { lazy, Suspense, type ComponentProps } from 'react'

// El editor pesa bastante: se descarga solo cuando se abre algo que lo usa.
const Editor = lazy(() => import('./CodeMirrorEditor'))

export function CodeEditor(props: ComponentProps<typeof Editor>) {
  return (
    <Suspense fallback={<p>Cargando el editor…</p>}>
      <Editor {...props} />
    </Suspense>
  )
}
