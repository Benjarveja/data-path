import { useSyncExternalStore } from 'react'

/**
 * Rutas con # (por ejemplo #/m/M0.1). Funcionan en cualquier hosting estático
 * sin configurar el servidor, y no exigen otra librería.
 */
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}

export function useRoute(): string[] {
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
}

export const href = (...segments: string[]) => '#/' + segments.map(encodeURIComponent).join('/')
