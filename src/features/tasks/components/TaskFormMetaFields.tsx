import { Controller, type UseFormReturn } from 'react-hook-form'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TASK_ASSIGNEE_MAX_LENGTH } from '../schemas/task.schema'
import type {
  TaskFormInput,
  TaskFormValues,
  TaskPriority,
  TaskStatus,
} from '../types'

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

interface TaskFormMetaFieldsProps {
  form: UseFormReturn<TaskFormInput, unknown, TaskFormValues>
}

export function TaskFormMetaFields({ form }: TaskFormMetaFieldsProps) {
  const { errors } = form.formState

  return (
    <>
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
            maxLength={TASK_ASSIGNEE_MAX_LENGTH}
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
    </>
  )
}
