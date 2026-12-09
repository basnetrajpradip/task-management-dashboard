import { Link } from '@tanstack/react-router'
import { PencilIcon, UserIcon } from 'lucide-react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/lib/date'
import type { Task, TaskFilters } from '../types'
import { PriorityBadge } from './PriorityBadge'
import { StatusBadge } from './StatusBadge'
import { TaskDueDate } from './TaskDueDate'
import { TaskStatusIcon } from './TaskStatusIcon'

interface TaskViewDialogProps {
  task: Task | null
  search: TaskFilters
  onOpenChange: (open: boolean) => void
}

export function TaskViewDialog({
  task,
  search,
  onOpenChange,
}: TaskViewDialogProps) {
  return (
    <Dialog open={task !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85svh] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-2xl">
        {task ? (
          <>
            <DialogHeader>
              <div className="flex items-start gap-3 pr-8">
                <TaskStatusIcon status={task.status} className="size-10" />
                <div className="min-w-0 space-y-1.5">
                  <DialogTitle className="text-lg leading-snug font-semibold">
                    {task.title}
                  </DialogTitle>
                  <DialogDescription>
                    Full details for this task.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Description
              </h3>
              <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                {task.description || 'No description provided.'}
              </p>
            </div>

            <dl className="grid gap-4 rounded-xl border border-border/70 bg-muted/30 p-4 text-sm sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <UserIcon className="size-3.5" aria-hidden="true" />
                  Assigned to
                </dt>
                <dd className="font-medium">
                  {task.assignedTo || 'Unassigned'}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Due date</dt>
                <dd>
                  <TaskDueDate task={task} className="font-medium" />
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Created</dt>
                <dd className="text-muted-foreground">
                  {formatDateTime(task.createdAt)}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Last updated</dt>
                <dd className="text-muted-foreground">
                  {formatDateTime(task.updatedAt)}
                </dd>
              </div>
            </dl>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
              <Button
                asChild
                className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
              >
                <Link
                  to="/tasks/$taskId/edit"
                  params={{ taskId: task.id }}
                  search={search}
                >
                  <PencilIcon />
                  Edit task
                </Link>
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
