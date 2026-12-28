/** Error carrying an HTTP status and a stable machine-readable code. */
export class StudioError extends Error {
  readonly status: number
  readonly code: string

  constructor(message: string, code = 'STUDIO_ERROR', status = 500) {
    super(message)
    this.name = 'StudioError'
    this.code = code
    this.status = status
  }
}
