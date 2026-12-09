import type { LucideIcon } from 'lucide-react'
import { CircleCheckIcon, CircleDashedIcon, TimerIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TaskStatus } from '../types'

const statusIcons: Record<TaskStatus, LucideIcon> = {
  todo: CircleDashedIcon,
  in_progress: TimerIcon,
  done: CircleCheckIcon,
}

const statusStyles: Record<TaskStatus, string> = {
  todo: 'bg-slate-100 text-slate-500 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-400/10',
  in_progress:
    'bg-sky-50 text-sky-600 ring-sky-500/15 dark:bg-sky-950 dark:text-sky-300 dark:ring-sky-400/10',
  done: 'bg-emerald-50 text-emerald-600 ring-emerald-500/15 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-400/10',
}

interface TaskStatusIconProps {
  status: TaskStatus
  className?: string
}

export function TaskStatusIcon({ status, className }: TaskStatusIconProps) {
  const Icon = statusIcons[status]

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
        statusStyles[status],
        className,
      )}
    >
      <Icon className="size-4" />
    </span>
  )
}
