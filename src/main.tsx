import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import { App } from './App'
import { readPref } from './lib/prefs'
import { store } from './lib/store'
import './styles.css'

document.documentElement.dataset.theme = readPref('theme', 'dark')
document.documentElement.style.fontSize = `${readPref('scale', '100')}%`
void store.init()
registerSW({ immediate: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
