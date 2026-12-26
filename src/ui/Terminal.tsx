import { useEffect, useRef, useState } from 'react'
import type { Shell } from '../engines/terminal/shell'

interface Entry {
  prompt: string
  line: string
  out: string
  err: string
}

const promptOf = (shell: Shell) => {
  const path = shell.cwd.startsWith(shell.home)
    ? '~' + shell.cwd.slice(shell.home.length)
    : shell.cwd
  return `${shell.user}@banco:${path}$`
}

/** La shell llega desde fuera para que quien la usa pueda revisar su estado. */
export function Terminal({ shell, onRun }: { shell: Shell; onRun?: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [line, setLine] = useState('')
  const [cursor, setCursor] = useState<number | null>(null)
  const [options, setOptions] = useState<string[]>([])
  const screen = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    screen.current?.scrollTo(0, screen.current.scrollHeight)
  }, [entries, options])

  const submit = () => {
    const prompt = promptOf(shell)
    const run = shell.run(line)
    setEntries((list) => (run.clear ? [] : [...list, { prompt, line, out: run.out, err: run.err }]))
    setLine('')
    setCursor(null)
    setOptions([])
    onRun?.()
  }

  const keyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const size = shell.history.length
      const next = (cursor ?? size) + (e.key === 'ArrowUp' ? -1 : 1)
      const clamped = Math.max(0, Math.min(size, next))
      setCursor(clamped)
      setLine(shell.history[clamped] ?? '')
    } else if (e.key === 'Tab' && !e.shiftKey && line) {
      e.preventDefault()
      const found = shell.complete(line)
      if (found.length === 1) setLine(found[0])
      else
        setOptions(
          found.map((f) =>
            f
              .split(/[\s/](?=[^\s/]*\/?\s?$)/)
              .pop()!
              .trim(),
          ),
        )
    }
  }

  return (
    <div
      className="terminal"
      ref={screen}
      onClick={() => !getSelection()?.toString() && input.current?.focus()}
    >
      <div role="log" aria-live="polite">
        {entries.map((entry, i) => (
          <div key={i}>
            <div>
              <span className="term-prompt">{entry.prompt}</span> {entry.line}
            </div>
            {entry.out && <pre>{entry.out}</pre>}
            {entry.err && <pre className="term-error">{entry.err}</pre>}
          </div>
        ))}
        {options.length > 0 && <pre className="term-hint">{options.join('  ')}</pre>}
      </div>
      <label className="term-line">
        <span className="term-prompt">{promptOf(shell)}</span>
        <input
          ref={input}
          value={line}
          onChange={(e) => {
            setLine(e.target.value)
            setOptions([])
          }}
          onKeyDown={keyDown}
          aria-label="Escribe un comando"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </label>
    </div>
  )
}
