import { baseName, FsError, joinPath, NOT_FOUND, type FsNode } from './fs'
import type { Shell } from './shell'

export interface Input {
  args: string[]
  /** Texto que llega por una tubería o por "<". null si no llega nada. */
  stdin: string | null
  /** La salida va a otro comando o a un archivo, no a la pantalla. */
  piped: boolean
}
export interface Result {
  out: string
  err: string
  code: number
}
export interface CommandDef {
  usage: string
  help: string
  run: (shell: Shell, input: Input) => Result
}

const ok = (out = ''): Result => ({ out, err: '', code: 0 })
const fail = (err: string, code = 1): Result => ({ out: '', err, code })
const lines = (text: string) => (text === '' ? [] : text.replace(/\n$/, '').split('\n'))
const unlines = (list: string[]) => list.map((l) => l + '\n').join('')

class UsageError extends Error {}

/** Separa opciones (-la, -n 3) de los demás argumentos. */
function options(name: string, args: string[], flags: string, withValue = '') {
  const set = new Set<string>()
  const values = new Map<string, string>()
  const rest: string[] = []
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--') {
      rest.push(...args.slice(i + 1))
      break
    }
    if (a.length < 2 || !a.startsWith('-')) {
      rest.push(a)
      continue
    }
    for (let j = 1; j < a.length; j++) {
      const f = a[j]
      if (withValue.includes(f)) {
        const value = a.slice(j + 1) || args[++i]
        if (value === undefined) throw new UsageError(`${name}: la opción -${f} necesita un valor`)
        values.set(f, value)
        break
      }
      if (!flags.includes(f)) throw new UsageError(`${name}: opción no válida -${f}`)
      set.add(f)
    }
  }
  return { flags: set, values, rest }
}

/** Lee los archivos indicados o, si no hay ninguno, la entrada de la tubería. */
function sources(shell: Shell, name: string, files: string[], stdin: string | null) {
  const texts: { name: string; text: string }[] = []
  const errors: string[] = []
  if (!files.length) {
    if (stdin === null) throw new UsageError(`${name}: indica un archivo o usa una tubería (|)`)
    texts.push({ name: '', text: stdin })
  }
  for (const f of files) {
    try {
      texts.push({ name: f, text: shell.fs.read(shell.resolve(f)) })
    } catch (e) {
      errors.push(`${name}: ${f}: ${(e as Error).message}`)
    }
  }
  return { texts, err: errors.join('\n') }
}

/** Ejecuta una acción por cada argumento y junta los errores, como las shells reales. */
function each(name: string, items: string[], action: (item: string) => void): Result {
  const errors: string[] = []
  for (const item of items) {
    try {
      action(item)
    } catch (e) {
      if (!(e instanceof FsError)) throw e
      errors.push(`${name}: ${item}: ${e.message}`)
    }
  }
  return errors.length ? fail(errors.join('\n')) : ok()
}

function transfer(shell: Shell, name: 'cp' | 'mv', args: string[]): Result {
  const { flags, rest } = options(name, args, name === 'cp' ? 'rR' : 'f')
  if (rest.length < 2) return fail(`${name}: faltan argumentos. Uso: ${name} origen destino`)
  const dest = rest.pop()!
  const destAbs = shell.resolve(dest)
  const destIsDir = shell.fs.get(destAbs)?.type === 'dir'
  if (rest.length > 1 && !destIsDir) return fail(`${name}: '${dest}' no es un directorio`)
  return each(name, rest, (src) => {
    const from = shell.resolve(src)
    const node = shell.fs.get(from)
    if (!node) throw new FsError(NOT_FOUND)
    if (name === 'cp' && node.type === 'dir' && !flags.has('r') && !flags.has('R'))
      throw new FsError('es un directorio (usa cp -r)')
    const to = destIsDir ? joinPath(destAbs, baseName(from)) : destAbs
    if (to === from) throw new FsError('origen y destino son el mismo')
    if (to.startsWith(from + '/'))
      throw new FsError('no se puede poner un directorio dentro de sí mismo')
    shell.fs.copy(from, to)
    if (name === 'mv') {
      shell.fs.remove(from)
      if (!shell.fs.get(shell.cwd)) shell.cwd = shell.home
    }
  })
}

