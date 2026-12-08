import { memo } from 'react'
import { UserIcon } from 'lucide-react'
import { StatusBadge } from '@/components/common/StatusBadge'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { Task } from '../types'
import { PriorityBadge } from './PriorityBadge'
import type { TaskRowActions } from './TaskTable'
import { TaskDueDate } from './TaskDueDate'

interface TaskCardProps {
  task: Task
  renderActions?: TaskRowActions
  onPrefetch?: (task: Task) => void
}

export const TaskCard = memo(function TaskCard({
  task,
  renderActions,
  onPrefetch,
}: TaskCardProps) {
  return (
    <Card
      size="sm"
      className="gap-3 hover:ring-foreground/20 motion-safe:transition-colors"
      onMouseEnter={onPrefetch ? () => onPrefetch(task) : undefined}
      onFocusCapture={onPrefetch ? () => onPrefetch(task) : undefined}
    >
      <CardHeader>
        <CardTitle className="min-w-0 text-sm">
          <span className="block truncate" title={task.title}>
            {task.title}
          </span>
        </CardTitle>
        {renderActions ? <CardAction>{renderActions(task)}</CardAction> : null}
      </CardHeader>
      <CardContent className="space-y-3">
        {task.description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {task.description}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
          <TaskDueDate task={task} />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <UserIcon className="size-3.5" />
          <span className="truncate">{task.assignedTo || 'Unassigned'}</span>
        </div>
      </CardContent>
    </Card>
  )
})
