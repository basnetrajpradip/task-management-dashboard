import { memo } from 'react'
import type { ReactNode } from 'react'
import { StatusBadge } from '@/components/common/StatusBadge'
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
import { TaskDueDate } from './TaskDueDate'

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
      onMouseEnter={onPrefetch ? () => onPrefetch(task) : undefined}
      onFocusCapture={onPrefetch ? () => onPrefetch(task) : undefined}
    >
      <TableCell className="max-w-44 px-3 whitespace-normal lg:max-w-72 xl:max-w-80">
        <span className="block truncate font-medium" title={task.title}>
          {task.title}
        </span>
        {task.description ? (
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
            {task.description}
          </span>
        ) : null}
      </TableCell>
      <TableCell className="px-3">
        <StatusBadge status={task.status} />
      </TableCell>
      <TableCell className="px-3">
        <PriorityBadge priority={task.priority} />
      </TableCell>
      <TableCell className="px-3">
        <TaskDueDate task={task} />
      </TableCell>
      <TableCell className="hidden px-3 text-muted-foreground lg:table-cell">
        {task.assignedTo || 'Unassigned'}
      </TableCell>
      {renderActions ? (
        <TableCell className="px-3 text-right">{renderActions(task)}</TableCell>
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
      <TableHeader>
        <TableRow>
          <TableHead className="px-3">Task</TableHead>
          <TableHead className="px-3">Status</TableHead>
          <TableHead className="px-3">Priority</TableHead>
          <TableHead className="px-3">Due date</TableHead>
          <TableHead className="hidden px-3 lg:table-cell">Assignee</TableHead>
          {renderActions ? (
            <TableHead className="px-3 text-right">Actions</TableHead>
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
