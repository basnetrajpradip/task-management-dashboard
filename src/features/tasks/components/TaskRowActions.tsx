import { Link } from '@tanstack/react-router'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Task, TaskFilters } from '../types'

interface TaskRowActionsProps {
  task: Task
  search: TaskFilters
  onDelete: (task: Task) => void
}

export function TaskRowActions({
  task,
  search,
  onDelete,
}: TaskRowActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button variant="ghost" size="sm" asChild>
        <Link
          to="/tasks/$taskId/edit"
          params={{ taskId: task.id }}
          search={search}
          aria-label={`Edit ${task.title}`}
        >
          <PencilIcon />
          Edit
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="text-destructive hover:text-destructive"
        onClick={() => onDelete(task)}
        aria-label={`Delete ${task.title}`}
      >
        <Trash2Icon />
        Delete
      </Button>
    </div>
  )
}
