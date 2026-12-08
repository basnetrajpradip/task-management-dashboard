import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { Loader2Icon } from 'lucide-react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import type { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { taskFormSchema } from '../schemas/task.schema'
import type {
  TaskFilters,
  TaskFormValues,
  TaskPriority,
  TaskStatus,
} from '../types'

type TaskFormInput = z.input<typeof taskFormSchema>

const DESCRIPTION_MAX_LENGTH = 500
const TITLE_MAX_LENGTH = 100
const ASSIGNEE_MAX_LENGTH = 50

const statusOptions: Array<{ value: TaskStatus; label: string }> = [
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

const priorityOptions: Array<{ value: TaskPriority; label: string }> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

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
  const description =
    useWatch({ control: form.control, name: 'description' }) ?? ''
  const pending = isSubmitting || isFormSubmitting

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(async (values) => {
        await onSubmit(values)
      })}
      className="space-y-6"
    >
      <FieldGroup>
        <Field data-invalid={Boolean(errors.title) || undefined}>
          <FieldLabel htmlFor="task-title">Title</FieldLabel>
          <Input
            id="task-title"
            maxLength={TITLE_MAX_LENGTH}
            placeholder="What needs to be done?"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
            {...form.register('title')}
          />
          <FieldError id="task-title-error">{errors.title?.message}</FieldError>
        </Field>

        <Field data-invalid={Boolean(errors.description) || undefined}>
          <div className="flex items-center justify-between gap-2">
            <FieldLabel htmlFor="task-description">Description</FieldLabel>
            <span
              id="task-description-counter"
              className="text-xs text-muted-foreground"
            >
              {description.length}/{DESCRIPTION_MAX_LENGTH}
            </span>
          </div>
          <Textarea
            id="task-description"
            rows={4}
            maxLength={DESCRIPTION_MAX_LENGTH}
            placeholder="Add context, links or acceptance criteria"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? 'task-description-error task-description-counter'
                : 'task-description-counter'
            }
            {...form.register('description')}
          />
          <FieldError id="task-description-error">
            {errors.description?.message}
          </FieldError>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.status) || undefined}>
            <FieldLabel htmlFor="task-status">Status</FieldLabel>
            <Controller
              control={form.control}
              name="status"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="task-status"
                    className="w-full"
                    aria-invalid={Boolean(errors.status)}
                    aria-describedby={
                      errors.status ? 'task-status-error' : undefined
                    }
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError id="task-status-error">
              {errors.status?.message}
            </FieldError>
          </Field>

          <Field data-invalid={Boolean(errors.priority) || undefined}>
            <FieldLabel htmlFor="task-priority">Priority</FieldLabel>
            <Controller
              control={form.control}
              name="priority"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="task-priority"
                    className="w-full"
                    aria-invalid={Boolean(errors.priority)}
                    aria-describedby={
                      errors.priority ? 'task-priority-error' : undefined
                    }
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorityOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError id="task-priority-error">
              {errors.priority?.message}
            </FieldError>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.dueDate) || undefined}>
            <FieldLabel htmlFor="task-due-date">Due date</FieldLabel>
            <Input
              id="task-due-date"
              type="date"
              aria-invalid={Boolean(errors.dueDate)}
              aria-describedby={
                errors.dueDate ? 'task-due-date-error' : undefined
              }
              {...form.register('dueDate')}
            />
            <FieldError id="task-due-date-error">
              {errors.dueDate?.message}
            </FieldError>
          </Field>

          <Field data-invalid={Boolean(errors.assignedTo) || undefined}>
            <FieldLabel htmlFor="task-assignee">Assigned to</FieldLabel>
            <Input
              id="task-assignee"
              maxLength={ASSIGNEE_MAX_LENGTH}
              placeholder="Leave empty if unassigned"
              aria-invalid={Boolean(errors.assignedTo)}
              aria-describedby={
                errors.assignedTo ? 'task-assignee-error' : undefined
              }
              {...form.register('assignedTo')}
            />
            <FieldError id="task-assignee-error">
              {errors.assignedTo?.message}
            </FieldError>
          </Field>
        </div>
      </FieldGroup>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" asChild>
          <Link to="/tasks" search={cancelSearch}>
            Cancel
          </Link>
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2Icon className="animate-spin" /> : null}
          {pending ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
