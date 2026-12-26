import { describe, expect, it } from 'vitest'
import { runChecks } from '../src/engines/terminal/check'
import { Shell } from '../src/engines/terminal/shell'

const shell = () =>
  new Shell({
    files: { 'datos/ventas.csv': 'suc,monto\nsur,30\nnorte,100\nsur,5', 'notas.txt': 'hola' },
  })

const out = (s: Shell, line: string) => s.run(line).out

describe('terminal simulada', () => {
  it('navega con rutas relativas y absolutas', () => {
    const s = shell()
    expect(out(s, 'pwd')).toBe('/home/alumno\n')
    s.run('cd datos')
    expect(out(s, 'pwd; ls')).toBe('/home/alumno/datos\nventas.csv\n')
    s.run('cd ..')
    expect(out(s, 'ls -F')).toBe('datos/  notas.txt\n')
    s.run('cd /')
    expect(out(s, 'ls')).toBe('home\n')
  })
  it('crea, copia, mueve y borra', () => {
    const s = shell()
    s.run('mkdir -p a/b && cp notas.txt a/b/ && mv notas.txt a/otra.txt')
    expect(out(s, 'cat a/b/notas.txt a/otra.txt')).toBe('hola\nhola\n')
    expect(s.run('rm a').err).toContain('rm -r')
    s.run('rm -r a')
    expect(s.run('ls a').err).toContain('No existe')
  })
  it('encadena tuberías y redirige', () => {
    const s = shell()
    expect(out(s, 'tail -n 3 datos/ventas.csv | cut -d , -f 1 | sort | uniq -c')).toBe(
      '      1 norte\n      2 sur\n',
    )
    s.run('grep sur datos/ventas.csv > sur.txt')
    s.run('echo fin >> sur.txt')
    expect(out(s, 'wc -l < sur.txt')).toBe('3\n')
    expect(out(s, 'cat sur.txt | sort -t , -k 2 -n')).toBe('fin\nsur,5\nsur,30\n')
  })
  it('expande comodines y variables, salvo entre comillas simples', () => {
    const s = shell()
    s.run('touch a.log b.log')
    expect(out(s, 'echo *.log')).toBe('a.log b.log\n')
    expect(out(s, 'echo \'*.log $HOME\' "$USER"')).toBe('*.log $HOME alumno\n')
    expect(out(s, 'find . -name "*.csv"')).toBe('./datos/ventas.csv\n')
  })
  it('&& se detiene si el comando anterior falla', () => {
    expect(shell().run('cat nada && echo no').out).toBe('')
    expect(shell().run('cat nada ; echo si').out).toBe('si\n')
  })
  it('no confunde nombres heredados de JavaScript con comandos o variables', () => {
    const s = shell()
    for (const name of ['constructor', 'toString', '__proto__'])
      expect(s.run(name).err).toContain('comando no encontrado')
    expect(s.run('man constructor').err).toContain('no hay manual')
    expect(out(s, 'echo $constructor')).toBe('\n')
  })
  it('corrige por el estado final', () => {
    const s = shell()
    const checks = [{ kind: 'file', path: 'x/y.txt', contains: 'ok' } as const]
    expect(runChecks(s, checks)[0].passed).toBe(false)
    s.run('mkdir x; cd x; echo ok > y.txt')
    // El alumno quedó dentro de x/: las rutas del corrector no deben moverse con él.
    expect(runChecks(s, checks)[0].passed).toBe(true)
  })
  it('completa con Tab', () => {
    const s = shell()
    expect(s.complete('cat no')).toEqual(['cat notas.txt '])
    expect(s.complete('cd da')).toEqual(['cd datos/'])
  })
})

/** Lo que las lecciones de la etapa 1 enseñan debe funcionar en el simulador. */
describe('comandos de las lecciones', () => {
  it.each([
    'pwd',
    'ls',
    'ls -l',
    'ls -a',
    'cd datos',
    'cd ..',
    'cd',
    'mkdir -p a/b',
    'touch notas2.txt',
    'cp notas.txt copia.txt',
    'cp -r datos respaldo',
    'mv notas.txt otra.txt',
    'cat notas.txt',
    'cat -n notas.txt',
    'ls *.txt',
    'history',
    'help',
    'man ls',
    'head -n 5 datos/ventas.csv',
    'tail -n 5 datos/ventas.csv',
    'wc -l datos/ventas.csv',
    'grep -i SUR datos/ventas.csv',
    'grep -v sur datos/ventas.csv',
    'grep -c sur datos/ventas.csv',
    'grep -n sur datos/ventas.csv',
    'grep -r sur datos',
    'grep -E "s[uv]r" datos/ventas.csv',
    'find . -name "*.csv"',
    'cut -d , -f 2 datos/ventas.csv | sort | uniq -c | sort -nr',
    'sort -r datos/ventas.csv',
    'sort < datos/ventas.csv',
    'rm notas.txt',
    'rm -r datos',
  ])('%s', (line) => {
    expect(shell().run(line).err).toBe('')
  })
})
