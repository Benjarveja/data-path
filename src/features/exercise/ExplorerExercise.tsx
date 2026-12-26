import { useState } from 'react'
import { runChecks, type CheckResult } from '../../engines/terminal/check'
import type { FsNode } from '../../engines/terminal/fs'
import { baseName, joinPath } from '../../engines/terminal/fs'
import { Shell } from '../../engines/terminal/shell'
import type { Exercise } from '../../lib/types'

type Props = {
  exercise: Extract<Exercise, { type: 'explorer' }>
  onResult: (correct: boolean) => void
}

const parentOf = (path: string) => path.slice(0, path.lastIndexOf('/')) || '/'

/**
 * Explorador gráfico sobre el mismo sistema de archivos de la terminal: las
 * rutas y los correctores son los mismos, solo cambia la forma de operar.
 */
export function ExplorerExercise({ exercise, onResult }: Props) {
  const [shell, setShell] = useState(() => new Shell(exercise.setup))
  const [selected, setSelected] = useState(shell.cwd)
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const [message, setMessage] = useState('')
  const [checks, setChecks] = useState<CheckResult[]>()

  const node = shell.fs.get(selected)
  const folder = node?.type === 'dir' ? selected : parentOf(selected)

  const folders: string[] = []
  const walk = (path: string) => {
    folders.push(path)
    for (const child of shell.fs.list(path)) {
      const abs = joinPath(path, child)
      if (shell.fs.get(abs)!.type === 'dir') walk(abs)
    }
  }
  walk(shell.home)

  /** Cada acción modifica el sistema de archivos y vuelve a dibujar. */
  const act = (action: () => string | void) => {
    try {
      const next = action()
      if (next) setSelected(next)
      setMessage('')
    } catch (e) {
      setMessage((e as Error).message)
    }
    setName('')
    setChecks(undefined)
  }

  const validName = () => {
    const clean = name.trim()
    if (!clean || clean.includes('/')) throw new Error('Escribe un nombre, sin "/"')
    return clean
  }
  const newPath = (dir: string, child: string) => {
    const path = joinPath(dir, child)
    if (shell.fs.get(path)) throw new Error('Ya existe algo con ese nombre en la carpeta')
    return path
  }
  const move = (to: string) => {
    shell.fs.copy(selected, to)
    shell.fs.remove(selected)
    return to
  }

  const tree = (path: string, entry: FsNode, depth: number) => (
    <li key={path}>
      <button
        type="button"
        className={path === selected ? 'entry selected' : 'entry'}
        style={{ paddingLeft: `${depth * 1.2 + 0.4}rem` }}
        onClick={() => setSelected(path)}
        aria-current={path === selected}
      >
        {entry.type === 'dir' ? '▾ ' : ''}
        {baseName(path)}
        {entry.type === 'dir' ? '/' : ''}
      </button>
      {entry.type === 'dir' && (
        <ul>
          {shell.fs
            .list(path)
            .map((n) => tree(joinPath(path, n), entry.children.get(n)!, depth + 1))}
        </ul>
      )}
    </li>
  )

  const locked = selected === shell.home

  return (
    <div>
      <p>
        Ruta seleccionada: <code>{selected}</code>
      </p>
      <ul className="explorer">{tree(shell.home, shell.fs.get(shell.home)!, 0)}</ul>
      {node?.type === 'file' && <pre className="output">{node.content || '(archivo vacío)'}</pre>}

      <div className="request-line">
        <label className="field grow">
          Nombre
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoCapitalize="off"
            spellCheck={false}
          />
        </label>
        <button
          type="button"
          onClick={() =>
            act(() => {
              const p = newPath(folder, validName())
              shell.fs.mkdir(p)
              return p
            })
          }
        >
          Crear carpeta
        </button>
        <button
          type="button"
          disabled={locked}
          onClick={() => act(() => move(newPath(parentOf(selected), validName())))}
        >
          Renombrar
        </button>
      </div>
      <div className="request-line">
        <label className="field grow">
          Carpeta de destino
          <select value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="">Elige…</option>
            {folders.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          disabled={locked || !target}
          onClick={() =>
            act(() => {
              if (target === selected || target.startsWith(selected + '/'))
                throw new Error('No se puede mover una carpeta dentro de sí misma')
              return move(newPath(target, baseName(selected)))
            })
          }
        >
          Mover
        </button>
        <button
          type="button"
          disabled={locked}
          onClick={() =>
            act(() => {
              shell.fs.remove(selected)
              return parentOf(selected)
            })
          }
        >
          Borrar
        </button>
      </div>
      {message && (
        <p className="notice bad" role="alert">
          {message}
        </p>
      )}

      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            const results = runChecks(shell, exercise.checks)
            setChecks(results)
            onResult(results.every((r) => r.passed))
          }}
        >
          Comprobar
        </button>
        <button
          onClick={() => {
            const fresh = new Shell(exercise.setup)
            setShell(fresh)
            setSelected(fresh.cwd)
            setChecks(undefined)
            setMessage('')
          }}
        >
          Reiniciar
        </button>
      </div>
      {checks && (
        <ul className="tests" role="status">
          {checks.map((c, i) => (
            <li key={i} className={c.passed ? 'good' : 'bad'}>
              <span aria-label={c.passed ? 'Cumplido' : 'Pendiente'}>{c.passed ? '✓' : '✗'}</span>{' '}
              {c.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