function headTail(name: 'head' | 'tail'): CommandDef['run'] {
  return (shell, { args, stdin }) => {
    const short = args.map((a) => (/^-\d+$/.test(a) ? `-n${a.slice(1)}` : a))
    const { values, rest } = options(name, short, '', 'n')
    const n = Number(values.get('n') ?? 10)
    if (!Number.isInteger(n) || n < 0) return fail(`${name}: número de líneas no válido`)
    const { texts, err } = sources(shell, name, rest, stdin)
    const out = texts
      .map(({ name: file, text }) => {
        const all = lines(text)
        const part = name === 'head' ? all.slice(0, n) : n ? all.slice(-n) : []
        return (texts.length > 1 ? `==> ${file} <==\n` : '') + unlines(part)
      })
      .join('')
    return { out, err, code: err ? 1 : 0 }
  }
}

function wildcard(pattern: string): RegExp {
  const body = pattern
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '.*')
    .replace(/\?/g, '.')
  return new RegExp(`^${body}$`)
}
export { wildcard }

export const commands: Record<string, CommandDef> = {
  pwd: {
    usage: 'pwd',
    help: 'Muestra en qué carpeta estás.',
    run: (shell) => ok(shell.cwd + '\n'),
  },
  cd: {
    usage: 'cd [carpeta]',
    help: 'Cambia de carpeta. "cd .." sube un nivel, "cd" vuelve a tu carpeta personal.',
    run: (shell, { args }) => {
      const target = args[0] === '-' ? shell.previousCwd : (args[0] ?? shell.home)
      const abs = shell.resolve(target)
      const node = shell.fs.get(abs)
      if (!node) return fail(`cd: ${target}: ${NOT_FOUND}`)
      if (node.type !== 'dir') return fail(`cd: ${target}: No es un directorio`)
      shell.previousCwd = shell.cwd
      shell.cwd = abs
      return ok()
    },
  },
  ls: {
    usage: 'ls [-a] [-l] [-F] [ruta]',
    help: 'Lista el contenido. -a muestra ocultos, -l da detalles, -F marca las carpetas con /.',
    run: (shell, { args, piped }) => {
      const { flags, rest } = options('ls', args, 'alF1h')
      const targets = rest.length ? rest : ['.']
      const blocks: string[] = []
      const errors: string[] = []
      const format = (name: string, node: FsNode) => {
        const label = name + (flags.has('F') && node.type === 'dir' ? '/' : '')
        if (!flags.has('l')) return label
        const size = node.type === 'file' ? new TextEncoder().encode(node.content).length : 4096
        const mode = node.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--'
        return `${mode} ${String(size).padStart(6)} ${label}`
      }
      for (const target of targets) {
        const abs = shell.resolve(target)
        const node = shell.fs.get(abs)
        if (!node) {
          errors.push(`ls: ${target}: ${NOT_FOUND}`)
          continue
        }
        if (node.type === 'file') {
          blocks.push(format(target, node) + '\n')
          continue
        }
        let names = shell.fs.list(abs).filter((n) => flags.has('a') || !n.startsWith('.'))
        if (flags.has('a')) names = ['.', '..', ...names]
        const entries = names.map((n) =>
          format(
            n,
            n === '.' || n === '..' ? { type: 'dir', children: new Map() } : node.children.get(n)!,
          ),
        )
        const oneByLine = piped || flags.has('l') || flags.has('1')
        const body = !entries.length ? '' : oneByLine ? unlines(entries) : entries.join('  ') + '\n'
        blocks.push((targets.length > 1 ? `${target}:\n` : '') + body)
      }
      return { out: blocks.join(''), err: errors.join('\n'), code: errors.length ? 1 : 0 }
    },
  },
  mkdir: {
    usage: 'mkdir [-p] carpeta',
    help: 'Crea carpetas. -p crea también las intermedias.',
    run: (shell, { args }) => {
      const { flags, rest } = options('mkdir', args, 'p')
      if (!rest.length) return fail('mkdir: falta el nombre de la carpeta')
      return each('mkdir', rest, (d) => shell.fs.mkdir(shell.resolve(d), flags.has('p')))
    },
  },
  rmdir: {
    usage: 'rmdir carpeta',
    help: 'Borra carpetas vacías.',
    run: (shell, { args }) =>
      each('rmdir', args, (d) => {
        const abs = shell.resolve(d)
        if (shell.fs.list(abs).length) throw new FsError('El directorio no está vacío')
        shell.fs.remove(abs)
      }),
  },
  touch: {
    usage: 'touch archivo',
    help: 'Crea un archivo vacío si no existe.',
    run: (shell, { args }) => {
      if (!args.length) return fail('touch: falta el nombre del archivo')
      return each('touch', args, (f) => {
        const abs = shell.resolve(f)
        if (!shell.fs.get(abs)) shell.fs.write(abs, '')
      })
    },
  },
  rm: {
    usage: 'rm [-r] [-f] ruta',
    help: 'Borra archivos. -r borra carpetas con su contenido. No hay papelera.',
    run: (shell, { args }) => {
      const { flags, rest } = options('rm', args, 'rRf')
      const recursive = flags.has('r') || flags.has('R')
      if (!rest.length && !flags.has('f')) return fail('rm: falta qué borrar')
      return each('rm', rest, (p) => {
        const abs = shell.resolve(p)
        const node = shell.fs.get(abs)
        if (!node) {
          if (flags.has('f')) return
          throw new FsError(NOT_FOUND)
        }
        if (node.type === 'dir' && !recursive) throw new FsError('es un directorio (usa rm -r)')
        shell.fs.remove(abs)
        if (!shell.fs.get(shell.cwd)) shell.cwd = shell.home
      })
    },
  },
  cp: {
    usage: 'cp [-r] origen destino',
    help: 'Copia archivos (-r para carpetas).',
    run: (shell, { args }) => transfer(shell, 'cp', args),
  },
  mv: {
    usage: 'mv origen destino',
    help: 'Mueve o cambia el nombre.',
    run: (shell, { args }) => transfer(shell, 'mv', args),
  },
  cat: {
    usage: 'cat [-n] archivo...',
    help: 'Muestra el contenido de archivos.',
    run: (shell, { args, stdin }) => {
      const { flags, rest } = options('cat', args, 'n')
      const { texts, err } = sources(shell, 'cat', rest, stdin)
      let out = texts.map((t) => t.text).join('')
      if (flags.has('n'))
        out = unlines(lines(out).map((l, i) => `${String(i + 1).padStart(6)}  ${l}`))
      return { out, err, code: err ? 1 : 0 }
    },
  },
  echo: {
    usage: 'echo [-n] texto',
    help: 'Escribe texto. Con > lo guarda en un archivo.',
    run: (_shell, { args }) => {
      const noNewline = args[0] === '-n'
      return ok((noNewline ? args.slice(1) : args).join(' ') + (noNewline ? '' : '\n'))
    },
  },
  head: {
    usage: 'head [-n N] archivo',
    help: 'Primeras líneas (10 por defecto).',
    run: headTail('head'),
  },
  tail: {
    usage: 'tail [-n N] archivo',
    help: 'Últimas líneas (10 por defecto).',
    run: headTail('tail'),
  },
  grep: {
    usage: 'grep [-i] [-v] [-n] [-c] [-r] patrón [archivo...]',
    help: 'Muestra las líneas que calzan con un patrón. -i ignora mayúsculas, -v invierte, -c cuenta.',
    run: (shell, { args, stdin }) => {
      const { flags, rest } = options('grep', args, 'ivncrEh')
      const [pattern, ...files] = rest
      if (pattern === undefined) return fail('grep: falta el patrón', 2)
      let regex: RegExp
      try {
        regex = new RegExp(pattern, flags.has('i') ? 'i' : '')
      } catch {
        return fail(`grep: patrón no válido: ${pattern}`, 2)
      }
      let list = files
      if (flags.has('r')) list = (files.length ? files : ['.']).flatMap((f) => shell.walkFiles(f))
      const { texts, err } =
        list.length || !flags.has('r')
          ? sources(shell, 'grep', list, stdin)
          : { texts: [], err: '' }
      const prefix = (texts.length > 1 || flags.has('r')) && !flags.has('h')
      let found = 0
      let out = ''
      for (const { name, text } of texts) {
        const matches = lines(text)
          .map((line, i) => ({ line, n: i + 1 }))
          .filter(({ line }) => regex.test(line) !== flags.has('v'))
        found += matches.length
        const head = prefix ? `${name}:` : ''
        if (flags.has('c')) out += `${head}${matches.length}\n`
        else
          out += matches.map((m) => `${head}${flags.has('n') ? m.n + ':' : ''}${m.line}\n`).join('')
      }
      return { out, err, code: err ? 2 : found ? 0 : 1 }
    },
  },
  wc: {
    usage: 'wc [-l] [-w] [-c] [archivo]',
    help: 'Cuenta líneas (-l), palabras (-w) o bytes (-c).',
    run: (shell, { args, stdin }) => {
      const { flags, rest } = options('wc', args, 'lwc')
      const { texts, err } = sources(shell, 'wc', rest, stdin)
      const chosen = ['l', 'w', 'c'].filter((f) => !flags.size || flags.has(f))
      const out = texts
        .map(({ name, text }) => {
          const counts: Record<string, number> = {
            l: text.split('\n').length - 1,
            w: text.split(/\s+/).filter(Boolean).length,
            c: new TextEncoder().encode(text).length,
          }
          const nums = chosen.map((f) => counts[f])
          const body =
            nums.length === 1 ? String(nums[0]) : nums.map((n) => String(n).padStart(7)).join('')
          return body + (name ? ` ${name}` : '') + '\n'
        })
        .join('')
      return { out, err, code: err ? 1 : 0 }
    },
  },
  sort: {
    usage: 'sort [-n] [-r] [-u] [-t sep] [-k col] [archivo]',
    help: 'Ordena líneas. -n como números, -r al revés, -u sin repetidos.',
    run: (shell, { args, stdin }) => {
      const { flags, values, rest } = options('sort', args, 'nru', 'tk')
      const { texts, err } = sources(shell, 'sort', rest, stdin)
      const column = Number.parseInt(values.get('k') ?? '', 10)
      const key = (line: string) => {
        if (!column) return line
        const sep = values.get('t')
        return (sep ? line.split(sep) : line.trim().split(/\s+/))[column - 1] ?? ''
      }
      let list = texts.flatMap((t) => lines(t.text))
      list.sort((a, b) => {
        const d = flags.has('n')
          ? (Number.parseFloat(key(a)) || 0) - (Number.parseFloat(key(b)) || 0)
          : key(a).localeCompare(key(b), 'es')
        return flags.has('r') ? -d : d
      })
      if (flags.has('u')) list = list.filter((l, i) => i === 0 || l !== list[i - 1])
      return { out: unlines(list), err, code: err ? 1 : 0 }
    },
  },
  uniq: {
    usage: 'uniq [-c] [-d] [archivo]',
    help: 'Quita líneas repetidas seguidas (ordena antes con sort). -c cuenta.',
    run: (shell, { args, stdin }) => {
      const { flags, rest } = options('uniq', args, 'cd')
      const { texts, err } = sources(shell, 'uniq', rest, stdin)
      const groups: { line: string; n: number }[] = []
      for (const line of texts.flatMap((t) => lines(t.text))) {
        const last = groups.at(-1)
        if (last?.line === line) last.n++
        else groups.push({ line, n: 1 })
      }
      const shown = flags.has('d') ? groups.filter((g) => g.n > 1) : groups
      const out = unlines(
        shown.map((g) => (flags.has('c') ? `${String(g.n).padStart(7)} ${g.line}` : g.line)),
      )
      return { out, err, code: err ? 1 : 0 }
    },
  },
  cut: {
    usage: 'cut -d sep -f columnas [archivo]',
    help: 'Extrae columnas. Ejemplo: cut -d , -f 1,3',
    run: (shell, { args, stdin }) => {
      const { values, rest } = options('cut', args, '', 'df')
      const spec = values.get('f')
      if (!spec) return fail('cut: indica las columnas con -f')
      const sep = values.get('d') ?? '\t'
      const ranges = spec.split(',').map((part) => {
        const [a, b] = part.split('-')
        return [Number(a || 1), b === undefined ? Number(a) : b === '' ? Infinity : Number(b)]
      })
      if (ranges.flat().some((n) => Number.isNaN(n) || n < 1))
        return fail('cut: columnas no válidas')
      const { texts, err } = sources(shell, 'cut', rest, stdin)
      const out = unlines(
        texts
          .flatMap((t) => lines(t.text))
          .map((line) =>
            line.includes(sep)
              ? line
                  .split(sep)
                  .filter((_, i) => ranges.some(([a, b]) => i + 1 >= a && i + 1 <= b))
                  .join(sep)
              : line,
          ),
      )
      return { out, err, code: err ? 1 : 0 }
    },
  },
  find: {
    usage: 'find [ruta] [-name patrón] [-type f|d]',
    help: 'Busca archivos y carpetas. Ejemplo: find . -name "*.csv"',
    run: (shell, { args }) => {
      const start = args[0] && !args[0].startsWith('-') ? args[0] : '.'
      const rest = args.slice(start === args[0] ? 1 : 0)
      let name: RegExp | undefined
      let type: string | undefined
      for (let i = 0; i < rest.length; i += 2) {
        const value = rest[i + 1]
        if (rest[i] === '-name' && value !== undefined) name = wildcard(value)
        else if (rest[i] === '-type' && (value === 'f' || value === 'd')) type = value
        else return fail(`find: opción no válida: ${rest[i]}`)
      }
      const root = shell.resolve(start)
      if (!shell.fs.get(root)) return fail(`find: ${start}: ${NOT_FOUND}`)
      const found: string[] = []
      const visit = (abs: string, shown: string) => {
        const node = shell.fs.get(abs)!
        const matchesType = !type || (type === 'd') === (node.type === 'dir')
        if (matchesType && (!name || name.test(baseName(abs) || '/'))) found.push(shown)
        if (node.type === 'dir')
          for (const child of shell.fs.list(abs))
            visit(joinPath(abs, child), `${shown.replace(/\/$/, '')}/${child}`)
      }
      visit(root, start)
      return ok(unlines(found))
    },
  },
  whoami: { usage: 'whoami', help: 'Muestra tu usuario.', run: (shell) => ok(shell.user + '\n') },
  history: {
    usage: 'history',
    help: 'Comandos que has escrito.',
    run: (shell) => ok(unlines(shell.history.map((h, i) => `${String(i + 1).padStart(5)}  ${h}`))),
  },
  clear: { usage: 'clear', help: 'Limpia la pantalla.', run: () => ok() },
  help: {
    usage: 'help',
    help: 'Lista los comandos disponibles.',
    run: () =>
      ok(
        unlines(Object.entries(commands).map(([n, c]) => `${n.padEnd(8)} ${c.help}`)) +
          '\nEsto es una simulación: hay menos comandos y opciones que en Linux, y los patrones de grep se leen como grep -E.\n',
      ),
  },
  man: {
    usage: 'man comando',
    help: 'Explica un comando.',
    run: (_shell, { args }) => {
      const def = Object.hasOwn(commands, args[0] ?? '') ? commands[args[0]] : undefined
      return def
        ? ok(`Uso: ${def.usage}\n${def.help}\n`)
        : fail(`man: no hay manual para "${args[0] ?? ''}"`)
    },
  },
}

export { UsageError }
