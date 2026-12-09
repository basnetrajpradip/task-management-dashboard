import { useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/common/PageHeader'
import { todayDateString } from '@/lib/date'
import { useCreateTask } from '../api/tasks.mutations'
import type { TaskFormValues } from '../types'
import { TaskForm } from './TaskForm'

function createDefaultValues(): TaskFormValues {
  return {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: todayDateString(),
    assignedTo: '',
  }
}

export function NewTaskPage() {
  const search = useSearch({ from: '/tasks/new' })
  const navigate = useNavigate()
  const createTask = useCreateTask()
  const [defaultValues] = useState(createDefaultValues)

  async function handleSubmit(values: TaskFormValues) {
    await createTask.mutateAsync(values)
  }

  function handleSaved() {
    void navigate({ to: '/tasks', search })
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeader
        title="New task"
        description="Add the details for the work that needs to happen."
      />
      <Card className="shadow-sm ring-foreground/5">
        <CardContent>
          <TaskForm
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            onSaved={handleSaved}
            isSubmitting={createTask.isPending}
            submitLabel="Create task"
            cancelSearch={search}
          />
        </CardContent>
      </Card>
    </div>
  )
}
