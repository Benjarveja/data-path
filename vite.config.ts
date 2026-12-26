import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { parse } from 'yaml'

/**
 * El mapa necesita saber cuántos ejercicios tiene cada módulo sin descargar
 * todo el contenido. Este plugin lee la carpeta content/ al compilar y genera
 * un índice pequeño: { "M0.1": ["M0.1-01", ...] }.
 */
function contentIndex(): Plugin {
  const virtualId = 'virtual:content-index'
  const root = join(import.meta.dirname, 'content')
  return {
    name: 'content-index',
    resolveId: (id) => (id === virtualId ? '\0' + virtualId : undefined),
    load(id) {
      if (id !== '\0' + virtualId) return
      const index: Record<string, string[]> = {}
      for (const dir of readdirSync(root)) {
        const file = join(root, dir, 'exercises.yaml')
        if (!existsSync(file)) continue
        this.addWatchFile(file)
        index[dir] = (parse(readFileSync(file, 'utf8')) as { id: string }[]).map((e) => e.id)
      }
      return `export default ${JSON.stringify(index)}`
    },
  }
}

/** Pyodide se sirve desde el propio sitio: funciona sin depender de un CDN y sin conexión. */
function pyodideAssets(): Plugin {
  const files = ['pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']
  return {
    name: 'pyodide-assets',
    buildStart() {
      const target = join(import.meta.dirname, 'public/pyodide')
      mkdirSync(target, { recursive: true })
      for (const f of files) {
        copyFileSync(join(import.meta.dirname, 'node_modules/pyodide', f), join(target, f))
      }
    },
  }
}

export default defineConfig({
  // Rutas relativas: el sitio funciona igual en GitHub Pages (subcarpeta) o en la raíz.
  base: './',
  plugins: [
    react(),
    contentIndex(),
    pyodideAssets(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'data-path: ingeniería de datos',
        short_name: 'data-path',
        description: 'Aprende y practica ingeniería de datos desde cero',
        lang: 'es',
        theme_color: '#14233b',
        background_color: '#f3f6f8',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        globIgnores: ['pyodide/**'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        // Python pesa varios MB: se guarda la primera vez que se usa, no al instalar.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/pyodide/'),
            handler: 'CacheFirst',
            options: { cacheName: 'python' },
          },
        ],
      },
    }),
  ],
  worker: { format: 'es' },
  optimizeDeps: { exclude: ['pyodide'] },
})
