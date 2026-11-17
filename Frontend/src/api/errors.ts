export class ApiError extends Error {
  status: number; code: string; details: string[] | null
  constructor(status: number, code: string, message: string, details: string[] | null = null) {
    super(message); this.status = status; this.code = code; this.details = details
  }
}