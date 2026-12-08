import { taskSchema } from '@/features/tasks/schemas/task.schema'
import type { Task, TaskFormValues } from '@/features/tasks/types'
import { createSeedTasks } from './seed'

const STORAGE_KEY = 'task-management:tasks'

let tasks: Task[] | null = null

function getStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

function readStoredTasks(): Task[] | null {
  const raw = getStorage()?.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    const result = taskSchema.array().safeParse(JSON.parse(raw))

    return result.success ? result.data : null
  } catch {
    return null
  }
}

function writeStoredTasks(next: Task[]): void {
  try {
    getStorage()?.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be unavailable in private browsing; the in-memory store still works.
    return
  }
}

function hydrate(): Task[] {
  if (tasks) return tasks

  const stored = readStoredTasks()
  tasks = stored ?? createSeedTasks()

  if (!stored) writeStoredTasks(tasks)

  return tasks
}

export function getTasks(): Task[] {
  return [...hydrate()]
}

export function findTaskById(id: string): Task | undefined {
  return hydrate().find((task) => task.id === id)
}

export function hasTaskWithTitle(title: string, excludeId?: string): boolean {
  const normalized = title.trim().toLowerCase()

  return hydrate().some(
    (task) => task.id !== excludeId && task.title.toLowerCase() === normalized,
  )
}

export function insertTask(values: TaskFormValues): Task {
  const now = new Date().toISOString()
  const task: Task = {
    ...values,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }

  tasks = [...hydrate(), task]
  writeStoredTasks(tasks)

  return task
}

export function replaceTask(
  id: string,
  values: TaskFormValues,
): Task | undefined {
  const existing = findTaskById(id)
  if (!existing) return undefined

  const updated: Task = {
    ...existing,
    ...values,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  }

  tasks = hydrate().map((task) => (task.id === id ? updated : task))
  writeStoredTasks(tasks)

  return updated
}

export function removeTask(id: string): boolean {
  const current = hydrate()
  const next = current.filter((task) => task.id !== id)

  if (next.length === current.length) return false

  tasks = next
  writeStoredTasks(tasks)

  return true
}

export function resetTaskStore(): Task[] {
  tasks = createSeedTasks()
  writeStoredTasks(tasks)

  return [...tasks]
}
