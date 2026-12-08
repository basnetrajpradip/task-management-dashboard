import { Card } from '@/components/ui/card'
import type { Task } from '../types'
import { TaskCard } from './TaskCard'
import { TaskTable, type TaskRowActions } from './TaskTable'

interface TaskListProps {
  tasks: Task[]
  renderActions?: TaskRowActions
  onPrefetch?: (task: Task) => void
}

export function TaskList({ tasks, renderActions, onPrefetch }: TaskListProps) {
  return (
    <Card className="overflow-hidden py-0">
      <div className="hidden md:block">
        <TaskTable
          tasks={tasks}
          renderActions={renderActions}
          onPrefetch={onPrefetch}
        />
      </div>
      <ul aria-label="Tasks" className="flex flex-col gap-3 p-3 md:hidden">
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
    </Card>
  )
}
