import { useEffect, useRef } from 'react'
import { readPref, writePref } from '../lib/prefs'

const PREF = 'aviso-guardado'

/**
 * Explica al abrir la app dónde queda el progreso.
 *
 * Usa <dialog> del navegador: encierra el foco, se cierra con Esc y los lectores
 * de pantalla lo anuncian, sin escribir nada de eso a mano.
 */
export function SaveNotice() {
  const dialog = useRef<HTMLDialogElement>(null)
  const hide = useRef<HTMLInputElement>(null)
  const accept = useRef<HTMLButtonElement>(null)

  // Solo al cargar la app: cambiar de pantalla no vuelve a montar este componente.
  useEffect(() => {
    const element = dialog.current
    if (!element || element.open || readPref(PREF, '') === 'oculto') return
    element.showModal()
    // Sin esto el foco cae en la casilla; lo habitual es querer cerrar.
    accept.current?.focus({ preventScroll: true })
  }, [])

  return (
    <dialog
      ref={dialog}
      className="save-notice"
      aria-labelledby="save-notice-title"
      // onClose cubre el botón y la tecla Esc: la casilla se respeta en ambos casos.
      onClose={() => hide.current?.checked && writePref(PREF, 'oculto')}
    >
      <h2 id="save-notice-title">Tu progreso se guarda en este navegador</h2>
      <p>
        La app no tiene cuentas ni servidor: lo que avanzas queda en este equipo. Recargar o cerrar
        la página no lo borra.
      </p>
      <ul>
        <li>
          Se reinicia lo que está a medias: la terminal simulada, las respuestas sin comprobar y las
          series de práctica sin terminar.
        </li>
        <li>
          Puedes perderlo todo si borras los datos del navegador o usas una ventana de incógnito.
          Safari puede borrarlo si pasas un tiempo sin entrar.
        </li>
        <li>
          No se sincroniza entre equipos. En <strong>Progreso</strong> puedes exportarlo e
          importarlo en otro.
        </li>
      </ul>
      <form method="dialog">
        <label>
          <input ref={hide} type="checkbox" /> No volver a mostrar este aviso
        </label>
        <button ref={accept} className="primary">
          Entendido
        </button>
      </form>
    </dialog>
  )
}
