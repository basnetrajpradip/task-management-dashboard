import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { TaskListPage } from '@/features/tasks/components/TaskListPage'
import {
  taskSearchDefaults,
  taskSearchSchema,
} from '@/features/tasks/schemas/task.schema'

export const Route = createFileRoute('/tasks/')({
  validateSearch: taskSearchSchema,
  search: {
    middlewares: [stripSearchParams(taskSearchDefaults)],
  },
  component: TaskListPage,
})
