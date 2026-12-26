export type Level = 'T' | 'J' | 'SSR' | 'SR' | 'X'

export interface ModuleInfo {
  id: string
  title: string
  level: Level
  stage: number
  topics: string
  practice: string
}

export interface StageInfo {
  number: number
  title: string
  goal: string
  modules: ModuleInfo[]
}

interface Base {
  id: string
  prompt: string
  hints?: string[]
  explanation: string
}

export type Option = string | { text: string; feedback?: string }

export type TerminalCheck = { label?: string } & (
  | { kind: 'file'; path: string; equals?: string; contains?: string }
  | { kind: 'dir'; path: string }
  | { kind: 'missing'; path: string }
  | { kind: 'cwd'; path: string }
  | { kind: 'output'; equals: string }
  | { kind: 'used'; command: string }
)

export interface TerminalSetup {
  cwd?: string
  dirs?: string[]
  files?: Record<string, string>
}

export type DrillKind =
  'bin-dec' | 'dec-bin' | 'hex-dec' | 'dec-hex' | 'units' | 'logic' | 'percent'

export interface Process {
  pid: number
  name: string
  cpu: number
  ramMb: number
  /** Terminarlo rompe algo: es del sistema o el usuario lo necesita. */
  keep?: string
}

export interface HttpGoal {
  method: string
  path: string
  status: number
}

/**
 * Unión discriminada por `type`: TypeScript obliga a tratar cada tipo de
 * ejercicio, así que agregar uno nuevo sin corrector no compila.
 */
export type Exercise =
  | (Base & { type: 'choice'; options: Option[]; answer: number })
  | (Base & { type: 'multi'; options: Option[]; answers: number[] })
  | (Base & { type: 'numeric'; answer: number; unit?: string })
  | (Base & { type: 'text'; accept: string[] })
  | (Base & { type: 'order'; items: string[] })
  | (Base & { type: 'match'; categories: string[]; items: { text: string; category: string }[] })
  | (Base & { type: 'drill'; drill: DrillKind; rounds: number })
  | (Base & { type: 'terminal'; setup: TerminalSetup; checks: TerminalCheck[]; solution: string[] })
  | (Base & {
      type: 'python'
      starter: string
      solution: string
      tests: string
      files?: Record<string, string>
    })
  | (Base & { type: 'regex'; match: string[]; reject: string[]; solution: string })
  | (Base & { type: 'explorer'; setup: TerminalSetup; checks: TerminalCheck[]; solution: string[] })
  | (Base & { type: 'http'; goal: HttpGoal; solution: string })
  | (Base & {
      type: 'processes'
      ramMb: number
      processes: Process[]
      goal: { ramPct: number; cpuPct: number }
      solution: number[]
    })
