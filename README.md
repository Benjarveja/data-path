# data-path

Aplicación web para aprender ingeniería de datos desde cero. Funciona entera en
el navegador: no tiene servidor ni cuentas, y el progreso se guarda en tu equipo.

## Ejecutarla

Necesitas Node.js 22 o superior.

```bash
npm install     # descarga las librerías (solo la primera vez)
npm run dev     # abre la dirección que aparece en pantalla
```

| Comando | Qué hace |
| --- | --- |
| `npm test` | Prueba la lógica y **todo el contenido** (cada solución modelo se ejecuta) |
| `npm run lint` | Busca errores comunes en el código |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run e2e` | Prueba de humo en un navegador (requiere Playwright) |

## Cómo está organizada

| Carpeta | Contenido |
| --- | --- |
| `content/<módulo>/` | `lesson.md` y `exercises.yaml` de cada módulo |
| `docs/03_CURRICULO.md` | Etapas, módulos y niveles; la app lo lee para dibujar la ruta |
| `src/engines/` | Terminal simulada, Python (Pyodide) y API simulada |
| `src/features/` | Pantallas y tipos de ejercicio |
| `src/lib/` | Reglas: correctores, progreso, validador (sin interfaz, fáciles de probar) |

`docs/03_CURRICULO.md` no es solo documentación: la app lee ese archivo para
dibujar la ruta. Respeta el formato de los títulos al editarlo.

## Agregar un módulo

1. Crea `content/M1.3/lesson.md` con las secciones "Qué vas a lograr",
   "Errores comunes" y "Para profundizar".
2. Crea `content/M1.3/exercises.yaml` (mira otro módulo como ejemplo).
3. Ejecuta `npm test`.

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Source: GitHub Actions**. Cada cambio en
`main` se prueba y se publica solo (`.github/workflows/pages.yml`).
