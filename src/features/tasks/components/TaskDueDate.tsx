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
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'text-sm',
          overdue ? 'font-medium text-destructive' : 'text-muted-foreground',
        )}
      >
        {formatDate(task.dueDate)}
      </span>
      {overdue ? (
        <Badge variant="destructive" className="h-5">
          Overdue
        </Badge>
      ) : null}
    </span>
  )
}
