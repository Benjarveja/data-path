/**
 * Sistema de archivos en memoria. Nada de lo que se haga aquí toca el
 * computador real, así que se puede experimentar (incluso con rm) sin riesgo.
 */
export interface FileNode {
  type: 'file'
  content: string
}
export interface DirNode {
  type: 'dir'
  children: Map<string, FsNode>
}
export type FsNode = FileNode | DirNode

export class FsError extends Error {}

export const NOT_FOUND = 'No existe el archivo o el directorio'

export function resolvePath(path: string, cwd: string, home: string): string {
  if (path === '~' || path.startsWith('~/')) path = home + path.slice(1)
  const parts: string[] = []
  for (const part of (path.startsWith('/') ? path : `${cwd}/${path}`).split('/')) {
    if (part === '..') parts.pop()
    else if (part && part !== '.') parts.push(part)
  }
  return '/' + parts.join('/')
}

export const baseName = (abs: string) => abs.slice(abs.lastIndexOf('/') + 1)
export const joinPath = (dir: string, name: string) => (dir === '/' ? `/${name}` : `${dir}/${name}`)

const emptyDir = (): DirNode => ({ type: 'dir', children: new Map() })

function cloneNode(node: FsNode): FsNode {
  if (node.type === 'file') return { ...node }
  return { type: 'dir', children: new Map([...node.children].map(([k, v]) => [k, cloneNode(v)])) }
}

export class VirtualFS {
  root: DirNode = emptyDir()

  get(abs: string): FsNode | undefined {
    let node: FsNode = this.root
    for (const part of abs.split('/').filter(Boolean)) {
      if (node.type !== 'dir') return undefined
      const next: FsNode | undefined = node.children.get(part)
      if (!next) return undefined
      node = next
    }
    return node
  }

  private parent(abs: string): DirNode {
    const dir = this.get(abs.slice(0, abs.lastIndexOf('/')) || '/')
    if (!dir) throw new FsError(NOT_FOUND)
    if (dir.type !== 'dir') throw new FsError('No es un directorio')
    return dir
  }

  mkdir(abs: string, parents = false): void {
    if (this.get(abs)) {
      if (parents && this.get(abs)!.type === 'dir') return
      throw new FsError('El archivo ya existe')
    }
    if (parents) this.mkdir(abs.slice(0, abs.lastIndexOf('/')) || '/', true)
    this.parent(abs).children.set(baseName(abs), emptyDir())
  }

  read(abs: string): string {
    const node = this.get(abs)
    if (!node) throw new FsError(NOT_FOUND)
    if (node.type === 'dir') throw new FsError('Es un directorio')
    return node.content
  }

  write(abs: string, content: string, append = false): void {
    const node = this.get(abs)
    if (node?.type === 'dir') throw new FsError('Es un directorio')
    const previous = append && node ? node.content : ''
    this.parent(abs).children.set(baseName(abs), { type: 'file', content: previous + content })
  }

  remove(abs: string): void {
    if (abs === '/') throw new FsError('No se puede borrar la raíz')
    if (!this.get(abs)) throw new FsError(NOT_FOUND)
    this.parent(abs).children.delete(baseName(abs))
  }

  copy(from: string, to: string): void {
    const node = this.get(from)
    if (!node) throw new FsError(NOT_FOUND)
    this.parent(to).children.set(baseName(to), cloneNode(node))
  }

  list(abs: string): string[] {
    const node = this.get(abs)
    if (!node) throw new FsError(NOT_FOUND)
    if (node.type !== 'dir') throw new FsError('No es un directorio')
    return [...node.children.keys()].sort((a, b) => a.localeCompare(b, 'es'))
  }
}
