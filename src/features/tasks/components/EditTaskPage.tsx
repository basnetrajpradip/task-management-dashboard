import { useNavigate, useSearch } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/common/PageHeader'
import { useUpdateTask } from '../api/tasks.mutations'
import { taskDetailQuery } from '../api/tasks.queries'
import type { TaskFormValues } from '../types'
import { TaskForm } from './TaskForm'

interface EditTaskPageProps {
  taskId: string
}

export function EditTaskPage({ taskId }: EditTaskPageProps) {
  const search = useSearch({ from: '/tasks/$taskId/edit' })
  const navigate = useNavigate()
  const updateTask = useUpdateTask()
  const { data: task } = useSuspenseQuery(taskDetailQuery(taskId))

  async function handleSubmit(values: TaskFormValues) {
    await updateTask.mutateAsync({ id: taskId, values })
  }

  function handleSaved() {
    void navigate({ to: '/tasks', search })
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeader
        title="Edit task"
        description="Update the details and save your changes."
      />
      <Card className="shadow-sm ring-foreground/5">
        <CardContent>
          <TaskForm
            defaultValues={task}
            onSubmit={handleSubmit}
            onSaved={handleSaved}
            isSubmitting={updateTask.isPending}
            submitLabel="Save changes"
            cancelSearch={search}
          />
        </CardContent>
      </Card>
    </div>
  )
}
