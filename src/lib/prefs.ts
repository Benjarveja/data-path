/** Preferencias de este navegador. Si no se pueden guardar, se usa el valor por defecto. */
export function readPref(key: string, fallback: string): string {
  try {
    return localStorage.getItem(`data-path:${key}`) ?? fallback
  } catch {
    return fallback
  }
}

export function writePref(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(`data-path:${key}`)
    else localStorage.setItem(`data-path:${key}`, value)
  } catch {
    /* sin almacenamiento: la preferencia dura hasta recargar */
  }
}
