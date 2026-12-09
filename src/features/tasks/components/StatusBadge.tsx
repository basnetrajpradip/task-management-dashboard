import { Badge } from '@/components/ui/badge'
import type { TaskStatus } from '../types'
import { cn } from '@/lib/utils'

const statusLabels: Record<TaskStatus, string> = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
}

const statusStyles: Record<TaskStatus, string> = {
  todo: 'bg-muted text-muted-foreground ring-border',
  in_progress: 'bg-foreground text-background ring-foreground/10',
  done: 'bg-primary text-primary-foreground ring-primary/30',
}

interface StatusBadgeProps {
  status: TaskStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1.5 border-0 py-0.5 ring-1 ring-inset',
        statusStyles[status],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </Badge>
  )
}
