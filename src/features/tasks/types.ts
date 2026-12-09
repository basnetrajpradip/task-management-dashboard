import type { ReactNode } from 'react'
import type { z } from 'zod'
import type {
  taskFormSchema,
  taskPrioritySchema,
  taskSchema,
  taskSearchSchema,
  taskStatusSchema,
} from './schemas/task.schema'

export type Task = z.infer<typeof taskSchema>
export type TaskStatus = z.infer<typeof taskStatusSchema>
export type TaskPriority = z.infer<typeof taskPrioritySchema>
export type TaskFormValues = z.infer<typeof taskFormSchema>
export type TaskFormInput = z.input<typeof taskFormSchema>
export type TaskFilters = z.infer<typeof taskSearchSchema>
export type TaskRowActions = (task: Task) => ReactNode

export interface TaskListMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface TaskListResponse {
  data: Task[]
  meta: TaskListMeta
}
