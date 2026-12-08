import { Suspense } from 'react'
import {
  createFileRoute,
  notFound,
  stripSearchParams,
} from '@tanstack/react-router'
import { EditTaskPage } from '@/features/tasks/components/EditTaskPage'
import { TaskFormSkeleton } from '@/features/tasks/components/TaskFormSkeleton'
import { TaskNotFound } from '@/features/tasks/components/TaskNotFound'
import { taskDetailQuery } from '@/features/tasks/api/tasks.queries'
import {
  taskSearchDefaults,
  taskSearchSchema,
} from '@/features/tasks/schemas/task.schema'
import { isApiError } from '@/lib/api-error'

export const Route = createFileRoute('/tasks/$taskId/edit')({
  validateSearch: taskSearchSchema,
  search: {
    middlewares: [stripSearchParams(taskSearchDefaults)],
  },
  loader: async ({ context, params }) => {
    try {
      await context.queryClient.ensureQueryData(taskDetailQuery(params.taskId))
    } catch (error) {
      if (isApiError(error) && error.status === 404) throw notFound()
      throw error
    }
  },
  component: EditTaskRoute,
  notFoundComponent: TaskNotFound,
})

function EditTaskRoute() {
  const { taskId } = Route.useParams()

  return (
    <Suspense fallback={<TaskFormSkeleton />}>
      <EditTaskPage taskId={taskId} />
    </Suspense>
  )
}
