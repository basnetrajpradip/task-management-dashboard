import { UserRoundIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}

interface TaskAssigneeProps {
  name: string
  className?: string
}

export function TaskAssignee({ name, className }: TaskAssigneeProps) {
  const assigned = name.trim()

  return (
    <span className={cn('flex min-w-0 items-center gap-2', className)}>
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ring-1 ring-inset',
          assigned
            ? 'bg-secondary text-secondary-foreground ring-border'
            : 'bg-muted text-muted-foreground ring-border',
        )}
      >
        {assigned ? initials(assigned) : <UserRoundIcon className="size-3.5" />}
      </span>
      <span
        className={cn(
          'truncate text-sm',
          assigned ? 'text-foreground' : 'text-muted-foreground',
        )}
      >
        {assigned || 'Unassigned'}
      </span>
    </span>
  )
}
