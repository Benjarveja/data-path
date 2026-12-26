export interface PyResult {
  ok: boolean
  stdout: string
  error: { type: string; message: string; line: number | null } | null
  tests: { source: string; passed: boolean; message: string }[]
}
export interface RunRequest {
  code: string
  tests?: string
  stdin?: string
  files?: Record<string, string>
}
export type WorkerReply =
  { kind: 'ready' } | { kind: 'result'; result: PyResult } | { kind: 'fatal'; message: string }
