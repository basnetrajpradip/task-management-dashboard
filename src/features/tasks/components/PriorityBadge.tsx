import { Badge } from '@/components/ui/badge'
import type { TaskPriority } from '../types'
import { cn } from '@/lib/utils'

const priorityLabels: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-slate-100 text-slate-600 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-400/10',
  medium:
    'bg-amber-50 text-amber-700 ring-amber-500/15 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-400/10',
  high: 'bg-red-50 text-red-700 ring-red-500/15 dark:bg-red-950 dark:text-red-200 dark:ring-red-400/10',
}

interface PriorityBadgeProps {
  priority: TaskPriority
  className?: string
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1.5 border-0 py-0.5 ring-1 ring-inset',
        priorityStyles[priority],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {priorityLabels[priority]}
    </Badge>
  )
}
