import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { QueryErrorBoundary } from '@/components/common/QueryErrorBoundary'
import { NewTaskPage } from '@/features/tasks/components/NewTaskPage'
import {
  taskSearchDefaults,
  taskSearchSchema,
} from '@/features/tasks/schemas/task.schema'

export const Route = createFileRoute('/tasks/new')({
  validateSearch: taskSearchSchema,
  search: {
    middlewares: [stripSearchParams(taskSearchDefaults)],
  },
  component: NewTaskRoute,
})

function NewTaskRoute() {
  return (
    <QueryErrorBoundary title="Could not open the task form">
      <NewTaskPage />
    </QueryErrorBoundary>
  )
}
