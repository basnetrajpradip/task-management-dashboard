import { Link } from '@tanstack/react-router'
import { EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Task, TaskFilters } from '../types'

interface TaskRowActionsProps {
  task: Task
  search: TaskFilters
  onView: (task: Task) => void
  onDelete: (task: Task) => void
}

export function TaskRowActions({
  task,
  search,
  onView,
  onDelete,
}: TaskRowActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:text-foreground"
        onClick={() => onView(task)}
        aria-label={`View ${task.title}`}
        title="View task"
      >
        <EyeIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        asChild
        className="text-muted-foreground hover:text-foreground"
      >
        <Link
          to="/tasks/$taskId/edit"
          params={{ taskId: task.id }}
          search={search}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <PencilIcon />
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        onClick={() => onDelete(task)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        <Trash2Icon />
      </Button>
    </div>
  )
}
