import { indentWithTab } from '@codemirror/commands'
import { python } from '@codemirror/lang-python'
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { keymap } from '@codemirror/view'
import { tags } from '@lezer/highlight'
import { basicSetup, EditorView } from 'codemirror'
import { useEffect, useRef } from 'react'

// Los colores son variables CSS, así el editor cambia con el tema sin recrearse.
const highlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.operatorKeyword], color: 'var(--code-keyword)' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--code-string)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--code-number)' },
  { tag: tags.comment, color: 'var(--code-comment)', fontStyle: 'italic' },
  {
    tag: [tags.function(tags.variableName), tags.definition(tags.variableName)],
    color: 'var(--code-function)',
  },
])

interface Props {
  initial: string
  onChange: (code: string) => void
  onRun: () => void
  label: string
}

/** El contenido inicial se lee una vez; para reiniciarlo se cambia la `key`. */
export default function CodeMirrorEditor({ initial, onChange, onRun, label }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const callbacks = useRef({ onChange, onRun })
  useEffect(() => {
    callbacks.current = { onChange, onRun }
  })
  useEffect(() => {
    const view = new EditorView({
      doc: initial,
      parent: host.current!,
      extensions: [
        keymap.of([
          { key: 'Mod-Enter', run: () => (callbacks.current.onRun(), true) },
          // Tab indenta; Escape seguido de Tab sale del editor (accesibilidad).
          indentWithTab,
        ]),
        basicSetup,
        python(),
        // Sin desplazamiento lateral: en columnas angostas y en el celular las líneas largas se ajustan.
        EditorView.lineWrapping,
        indentUnit.of('    '),
        syntaxHighlighting(highlight),
        EditorView.contentAttributes.of({ 'aria-label': label }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) callbacks.current.onChange(u.state.doc.toString())
        }),
      ],
    })
    return () => view.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <div className="editor" ref={host} />
}
