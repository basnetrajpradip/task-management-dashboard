import { Badge } from '@/components/ui/badge'
import type { TaskStatus } from '../types'
import { cn } from '@/lib/utils'

const statusLabels: Record<TaskStatus, string> = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
}

const statusStyles: Record<TaskStatus, string> = {
  todo: 'bg-slate-100 text-slate-600 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-400/10',
  in_progress:
    'bg-sky-50 text-sky-700 ring-sky-500/15 dark:bg-sky-950 dark:text-sky-200 dark:ring-sky-400/10',
  done: 'bg-emerald-50 text-emerald-700 ring-emerald-500/15 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-400/10',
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
