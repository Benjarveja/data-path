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

### Lecciones por partes (formato nuevo, ver `content/M2.3`)

- Cada título `## 1. …`, `## 2. …` es una parte. Lo anterior es la introducción y
  el primer `##` sin número que venga después es el cierre.
- `<!-- ejercicio M2.3-07 -->` en una línea sola muestra ese ejercicio ahí mismo.
  El orden de las marcas es el orden de `exercises.yaml`.
- Cada bloque `python` fuera de un desplegable tiene botón para ejecutarlo y debe
  ir seguido de `Salida:` y un bloque `text` con lo que muestra.

### Lo que `npm test` controla solo

- Cada solución aprueba y cada código inicial no.
- En las lecciones por partes: las salidas son las reales y cada parte tiene práctica.
- Ningún ejercicio usa Python que no se haya mostrado antes (`tests/prerrequisitos.test.ts`).
- Los temas de `tests/cobertura.yaml` están en el currículo.

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Source: GitHub Actions**. Cada cambio en
`main` se prueba y se publica solo (`.github/workflows/pages.yml`).
