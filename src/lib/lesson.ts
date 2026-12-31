/**
 * Formato de las lecciones. Son funciones puras: la app y las pruebas leen la
 * lección exactamente igual, así lo que se prueba es lo que se ve.
 *
 * Una lección "por partes" usa títulos numerados ("## 1. Listas") y marcas de
 * ejercicio (<!-- ejercicio M2.3-07 -->). Una lección sin títulos numerados se
 * muestra en una sola página, como siempre.
 */
export interface LessonPart {
  title: string
  body: string
}

export type Segment =
  | { kind: 'text'; text: string }
  | { kind: 'python'; code: string; files?: Record<string, string> }
  | { kind: 'file'; name: string; content: string }
  | { kind: 'exercise'; id: string }

const NUMBERED = /^## (\d+\. .+)$/
const MARKER = /^<!-- ejercicio (\S+) -->$/
const FENCE = /^\s*(`{3,}|~{3,})/
/** "```python archivo=banco/rut.py": un archivo que los ejemplos siguientes pueden usar. */
const FILE = /^```\w+ archivo=(\S+)$/

export const CLOSING_TITLE = 'Cierre y repaso'

/** Divide en introducción, una parte por título numerado y cierre. */
export function splitLesson(markdown: string): LessonPart[] {
  const parts: LessonPart[] = []
  let title = 'Introducción'
  let body: string[] = []
  let fence = ''
  let state: 'intro' | 'numbered' | 'closing' = 'intro'
  const cut = (next: string) => {
    parts.push({ title, body: body.join('\n').trim() })
    title = next
    body = []
  }
  for (const line of markdown.split(/\r?\n/)) {
    if (fence) {
      // Un "## 1." dentro de un bloque de código es texto, no un título.
      if (line.trim() === fence) fence = ''
    } else {
      const open = FENCE.exec(line)
      const numbered = NUMBERED.exec(line)
      if (open) fence = open[1]
      else if (numbered && state !== 'closing') {
        cut(numbered[1])
        state = 'numbered'
      } else if (state === 'numbered' && line.startsWith('## ')) {
        cut(CLOSING_TITLE)
        state = 'closing'
      }
    }
    body.push(line)
  }
  cut('')
  return state === 'intro' ? [{ title: '', body: markdown }] : parts
}

/**
 * Separa lo que la app dibuja distinto: texto, ejemplos de Python (ejecutables),
 * archivos de ejemplo y ejercicios. Un archivo queda disponible para los ejemplos
 * que vienen después en la misma parte. Lo que está dentro de <details> se deja
 * como texto, porque cortarlo rompería el desplegable.
 */
export function segmentPart(body: string): Segment[] {
  const segments: Segment[] = []
  let text: string[] = []
  // Bloque que se está leyendo: un ejemplo o, si tiene nombre, un archivo.
  let block: { name?: string; open: string; lines: string[] } | undefined
  const files: Record<string, string> = {}
  let fence = ''
  let details = 0
  const flush = () => {
    const joined = text.join('\n').trim()
    if (joined) segments.push({ kind: 'text', text: joined })
    text = []
  }
  for (const line of body.split(/\r?\n/)) {
    if (block) {
      if (line.trimEnd() !== '```') block.lines.push(line)
      else {
        const content = block.lines.join('\n')
        if (block.name) {
          files[block.name] = content
          segments.push({ kind: 'file', name: block.name, content })
        } else {
          const own = Object.keys(files).length ? { files: { ...files } } : {}
          segments.push({ kind: 'python', code: content, ...own })
        }
        block = undefined
      }
      continue
    }
    if (fence) {
      text.push(line)
      if (line.trim() === fence) fence = ''
      continue
    }
    const open = FENCE.exec(line)
    if (open) {
      const name = FILE.exec(line.trimEnd())?.[1]
      if (!details && (name || line.trimEnd() === '```python')) {
        flush()
        block = { name, open: line, lines: [] }
      } else {
        fence = open[1]
        text.push(line)
      }
      continue
    }
    const marker = MARKER.exec(line.trim())
    if (marker && !details) {
      flush()
      segments.push({ kind: 'exercise', id: marker[1] })
      continue
    }
    details += line.split('<details').length - line.split('</details>').length
    text.push(line)
  }
  if (block) text.push(block.open, ...block.lines)
  flush()
  return segments
}

export const exercisesIn = (body: string): string[] =>
  segmentPart(body).flatMap((s) => (s.kind === 'exercise' ? [s.id] : []))
