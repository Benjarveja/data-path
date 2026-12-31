import { Marked } from 'marked'

/** Diagramas hechos con caracteres: si una línea se parte, dejan de entenderse. */
const DIAGRAM = /[\u2500-\u257f▲►▼◄]/

const escapeHtml = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export const markdown = new Marked({
  renderer: {
    // Devolver false deja el bloque como lo haría marked: el código normal sigue
    // ajustándose al ancho del celular. El diagrama se desplaza de lado, y por eso
    // necesita tabindex: así también se puede desplazar con el teclado.
    code: ({ text }) =>
      DIAGRAM.test(text) &&
      `<pre class="diagram" tabindex="0"><code>${escapeHtml(text)}\n</code></pre>\n`,
  },
})
