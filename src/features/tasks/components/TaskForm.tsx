import { zodResolver } from '@hookform/resolvers/zod'
import { useBlocker } from '@tanstack/react-router'
import { AlertTriangleIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { FieldGroup } from '@/components/ui/field'
import { isApiError } from '@/lib/api-error'
import { taskFormSchema } from '../schemas/task.schema'
import type { TaskFilters, TaskFormInput, TaskFormValues } from '../types'
import { DiscardChangesDialog } from './DiscardChangesDialog'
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
  onSaved: () => void
  isSubmitting: boolean
  submitLabel: string
  cancelSearch: TaskFilters
}

export function TaskForm({
  defaultValues,
  onSubmit,
  onSaved,
  isSubmitting,
  submitLabel,
  cancelSearch,
}: TaskFormProps) {
  const form = useForm<TaskFormInput, unknown, TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues,
  })
  const { errors, isSubmitting: isFormSubmitting } = form.formState
  const isDirty = form.formState.isDirty
  const [allowNavigation, setAllowNavigation] = useState(false)
  const [focusBeforeBlock, setFocusBeforeBlock] = useState<HTMLElement | null>(
    null,
  )
  const pending = isSubmitting || isFormSubmitting
  const serverError = errors.root?.serverError?.message
  const blocker = useBlocker({
    shouldBlockFn: () => {
      if (!form.formState.isDirty || allowNavigation) return false

      const activeElement = document.activeElement
      setFocusBeforeBlock(
        activeElement instanceof HTMLElement ? activeElement : null,
      )

      return true
    },
    withResolver: true,
    enableBeforeUnload: isDirty && !allowNavigation,
  })

  useEffect(() => {
    if (allowNavigation) onSaved()
  }, [allowNavigation, onSaved])

  async function handleFormSubmit(values: TaskFormValues) {
    try {
      await onSubmit(values)
      form.reset(values)
      setAllowNavigation(true)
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
    <>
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

      {blocker.status === 'blocked' ? (
        <DiscardChangesDialog
          open
          focusTarget={focusBeforeBlock}
          onClose={blocker.reset}
          onDiscard={blocker.proceed}
        />
      ) : null}
    </>
  )
}
