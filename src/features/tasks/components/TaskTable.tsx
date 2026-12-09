import { memo } from 'react'
import type { ReactNode } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { Task } from '../types'
import { PriorityBadge } from './PriorityBadge'
import { StatusBadge } from './StatusBadge'
import { TaskAssignee } from './TaskAssignee'
import { TaskDueDate } from './TaskDueDate'
import { TaskStatusIcon } from './TaskStatusIcon'

export type TaskRowActions = (task: Task) => ReactNode

interface TaskTableProps {
  tasks: Task[]
  renderActions?: TaskRowActions
  onPrefetch?: (task: Task) => void
}

interface TaskTableRowProps {
  task: Task
  renderActions?: TaskRowActions
  onPrefetch?: (task: Task) => void
}

const TaskTableRow = memo(function TaskTableRow({
  task,
  renderActions,
  onPrefetch,
}: TaskTableRowProps) {
  return (
    <TableRow
      className="border-border/60 hover:bg-muted/40"
      onMouseEnter={onPrefetch ? () => onPrefetch(task) : undefined}
      onFocusCapture={onPrefetch ? () => onPrefetch(task) : undefined}
    >
      <TableCell className="max-w-44 px-4 py-3.5 whitespace-normal lg:max-w-72 xl:max-w-80">
        <div className="flex min-w-0 items-center gap-3">
          <TaskStatusIcon status={task.status} />
          <div className="min-w-0">
            <span
              className="block truncate font-medium text-foreground"
              title={task.title}
            >
              {task.title}
            </span>
            {task.description ? (
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                {task.description}
              </span>
            ) : null}
          </div>
        </div>
      </TableCell>
      <TableCell className="px-4">
        <StatusBadge status={task.status} />
      </TableCell>
      <TableCell className="px-4">
        <PriorityBadge priority={task.priority} />
      </TableCell>
      <TableCell className="px-4">
        <TaskDueDate task={task} />
      </TableCell>
      <TableCell className="hidden px-4 xl:table-cell">
        <TaskAssignee name={task.assignedTo} />
      </TableCell>
      {renderActions ? (
        <TableCell className="px-4 text-right">{renderActions(task)}</TableCell>
      ) : null}
    </TableRow>
  )
})

export function TaskTable({
  tasks,
  renderActions,
  onPrefetch,
}: TaskTableProps) {
  return (
    <Table aria-label="Tasks">
      <TableHeader className="bg-muted/40">
        <TableRow className="border-border/60 hover:bg-transparent">
          <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Task
          </TableHead>
          <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Status
          </TableHead>
          <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Priority
          </TableHead>
          <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Due date
          </TableHead>
          <TableHead className="hidden h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase xl:table-cell">
            Assignee
          </TableHead>
          {renderActions ? (
            <TableHead className="h-11 px-4 text-right text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
              Actions
            </TableHead>
          ) : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TaskTableRow
            key={task.id}
            task={task}
            renderActions={renderActions}
            onPrefetch={onPrefetch}
          />
        ))}
      </TableBody>
    </Table>
  )
}
