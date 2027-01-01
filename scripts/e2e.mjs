// Prueba de humo en un navegador real sobre la versión compilada (npm run build).
// Recorre las pantallas principales, resuelve ejercicios y falla si hay errores.
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { preview } from 'vite'
import { parse } from 'yaml'

const require = createRequire(import.meta.url)
let playwright
try {
  playwright = require('playwright')
} catch {
  console.error('Falta Playwright: npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

const shots = process.env.SHOTS ?? 'e2e-shots'
mkdirSync(shots, { recursive: true })
const server = await preview({ preview: { port: 4173 } })
const base = server.resolvedUrls.local[0]
const browser = await playwright.chromium.launch()
const errors = []
// Para que un fallo diga en qué pantalla ocurrió.
let screen = ''

async function open(viewport) {
  const page = await browser.newPage({ viewport })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  return page
}
/** Ninguna pantalla debe tener desplazamiento horizontal. */
async function noOverflow(page, name) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert.ok(extra <= 0, `${name}: desborda ${extra}px`)
}
const shot = (page, name) => page.screenshot({ path: `${shots}/${name}.png` })
const axe = require.resolve('axe-core/axe.min.js')
const violations = new Map()
let audited = 0
let passed = 0
async function audit(page, name) {
  if (!(await page.evaluate(() => 'axe' in window))) await page.addScriptTag({ path: axe })
  const result = await page.evaluate(() =>
    window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }),
  )
  audited++
  passed += result.passes.length
  for (const v of result.violations) {
    const where = `${v.id} (${v.impact}): ${v.nodes[0].target.join(' ')}`
    violations.set(where, [...(violations.get(where) ?? []), name])
  }
}

