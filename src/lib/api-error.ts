import axios from 'axios'

export class ApiError extends Error {
  readonly status: number
  readonly fieldErrors?: Record<string, string>

  constructor(
    status: number,
    message: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

function readMessage(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

function readFieldErrors(value: unknown): Record<string, string> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined
  }

  const fieldErrors: Record<string, string> = {}

  for (const [field, message] of Object.entries(value)) {
    const text = readMessage(message)
    if (text) fieldErrors[field] = text
  }

  return Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (axios.isAxiosError(error)) {
    const payload: unknown = error.response?.data
    const body =
      typeof payload === 'object' && payload !== null && !Array.isArray(payload)
        ? (payload as Record<string, unknown>)
        : undefined

    const fallback = error.response
      ? `Request failed with status ${error.response.status}`
      : 'Network request failed'

    return new ApiError(
      error.response?.status ?? 0,
      readMessage(body?.message) ?? fallback,
      readFieldErrors(body?.errors),
    )
  }

  return new ApiError(
    0,
    error instanceof Error ? error.message : 'Unexpected error',
  )
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}
