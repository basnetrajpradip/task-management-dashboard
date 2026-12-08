import { http, HttpResponse } from 'msw'
import type { z } from 'zod'
import {
  taskFormSchema,
  taskSearchSchema,
} from '@/features/tasks/schemas/task.schema'
import type { TaskListResponse } from '@/features/tasks/types'
import {
  findTaskById,
  getTasks,
  hasTaskWithTitle,
  insertTask,
  removeTask,
  replaceTask,
} from './db'
import { shouldSimulateFailure, simulateLatency } from './simulation'

const DEFAULT_PAGE_SIZE = 10
const MAX_PAGE_SIZE = 100

function validationErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {}

  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string' && !(field in errors)) {
      errors[field] = issue.message
    }
  }

  return errors
}

function validationResponse(error: z.ZodError): Response {
  return HttpResponse.json(
    { message: 'Validation failed', errors: validationErrors(error) },
    { status: 422 },
  )
}

function notFoundResponse(): Response {
  return HttpResponse.json({ message: 'Task not found' }, { status: 404 })
}

async function simulateResponseFailure(): Promise<Response | undefined> {
  await simulateLatency()

  if (!shouldSimulateFailure()) return undefined

  return HttpResponse.json(
    {
      message:
        'The mock API failed on purpose. Lower or remove the mock:failRate flag to recover.',
    },
    { status: 500 },
  )
}

function readId(value: string | readonly string[] | undefined): string {
  return typeof value === 'string' ? value : ''
}

function readPageSize(value: string | null): number {
  const size = Number(value)

  if (!Number.isInteger(size) || size < 1) return DEFAULT_PAGE_SIZE

  return Math.min(size, MAX_PAGE_SIZE)
}

async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json()
  } catch {
    return null
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value))
    return null

  return value as Record<string, unknown>
}

export const handlers = [
  http.get('/api/tasks', async ({ request }) => {
    const failure = await simulateResponseFailure()
    if (failure) return failure

    const url = new URL(request.url)
    const filters = taskSearchSchema.parse(Object.fromEntries(url.searchParams))
    const limit = readPageSize(url.searchParams.get('limit'))
    const query = filters.q.toLowerCase()

    const filtered = getTasks().filter((task) => {
      const matchesQuery =
        query === '' || task.title.toLowerCase().includes(query)
      const matchesStatus =
        filters.status === 'all' || task.status === filters.status
      const matchesPriority =
        filters.priority === 'all' || task.priority === filters.priority

      return matchesQuery && matchesStatus && matchesPriority
    })

    const direction = filters.order === 'asc' ? 1 : -1
    const sorted = [...filtered].sort((left, right) => {
      const byField = left[filters.sortBy].localeCompare(right[filters.sortBy])

      return byField * direction || left.id.localeCompare(right.id)
    })

    const total = sorted.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const page = Math.min(filters.page, totalPages)
    const start = (page - 1) * limit

    const response: TaskListResponse = {
      data: sorted.slice(start, start + limit),
      meta: { total, page, limit, totalPages },
    }

    return HttpResponse.json(response)
  }),

  http.get('/api/tasks/:id', async ({ params }) => {
    const failure = await simulateResponseFailure()
    if (failure) return failure

    const task = findTaskById(readId(params.id))
    if (!task) return notFoundResponse()

    return HttpResponse.json(task)
  }),

  http.post('/api/tasks', async ({ request }) => {
    const failure = await simulateResponseFailure()
    if (failure) return failure

    const result = taskFormSchema.safeParse(await readJson(request))
    if (!result.success) return validationResponse(result.error)

    if (hasTaskWithTitle(result.data.title)) {
      return HttpResponse.json(
        {
          message: 'Validation failed',
          errors: { title: 'A task with this title already exists' },
        },
        { status: 422 },
      )
    }

    return HttpResponse.json(insertTask(result.data), { status: 201 })
  }),

  http.patch('/api/tasks/:id', async ({ params, request }) => {
    const failure = await simulateResponseFailure()
    if (failure) return failure

    const id = readId(params.id)
    const existing = findTaskById(id)
    if (!existing) return notFoundResponse()

    const patch = asRecord(await readJson(request))
    if (!patch) {
      return HttpResponse.json(
        { message: 'Request body must be a JSON object' },
        { status: 422 },
      )
    }

    const result = taskFormSchema.safeParse({ ...existing, ...patch })
    if (!result.success) return validationResponse(result.error)

    if (hasTaskWithTitle(result.data.title, id)) {
      return HttpResponse.json(
        {
          message: 'Validation failed',
          errors: { title: 'A task with this title already exists' },
        },
        { status: 422 },
      )
    }

    const updated = replaceTask(id, result.data)
    if (!updated) return notFoundResponse()

    return HttpResponse.json(updated)
  }),

  http.delete('/api/tasks/:id', async ({ params }) => {
    const failure = await simulateResponseFailure()
    if (failure) return failure

    if (!removeTask(readId(params.id))) return notFoundResponse()

    return new HttpResponse(null, { status: 204 })
  }),
]
