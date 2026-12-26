import type { TerminalSetup } from '../../lib/types'
import { commands, UsageError, wildcard } from './commands'
import { FsError, joinPath, resolvePath, VirtualFS } from './fs'
import { parseLine, type Command, type Word } from './parse'

export interface Run {
  out: string
  err: string
  clear: boolean
}

export class Shell {
  fs = new VirtualFS()
  readonly user = 'alumno'
  readonly home = '/home/alumno'
  /** Carpeta inicial del ejercicio: desde ella se leen las rutas de los correctores. */
  readonly start: string = this.home
  cwd = this.home
  previousCwd = this.home
  history: string[] = []
  /** Salidas y comandos exitosos: los usan los correctores. */
  outputs: string[] = []
  used = new Set<string>()

  constructor(setup: TerminalSetup = {}) {
    this.fs.mkdir(this.home, true)
    // Primero la carpeta inicial: todas las rutas del ejercicio parten de ella.
    if (setup.cwd) {
      this.cwd = this.start = this.resolve(setup.cwd)
      this.fs.mkdir(this.start, true)
    }
    for (const dir of setup.dirs ?? []) this.fs.mkdir(this.resolve(dir), true)
    for (const [path, content] of Object.entries(setup.files ?? {})) {
      const abs = this.resolve(path)
      this.fs.mkdir(abs.slice(0, abs.lastIndexOf('/')) || '/', true)
      this.fs.write(abs, content && !content.endsWith('\n') ? content + '\n' : content)
    }
  }

  resolve(path: string): string {
    return resolvePath(path, this.cwd, this.home)
  }

  /** Todos los archivos bajo una ruta (para grep -r). */
  walkFiles(path: string): string[] {
    const node = this.fs.get(this.resolve(path))
    if (node?.type !== 'dir') return [path]
    return this.fs
      .list(this.resolve(path))
      .flatMap((n) => this.walkFiles(path === '.' ? n : joinPath(path.replace(/\/$/, ''), n)))
  }

  private expand(word: Word): string[] {
    if (!word.glob) return [word.value]
    const slash = word.value.lastIndexOf('/')
    const dir = slash < 0 ? '' : word.value.slice(0, slash + 1)
    const pattern = word.value.slice(slash + 1)
    const node = this.fs.get(this.resolve(dir || '.'))
    if (node?.type !== 'dir') return [word.value]
    const regex = wildcard(pattern)
    const matches = this.fs
      .list(this.resolve(dir || '.'))
      .filter((n) => regex.test(n) && (pattern.startsWith('.') || !n.startsWith('.')))
    return matches.length ? matches.map((n) => dir + n) : [word.value]
  }

  private execute(command: Command, stdin: string | null, piped: boolean) {
    const [name, ...args] = command.words.flatMap((w) => this.expand(w))
    // hasOwn: "constructor" o "toString" existen en todo objeto, pero no son comandos.
    const def = Object.hasOwn(commands, name) ? commands[name] : undefined
    if (!def)
      return {
        out: '',
        err: `${name}: comando no encontrado. Escribe help para ver los disponibles.`,
        code: 127,
      }
    try {
      if (command.stdinFile) stdin = this.fs.read(this.resolve(command.stdinFile))
      const result = def.run(this, { args, stdin, piped: piped || !!command.stdoutFile })
      if (result.code === 0) this.used.add(name)
      if (command.stdoutFile) {
        this.fs.write(this.resolve(command.stdoutFile.path), result.out, command.stdoutFile.append)
        return { ...result, out: '' }
      }
      return result
    } catch (e) {
      if (e instanceof UsageError) return { out: '', err: e.message, code: 2 }
      if (e instanceof FsError) return { out: '', err: `${name}: ${e.message}`, code: 1 }
      throw e
    }
  }

  run(line: string): Run {
    const total: Run = { out: '', err: '', clear: false }
    if (!line.trim()) return total
    this.history.push(line)
    let jobs
    try {
      jobs = parseLine(line, { HOME: this.home, PWD: this.cwd, USER: this.user })
    } catch (e) {
      return { ...total, err: (e as Error).message }
    }
    const errors: string[] = []
    let code = 0
    for (const job of jobs) {
      if (job.onlyIfOk && code !== 0) continue
      let stdin: string | null = null
      for (const [i, command] of job.pipeline.entries()) {
        const last = i === job.pipeline.length - 1
        const result = this.execute(command, stdin, !last)
        if (result.err) errors.push(result.err)
        code = result.code
        stdin = result.out
        if (last) total.out += result.out
        if (command.words[0]?.value === 'clear') total.clear = true
      }
    }
    total.err = errors.join('\n')
    if (total.out) this.outputs.push(total.out.trim())
    return total
  }

  /** Completa con Tab el último nombre escrito. */
  complete(line: string): string[] {
    const last = /[^\s|<>;&]*$/.exec(line)![0]
    const isCommand = line.trim() === last
    if (isCommand && !last.includes('/'))
      return Object.keys(commands)
        .filter((n) => n.startsWith(last))
        .map((n) => line + n.slice(last.length) + ' ')
    const slash = last.lastIndexOf('/')
    const dir = slash < 0 ? '' : last.slice(0, slash + 1)
    const prefix = last.slice(slash + 1)
    const node = this.fs.get(this.resolve(dir || '.'))
    if (node?.type !== 'dir') return []
    return [...node.children]
      .filter(([n]) => n.startsWith(prefix) && (prefix.startsWith('.') || !n.startsWith('.')))
      .map(([n, child]) => line + n.slice(prefix.length) + (child.type === 'dir' ? '/' : ' '))
      .sort()
  }
}
