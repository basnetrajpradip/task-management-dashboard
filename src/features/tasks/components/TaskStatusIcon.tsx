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
  todo: 'bg-muted text-muted-foreground ring-border',
  in_progress: 'bg-foreground text-background ring-foreground/10',
  done: 'bg-primary text-primary-foreground ring-primary/25',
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
