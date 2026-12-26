/**
 * Divide una línea como lo haría una shell: comillas, tuberías (|),
 * redirecciones (>, >>, <) y encadenado (; y &&).
 */
export interface Word {
  value: string
  /** Tiene * o ? sin comillas: hay que expandirlo a nombres de archivo. */
  glob: boolean
}
export interface Command {
  words: Word[]
  stdinFile?: string
  stdoutFile?: { path: string; append: boolean }
}
export interface Job {
  pipeline: Command[]
  /** Se ejecuta solo si el trabajo anterior terminó bien (&&). */
  onlyIfOk: boolean
}

type Token = { op: string } | Word

function tokenize(line: string, env: Record<string, string>): Token[] {
  const tokens: Token[] = []
  let value = ''
  let glob = false
  let active = false
  const push = () => {
    if (active) tokens.push({ value, glob })
    value = ''
    glob = false
    active = false
  }
  const lookup = (name: string) => (Object.hasOwn(env, name) ? env[name] : '')
  const variable = (i: number): [string, number] | undefined => {
    const m = /^\$(\w+)/.exec(line.slice(i))
    return m ? [lookup(m[1]), m[0].length] : undefined
  }
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (c === "'" || c === '"') {
      const end = line.indexOf(c, i + 1)
      if (end < 0) throw new Error(`Falta cerrar la comilla ${c}`)
      const inner = line.slice(i + 1, end)
      // Dentro de comillas dobles las variables se expanden; en simples, no.
      value += c === '"' ? inner.replace(/\$(\w+)/g, (_, n: string) => lookup(n)) : inner
      active = true
      i = end
    } else if (c === '\\' && i + 1 < line.length) {
      value += line[++i]
      active = true
    } else if (/\s/.test(c)) {
      push()
    } else if (c === '#' && !active) {
      break
    } else if ('|<>;&'.includes(c)) {
      push()
      const two = line.slice(i, i + 2)
      if (two === '>>' || two === '&&') {
        tokens.push({ op: two })
        i++
      } else if (c === '&' || two === '||') {
        throw new Error(`Esta terminal simulada no admite "${two === '||' ? '||' : '&'}"`)
      } else tokens.push({ op: c })
    } else if (c === '$' && variable(i)) {
      const [text, length] = variable(i)!
      value += text
      active = true
      i += length - 1
    } else {
      value += c
      active = true
      if (c === '*' || c === '?') glob = true
    }
  }
  push()
  return tokens
}

export function parseLine(line: string, env: Record<string, string>): Job[] {
  const jobs: Job[] = []
  let command: Command = { words: [] }
  let pipeline: Command[] = []
  let onlyIfOk = false
  const tokens = tokenize(line, env)
  const endCommand = (op: string) => {
    if (!command.words.length) throw new Error(`Error de sintaxis cerca de "${op}"`)
    pipeline.push(command)
    command = { words: [] }
  }
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]
    if (!('op' in t)) {
      command.words.push(t)
    } else if (t.op === '>' || t.op === '>>' || t.op === '<') {
      const target = tokens[++i]
      if (!target || 'op' in target) throw new Error(`Falta el archivo después de "${t.op}"`)
      if (t.op === '<') command.stdinFile = target.value
      else command.stdoutFile = { path: target.value, append: t.op === '>>' }
    } else if (t.op === '|') {
      endCommand('|')
    } else {
      endCommand(t.op)
      jobs.push({ pipeline, onlyIfOk })
      pipeline = []
      onlyIfOk = t.op === '&&'
    }
  }
  if (command.words.length) pipeline.push(command)
  else if (pipeline.length) throw new Error('La línea termina en una tubería sin comando')
  if (pipeline.length) jobs.push({ pipeline, onlyIfOk })
  return jobs
}
