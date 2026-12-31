import DOMPurify from 'dompurify'
import { useMemo } from 'react'
import { markdown } from '../lib/markdown'

export function Markdown({ text, className = '' }: { text: string; className?: string }) {
  // Se sanea aunque el contenido sea propio: defensa barata contra descuidos.
  const html = useMemo(() => DOMPurify.sanitize(markdown.parse(text, { async: false })), [text])
  return <div className={`markdown ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}

export function Inline({ text }: { text: string }) {
  const html = useMemo(() => DOMPurify.sanitize(markdown.parseInline(text, { async: false })), [text])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
