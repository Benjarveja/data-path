import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useMemo } from 'react'

export function Markdown({ text, className = '' }: { text: string; className?: string }) {
  // Se sanea aunque el contenido sea propio: defensa barata contra descuidos.
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(text, { async: false })), [text])
  return <div className={`markdown ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}

export function Inline({ text }: { text: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parseInline(text, { async: false })), [text])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
