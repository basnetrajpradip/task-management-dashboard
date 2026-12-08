import { apiClient } from '@/lib/axios'
import type {
  Task,
  TaskFilters,
  TaskFormValues,
  TaskListResponse,
} from '../types'

export const TASK_PAGE_SIZE = 10

export async function fetchTasks(
  filters: TaskFilters,
): Promise<TaskListResponse> {
  const { data } = await apiClient.get<TaskListResponse>('/tasks', {
    params: { ...filters, limit: TASK_PAGE_SIZE },
  })

  return data
}

export async function fetchTask(id: string): Promise<Task> {
  const { data } = await apiClient.get<Task>(`/tasks/${id}`)

  return data
}

export async function createTask(values: TaskFormValues): Promise<Task> {
  const { data } = await apiClient.post<Task>('/tasks', values)

  return data
}

export async function updateTask(
  id: string,
  values: TaskFormValues,
): Promise<Task> {
  const { data } = await apiClient.patch<Task>(`/tasks/${id}`, values)

  return data
}

export async function deleteTask(id: string): Promise<void> {
  await apiClient.delete(`/tasks/${id}`)
}
