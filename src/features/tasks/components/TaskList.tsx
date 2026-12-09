import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import type { Task } from '../types'
import { TaskCard } from './TaskCard'
import { TaskTable, type TaskRowActions } from './TaskTable'

interface TaskListProps {
  tasks: Task[]
  renderActions?: TaskRowActions
  onPrefetch?: (task: Task) => void
  footer?: ReactNode
}

export function TaskList({
  tasks,
  renderActions,
  onPrefetch,
  footer,
}: TaskListProps) {
  return (
    <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm ring-foreground/5">
      <div className="hidden md:block">
        <TaskTable
          tasks={tasks}
          renderActions={renderActions}
          onPrefetch={onPrefetch}
        />
      </div>
      <ul
        aria-label="Tasks"
        className="flex flex-col gap-3 bg-muted/30 p-3 md:hidden"
      >
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskCard
              task={task}
              renderActions={renderActions}
              onPrefetch={onPrefetch}
            />
          </li>
        ))}
      </ul>
      {footer ? (
        <div className="border-t border-border/60 bg-muted/20 px-4 py-3">
          {footer}
        </div>
      ) : null}
    </Card>
  )
}
