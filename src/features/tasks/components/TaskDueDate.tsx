import { CalendarDaysIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatDate, isOverdue } from '@/lib/date'
import { cn } from '@/lib/utils'
import type { Task } from '../types'

interface TaskDueDateProps {
  task: Task
  className?: string
}

export function TaskDueDate({ task, className }: TaskDueDateProps) {
  const overdue = task.status !== 'done' && isOverdue(task.dueDate)

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <CalendarDaysIcon
        aria-hidden="true"
        className={cn(
          'size-3.5 shrink-0',
          overdue ? 'text-destructive/70' : 'text-muted-foreground',
        )}
      />
      <span
        className={cn(
          'text-sm',
          overdue ? 'font-medium text-destructive' : 'text-muted-foreground',
        )}
      >
        {formatDate(task.dueDate)}
      </span>
      {overdue ? (
        <Badge
          variant="outline"
          className="h-5 border-0 bg-red-50 text-red-700 ring-1 ring-red-500/15 ring-inset dark:bg-red-950 dark:text-red-200 dark:ring-red-400/10"
        >
          Overdue
        </Badge>
      ) : null}
    </span>
  )
}
