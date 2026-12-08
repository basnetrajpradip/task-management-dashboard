import { z } from 'zod'

export const taskStatusSchema = z.enum(['todo', 'in_progress', 'done'])
export const taskPrioritySchema = z.enum(['low', 'medium', 'high'])

export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  description: z
    .string()
    .trim()
    .max(500, 'Description must be at most 500 characters')
    .default(''),
  status: taskStatusSchema,
  priority: taskPrioritySchema,
  dueDate: z.iso.date(),
  assignedTo: z
    .string()
    .trim()
    .max(50, 'Assignee must be at most 50 characters')
    .default(''),
})

export const taskSchema = taskFormSchema.extend({
  id: z.string().min(1),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})

export const taskSearchSchema = z.object({
  q: z.string().trim().catch(''),
  status: taskStatusSchema.or(z.literal('all')).catch('all'),
  priority: taskPrioritySchema.or(z.literal('all')).catch('all'),
  sortBy: z.enum(['dueDate', 'createdAt']).catch('dueDate'),
  order: z.enum(['asc', 'desc']).catch('asc'),
  page: z.coerce.number().int().min(1).catch(1),
})
