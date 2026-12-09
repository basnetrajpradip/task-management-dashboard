import { useWatch, type UseFormReturn } from 'react-hook-form'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_TITLE_MAX_LENGTH,
} from '../schemas/task.schema'
import type { TaskFormInput, TaskFormValues } from '../types'

interface TaskFormDetailsFieldsProps {
  form: UseFormReturn<TaskFormInput, unknown, TaskFormValues>
}

export function TaskFormDetailsFields({ form }: TaskFormDetailsFieldsProps) {
  const { errors } = form.formState
  const description =
    useWatch({ control: form.control, name: 'description' }) ?? ''

  return (
    <>
      <Field data-invalid={Boolean(errors.title) || undefined}>
        <FieldLabel htmlFor="task-title">Title</FieldLabel>
        <Input
          id="task-title"
          maxLength={TASK_TITLE_MAX_LENGTH}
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
            {description.length}/{TASK_DESCRIPTION_MAX_LENGTH}
          </span>
        </div>
        <Textarea
          id="task-description"
          rows={4}
          maxLength={TASK_DESCRIPTION_MAX_LENGTH}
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
    </>
  )
}
