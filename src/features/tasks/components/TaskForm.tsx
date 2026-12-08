import { zodResolver } from '@hookform/resolvers/zod'
import { AlertTriangleIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { FieldGroup } from '@/components/ui/field'
import { isApiError } from '@/lib/api-error'
import { taskFormSchema } from '../schemas/task.schema'
import type { TaskFilters, TaskFormInput, TaskFormValues } from '../types'
import { TaskFormActions } from './TaskFormActions'
import { TaskFormDetailsFields } from './TaskFormDetailsFields'
import { TaskFormMetaFields } from './TaskFormMetaFields'

const taskFormFields = [
  'title',
  'description',
  'status',
  'priority',
  'dueDate',
  'assignedTo',
] as const

type TaskFormField = (typeof taskFormFields)[number]

function isTaskFormField(value: string): value is TaskFormField {
  return taskFormFields.some((field) => field === value)
}

interface TaskFormProps {
  defaultValues: TaskFormValues
  onSubmit: (values: TaskFormValues) => Promise<void>
  isSubmitting: boolean
  submitLabel: string
  cancelSearch: TaskFilters
}

export function TaskForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel,
  cancelSearch,
}: TaskFormProps) {
  const form = useForm<TaskFormInput, unknown, TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues,
  })
  const { errors, isSubmitting: isFormSubmitting } = form.formState
  const pending = isSubmitting || isFormSubmitting
  const serverError = errors.root?.serverError?.message

  async function handleFormSubmit(values: TaskFormValues) {
    try {
      await onSubmit(values)
    } catch (error) {
      if (isApiError(error) && error.fieldErrors) {
        let shouldFocus = true

        for (const [field, message] of Object.entries(error.fieldErrors)) {
          if (!isTaskFormField(field)) continue

          form.setError(field, { type: 'server', message }, { shouldFocus })
          shouldFocus = false
        }

        if (!shouldFocus) return
      }

      form.setError('root.serverError', {
        type: 'server',
        message:
          error instanceof Error ? error.message : 'Could not save the task.',
      })
    }
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(handleFormSubmit)}
      className="space-y-6"
    >
      {serverError ? (
        <Alert variant="destructive">
          <AlertTriangleIcon />
          <AlertTitle>Could not save the task</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      ) : null}

      <FieldGroup>
        <TaskFormDetailsFields form={form} />
        <TaskFormMetaFields form={form} />
      </FieldGroup>

      <TaskFormActions
        pending={pending}
        submitLabel={submitLabel}
        cancelSearch={cancelSearch}
      />
    </form>
  )
}
