import type { TerminalCheck } from '../../lib/types'
import { resolvePath } from './fs'
import type { Shell } from './shell'

export interface CheckResult {
  label: string
  passed: boolean
}

function describe(c: TerminalCheck): string {
  switch (c.kind) {
    case 'file':
      return `El archivo ${c.path} existe con el contenido pedido`
    case 'dir':
      return `Existe la carpeta ${c.path}`
    case 'missing':
      return `Ya no existe ${c.path}`
    case 'cwd':
      return `Estás en ${c.path}`
    case 'output':
      return 'Mostraste el resultado pedido en pantalla'
    case 'used':
      return `Usaste el comando ${c.command}`
  }
}

/** Se revisa el estado final, no el texto exacto: hay muchas formas correctas de llegar. */
function passes(shell: Shell, c: TerminalCheck): boolean {
  // No depende de dónde haya quedado parado el alumno al pulsar "Comprobar".
  const abs = (path: string) => resolvePath(path, shell.start, shell.home)
  switch (c.kind) {
    case 'file': {
      const node = shell.fs.get(abs(c.path))
      if (node?.type !== 'file') return false
      if (c.equals !== undefined && node.content.trimEnd() !== c.equals.trimEnd()) return false
      return c.contains === undefined || node.content.includes(c.contains)
    }
    case 'dir':
      return shell.fs.get(abs(c.path))?.type === 'dir'
    case 'missing':
      return !shell.fs.get(abs(c.path))
    case 'cwd':
      return shell.cwd === abs(c.path)
    case 'output':
      return shell.outputs.includes(c.equals.trim())
    case 'used':
      return shell.used.has(c.command)
  }
}

export const runChecks = (shell: Shell, checks: TerminalCheck[]): CheckResult[] =>
  checks.map((c) => ({ label: c.label ?? describe(c), passed: passes(shell, c) }))
