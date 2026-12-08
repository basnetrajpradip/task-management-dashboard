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
}

export function TaskTable({ tasks, renderActions }: TaskTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="px-4">Task</TableHead>
          <TableHead className="px-4">Status</TableHead>
          <TableHead className="px-4">Priority</TableHead>
          <TableHead className="px-4">Due date</TableHead>
          <TableHead className="px-4">Assignee</TableHead>
          {renderActions ? (
            <TableHead className="px-4 text-right">Actions</TableHead>
          ) : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell className="max-w-80 whitespace-normal">
              <span className="block truncate font-medium" title={task.title}>
                {task.title}
              </span>
              {task.description ? (
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                  {task.description}
                </span>
              ) : null}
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
            <TableCell className="px-4 text-muted-foreground">
              {task.assignedTo || 'Unassigned'}
            </TableCell>
            {renderActions ? (
              <TableCell className="px-4 text-right">
                {renderActions(task)}
              </TableCell>
            ) : null}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
