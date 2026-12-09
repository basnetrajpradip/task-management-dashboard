import { memo } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { Task } from '../types'
import { PriorityBadge } from './PriorityBadge'
import { StatusBadge } from './StatusBadge'
import type { TaskRowActions } from './TaskTable'
import { TaskAssignee } from './TaskAssignee'
import { TaskDueDate } from './TaskDueDate'
import { TaskStatusIcon } from './TaskStatusIcon'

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
      className="gap-3 shadow-sm ring-foreground/5 hover:ring-primary/20 motion-safe:transition-all"
      onMouseEnter={onPrefetch ? () => onPrefetch(task) : undefined}
      onFocusCapture={onPrefetch ? () => onPrefetch(task) : undefined}
    >
      <CardHeader className="gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <TaskStatusIcon status={task.status} />
          <CardTitle className="min-w-0 pt-1 text-sm">
            <span className="block truncate" title={task.title}>
              {task.title}
            </span>
          </CardTitle>
        </div>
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
        <TaskAssignee name={task.assignedTo} />
      </CardContent>
    </Card>
  )
})