try {
  const moduleOf = (id) => id.slice(0, id.lastIndexOf('-'))
  const exercise = (id) =>
    parse(readFileSync(`content/${moduleOf(id)}/exercises.yaml`, 'utf8')).find((e) => e.id === id)

  const page = await open({ width: 1280, height: 860 })
  const go = async (hash) => {
    screen = hash || 'ruta'
    await page.goto(base + hash)
    await page.waitForSelector('main h1, main h2')
  }
  const start = async (id) => {
    await go(`#/m/${moduleOf(id)}/practica/${id}`)
    return exercise(id)
  }
  const click = (name, exact = true) => page.getByRole('button', { name, exact }).click()
  const correct = (timeout = 10_000) => page.getByText('¡Correcto!').waitFor({ timeout })

  // Aviso al abrir: sin marcar la casilla vuelve a salir; marcándola, no
  const notice = page.getByRole('dialog', { name: 'Tu progreso se guarda en este navegador' })
  await go('')
  await notice.waitFor()
  await shot(page, '00-aviso')
  for (const theme of ['dark', 'light']) {
    await page.evaluate((t) => (document.documentElement.dataset.theme = t), theme)
    await audit(page, `${theme} aviso`)
  }
  await click('Entendido')
  await notice.waitFor({ state: 'hidden' })
  await page.reload()
  await notice.waitFor()
  await page.getByLabel('No volver a mostrar este aviso').check()
  await page.keyboard.press('Escape')
  await notice.waitFor({ state: 'hidden' })
  // La preferencia se escribe en el evento `close`, que llega después de ocultarse.
  await page.waitForFunction(() => localStorage.getItem('data-path:aviso-guardado') === 'oculto')
  await page.reload()
  await page.waitForSelector('main h1')
  assert.equal(await notice.count(), 0, 'el aviso volvió a salir')

  // Ruta y filtro por nivel
  await go('')
  await shot(page, '01-ruta')
  await noOverflow(page, 'ruta')
  const rows = () => page.locator('main a[href^="#/m/M"]').count()
  const all = await rows()
  await click('Experto')
  assert.ok((await rows()) < all, 'el filtro por nivel no filtra')
  await click('Todos los niveles')

  await go('#/m/M0.1')
  await page.getByRole('heading', { name: 'Qué vas a lograr' }).waitFor()
  await shot(page, '02-leccion')

  // Un ejercicio de cada tipo, resuelto como lo haría una persona
  let e = await start('M0.1-03')
  await page.getByRole('radio', { name: e.options[e.answer].text }).check()
  await click('Comprobar')
  await correct()

  e = await start('M0.1-02')
  for (const item of e.items)
    await page
      .locator('.match label', { hasText: item.text })
      .locator('select')
      .selectOption(item.category)
  await click('Comprobar')
  await correct()

  e = await start('M0.3-01')
  for (let i = 0; i < e.items.length; i++) {
    const position = async () =>
      (await page.locator('ol.order li > span:first-child').allInnerTexts()).indexOf(e.items[i])
    while ((await position()) > i) await click(`Subir ${e.items[i]}`)
  }
  await click('Comprobar')
  await correct()

  e = await start('M0.2-01')
  for (let i = 0; i < e.rounds; i++) {
    const label = page.locator('main form label.field')
    const bits = /binario ([01]+)/.exec(await label.innerText())[1]
    await label.locator('input').fill(String(parseInt(bits, 2)))
    await click('Comprobar')
  }
  await page.getByText(`Aciertos: ${e.rounds} de ${e.rounds}`).waitFor()

  e = await start('M0.2-04')
  await page.getByLabel('Tu respuesta').fill(String(e.answer))
  await click('Comprobar')
  await correct()

  e = await start('M1.7-02')
  await page.getByLabel('Tu expresión regular').fill(e.solution)
  await click('Comprobar')
  await correct()

  await start('M1.5-04')
  await page.getByLabel('Método').selectOption('POST')
  await page.getByLabel('Ruta').fill('/clientes')
  await page
    .getByLabel('Encabezados')
    .fill('Authorization: Bearer banco-123\nContent-Type: application/json')
  await page.getByLabel('Cuerpo').fill('{"nombre":"Eva","ciudad":"Talca"}')
  await click('Enviar petición')
  await click('Comprobar')
  await correct()
  await shot(page, '03-api')

  await start('M0.5-01')
  await page.getByLabel('Nombre').fill('reportes')
  await click('Crear carpeta')
  await click('ventas.csv')
  await page.getByLabel('Carpeta de destino').selectOption('/home/alumno/reportes')
  await click('Mover')
  await click('copia_vieja.txt')
  await click('Borrar')
  await click('Comprobar')
  await correct()
  await shot(page, '04-explorador')

  await start('M0.4-01')
  await click('Terminar actualizador_colgado')
  await click('Terminar video_en_segundo_plano')
  await click('Comprobar')
  await correct()

  e = await start('M1.1-02')
  const command = page.getByLabel('Escribe un comando')
  // Termina parado dentro de la carpeta: el corrector no debe moverse con el alumno.
  for (const line of [...e.solution, 'cd proyecto']) {
    await command.fill(line)
    await command.press('Enter')
  }
  await click('Comprobar')
  await correct()
  await shot(page, '05-terminal')

  e = await start('M2.2-04')
  await click('Comprobar')
  await page.getByText('Todavía no.').waitFor({ timeout: 90_000 })
  await page.locator('.cm-content').fill(e.solution)
  await click('Comprobar')
  await correct(90_000)
  await shot(page, '06-python')

  // Se guarda: al recargar sigue resuelto
  await page.reload()
  await page.getByText('Ya lo resolviste').waitFor()

  // Lección por partes: índice, ejemplo ejecutable y ejercicio intercalado
  await go('#/m/M2.3')
  await page.getByRole('heading', { name: 'Qué vas a lograr' }).waitFor()
  await shot(page, '08-partes')
  await page.getByRole('link', { name: 'Siguiente: 1. Listas' }).click()
  await page.getByRole('heading', { name: '1. Listas: muchos valores en orden' }).waitFor()
  assert.equal(await page.evaluate(() => scrollY), 0, 'la parte nueva no empieza arriba')
  await page.getByRole('button', { name: 'Ejecutar y modificar' }).first().click()
  const example = page.locator('.example').first()
  await example.locator('.output pre', { hasText: '6000' }).waitFor({ timeout: 90_000 })
  await example.locator('.cm-content').fill('print(2 * 21)')
  await example.getByRole('button', { name: 'Ejecutar', exact: true }).click()
  await example.locator('.output pre', { hasText: '42' }).waitFor()
  const practice = page.getByRole('region', { name: 'Ejercicio 1 de 19' })
  await practice.locator('.cm-content').fill(exercise('M2.3-01').solution)
  await practice.getByRole('button', { name: 'Comprobar' }).click()
  await practice.getByText('¡Correcto!').waitFor({ timeout: 90_000 })
  await practice.scrollIntoViewIfNeeded()
  await shot(page, '09-practica-intercalada')
  await page.getByText('Contenido del módulo: estás en 1.').click()
  await page.locator('.parts li', { hasText: '1. Listas' }).getByText('1/6 ejercicios').waitFor()

  // Un ejemplo que importa un archivo de la lección, y un ejercicio con un paquete
  await go('#/m/M2.4/leccion/7')
  const imported = page.locator('.example').first()
  await imported.getByRole('button', { name: 'Ejecutar y modificar' }).click()
  await imported.locator('.output pre', { hasText: '990' }).waitFor({ timeout: 90_000 })
  const paquete = page.locator('.practice-now').nth(1)
  await paquete.locator('.cm-content').fill(exercise('M2.4-17').solution)
  await paquete.getByRole('button', { name: 'Comprobar' }).click()
  await paquete.getByText('¡Correcto!').waitFor({ timeout: 90_000 })
  await shot(page, '10-paquete')

  // Pistas, solución y reporte
  await start('M2.3-03')
  await click('Ver pista (1 de 2)')
  await page.getByText('Recorre con').waitFor()
  await click('Ver solución')
  await page.locator('.notice', { hasText: 'Solución' }).waitFor()
  page.once('dialog', (d) => d.accept('Reporte de prueba'))
  await click('Reportar un error')
  await page.getByText('Reporte guardado en Progreso').waitFor()

  // Un fallo alimenta "Mis errores" y el repaso
  await start('M0.2-07')
  await page.getByRole('radio', { name: '200', exact: true }).check()
  await click('Comprobar')
  await page.getByText('Todavía no.').waitFor()
  await go('#/repaso')
  await page.getByText(/1 de \d+:/).waitFor()

  // Notas y marcador
  await go('#/m/M0.1/notas')
  await page.getByRole('textbox').fill('nota de prueba')
  await click('☆ Marcar')
  // Una persona no recarga en milisegundos; la prueba sí, así que espera la escritura.
  await page.waitForFunction(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open('data-path')
        open.onsuccess = () => {
          const db = open.result
          const get = db.transaction('notes').objectStore('notes').get('M0.1')
          get.onsuccess = () => {
            db.close()
            resolve(!!get.result?.bookmarked && get.result.text === 'nota de prueba')
          }
        }
      }),
  )
  await page.reload()
  await page.getByRole('button', { name: '★ Marcado' }).waitFor()
  assert.equal(await page.getByRole('textbox').inputValue(), 'nota de prueba')

  // Progreso, exportar, borrar e importar
  await go('#/progreso')
  await page.getByText('Reporte de prueba').waitFor()
  await page
    .locator('li', { hasText: 'Bits, bytes' })
    .getByRole('link', { name: 'Ejercicio 7' })
    .waitFor()
  await shot(page, '07-progreso')
  const summary = () => page.getByText(/Has resuelto \d+/).innerText()
  const before = await summary()
  const [file] = await Promise.all([page.waitForEvent('download'), click('Exportar progreso')])
  const backup = `${shots}/respaldo.json`
  await file.saveAs(backup)
  page.once('dialog', (d) => d.accept())
  await click('Borrar progreso')
  await page.getByText(/Has resuelto 0 de/).waitFor()
  page.once('dialog', (d) => d.accept())
  await page.locator('input[type=file]').setInputFiles(backup)
  await page.getByText('Respaldo importado.').waitFor()
  assert.equal(await summary(), before)

  // Diagnóstico de la etapa 0 completo
  await go('#/diagnostico/0')
  while (await page.getByRole('button', { name: 'No lo sé' }).count()) await click('No lo sé')
  await page.getByText(/Acertaste 0 de \d+/).waitFor()

  // Laboratorio: errores explicados y corte de ciclos infinitos
  await go('#/laboratorio/python')
  const editor = page.locator('.cm-content')
  await editor.fill('print(x)')
  await click('Ejecutar')
  await page.getByText('Usaste un nombre que no existe').waitFor({ timeout: 90_000 })
  await editor.fill('while True:\n    pass')
  await click('Ejecutar')
  await page.getByText('superó los 10 segundos').waitFor({ timeout: 90_000 })
  await editor.fill('print(sum(range(10)))')
  await click('Ejecutar')
  await page.locator('pre', { hasText: '45' }).waitFor({ timeout: 90_000 })

  // Proyecto de cierre: aparece en la ruta y sus cinco pasos se resuelven
  await go('#/m/PF-1')
  await page.getByRole('heading', { name: 'El encargo' }).waitFor()
  for (let n = 1; n <= 5; n++) {
    e = await start(`PF-1-0${n}`)
    await page.locator('.cm-content').fill(e.solution)
    await click('Comprobar')
    await correct(90_000)
  }
  await go('#/progreso')
  await go('')
  await page.getByText('Etapa 2.').click()
  await page.getByRole('link', { name: /Ordenar y resumir archivos.*Completado/ }).waitFor()

  // Accesibilidad e instalación
  for (const theme of ['dark', 'light']) {
    await page.evaluate((t) => localStorage.setItem('data-path:theme', t), theme)
    await page.reload()
    for (const hash of [
      '',
      '#/m/M2.7',
      '#/m/M2.3',
      '#/m/M2.3/leccion/1',
      '#/m/M2.3/leccion/4',
      '#/m/M0.2/practica/M0.2-07',
      '#/m/M0.1/practica/M0.1-02',
      '#/m/M0.3/practica/M0.3-01',
      '#/m/M0.2/practica/M0.2-01',
      '#/m/M0.4/practica/M0.4-01',
      '#/m/M0.5/practica/M0.5-01',
      '#/m/M1.1/practica/M1.1-02',
      '#/m/M1.5/practica/M1.5-04',
      '#/m/M1.7/practica/M1.7-02',
      '#/m/M2.7/practica/M2.7-02',
      '#/m/M0.1/notas',
      '#/repaso',
      '#/diagnostico/0',
      '#/laboratorio/python',
      '#/laboratorio/terminal',
      '#/progreso',
    ]) {
      await go(hash)
      await page.waitForTimeout(400)
      await audit(page, `${theme} ${hash || 'ruta'}`)
    }
  }
  const session = await page.context().newCDPSession(page)
  const { installabilityErrors } = await session.send('Page.getInstallabilityErrors')
  assert.deepEqual(installabilityErrors, [], 'la app no se puede instalar')
  assert.deepEqual(
    [...violations].map(([where, pages]) => `${where} en ${pages.length}: ${pages.slice(0, 2)}`),
    [],
    'faltas de accesibilidad',
  )

  // Celular: sin desplazamiento horizontal
  const phone = await open({ width: 375, height: 740 })
  // Un equipo nuevo ve el aviso: debe caber y poder cerrarse.
  await phone.goto(base)
  await phone.getByRole('dialog').waitFor()
  await shot(phone, 'movil-aviso')
  await noOverflow(phone, 'móvil aviso')
  await phone.getByLabel('No volver a mostrar este aviso').check()
  await phone.getByRole('button', { name: 'Entendido' }).click()
  // El aviso guarda la casilla al cerrarse; recargar antes lo haría salir otra vez.
  await phone.waitForFunction(() => localStorage.getItem('data-path:aviso-guardado') === 'oculto')
  for (const [hash, name] of [
    ['', 'ruta'],
    ['#/m/M2.7', 'leccion'],
    ['#/m/M1.5/practica/M1.5-01', 'api'],
    ['#/m/M2.7/practica/M2.7-02', 'python'],
    ['#/m/M0.4/practica/M0.4-01', 'procesos'],
    ['#/m/M0.5/practica/M0.5-01', 'explorador'],
    ['#/laboratorio/terminal', 'terminal'],
    ['#/progreso', 'progreso'],
  ]) {
    await phone.goto(base + hash)
    await phone.waitForSelector('main h1, main h2')
    await phone.waitForTimeout(400)
    await shot(phone, `movil-${name}`)
    await noOverflow(phone, `móvil ${name}`)
  }
  // Ninguna lección desborda la pantalla del celular
  for (const id of readdirSync('content')) {
    await phone.goto(`${base}#/m/${id}`)
    await phone.getByRole('heading', { name: 'Qué vas a lograr' }).waitFor()
    await noOverflow(phone, `lección ${id}`)
  }

  // Cada parte de cada lección, con sus diagramas y ejercicios, cabe en el celular
  for (const id of readdirSync('content')) {
    const lesson = readFileSync(`content/${id}/lesson.md`, 'utf8')
    const parts = lesson.match(/^## \d+\. /gm)?.length ?? 0
    // Tras las partes numeradas viene una más: el cierre y repaso.
    for (let part = 1; part <= (parts && parts + 1); part++) {
      await phone.goto(`${base}#/m/${id}/leccion/${part}`)
      await phone.locator('.parts summary', { hasText: 'estás en' }).waitFor()
      await phone.waitForTimeout(400)
      await noOverflow(phone, `${id} parte ${part}`)
      assert.equal(await phone.getByRole('dialog').count(), 0, 'el aviso tapa la lección')
      // Capturas de la primera parte y de la central, para mirarlas
      if (part === 1 || part === Math.ceil(parts / 2)) {
        await shot(phone, `movil-${id}-parte-${part}`)
        if (await phone.locator('.practice-now').count()) {
          await phone.locator('.practice-now').first().scrollIntoViewIfNeeded()
          await shot(phone, `movil-${id}-practica-${part}`)
        }
      }
    }
  }

  // Quien tenía progreso antes de renumerar la etapa 2 lo encuentra en su módulo
  const old = await open({ width: 1280, height: 860 })
  await old.route('**/__vacio', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }))
  await old.goto(`${base}__vacio`)
  await old.evaluate(async () => {
    localStorage.setItem('data-path:aviso-guardado', 'oculto')
    localStorage.setItem('data-path:draft:M2.6-01', '# borrador de archivos')
    // La base tal como la dejaba la versión 1, con los números antiguos
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('data-path', 1)
      request.onupgradeneeded = () => {
        request.result.createObjectStore('exercises', { keyPath: 'id' })
        request.result.createObjectStore('notes', { keyPath: 'moduleId' })
        request.result.createObjectStore('reports', { keyPath: 'id', autoIncrement: true })
        request.result.createObjectStore('attempts', { keyPath: 'id', autoIncrement: true })
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    const tx = db.transaction(['exercises', 'notes'], 'readwrite')
    const solved = { solved: true, attempts: 1, fails: 0, lastCorrect: true, box: 1, due: 0, updatedAt: 0 }
    tx.objectStore('exercises').put({ id: 'M2.5-01', ...solved })
    tx.objectStore('notes').put({ moduleId: 'M2.6', text: 'nota sobre archivos', bookmarked: false })
    await new Promise((resolve) => (tx.oncomplete = resolve))
    db.close()
  })
  await old.goto(`${base}#/m/M2.7/notas`)
  await old.waitForFunction(() => document.querySelector('textarea')?.value === 'nota sobre archivos')
  await old.goto(`${base}#/m/M2.6/practica/M2.6-01`)
  await old.getByText('Ya lo resolviste').waitFor()
  assert.deepEqual(
    await old.evaluate(() => [
      localStorage.getItem('data-path:draft:M2.6-01'),
      localStorage.getItem('data-path:draft:M2.7-01'),
    ]),
    [null, '# borrador de archivos'],
    'el borrador no se movió con su módulo',
  )

  // Sin conexión: la app instalada vuelve a abrir
  await go('')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await page.context().setOffline(true)
  await page.reload()
  await page.getByRole('heading', { name: 'Tu ruta de ingeniería de datos' }).waitFor()
  await go('#/m/M2.4')
  await page.getByRole('heading', { name: 'Qué vas a lograr' }).waitFor()
  await page.context().setOffline(false)

  assert.deepEqual(errors, [])
  assert.ok(audited >= 38 && passed > 0, 'la revisión de accesibilidad no corrió')
  console.log(`Accesibilidad: ${audited} revisiones, ${passed} reglas superadas, 0 faltas`)
  console.log('Prueba de humo: OK')
} catch (error) {
  console.error(`En ${screen}:`, error.message, errors)
  process.exitCode = 1
} finally {
  await browser.close()
  await server.close()
}
