import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { SearchXIcon } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { cn } from '@/lib/utils'
import { useDeleteTask } from '../api/tasks.mutations'
import { tasksListQuery } from '../api/tasks.queries'
import type { Task, TaskFilters } from '../types'
import { DeleteTaskDialog } from './DeleteTaskDialog'
import { ResetFiltersButton } from './ResetFiltersButton'
import { TaskList } from './TaskList'
import { TaskListSkeleton } from './TaskListSkeleton'
import { TaskPagination } from './TaskPagination'
import { TaskRowActions } from './TaskRowActions'

interface TaskListContentProps {
  filters: TaskFilters
  isFiltered: boolean
  onPageChange: (page: number) => void
  onResetFilters: () => void
}

export function TaskListContent({
  filters,
  isFiltered,
  onPageChange,
  onResetFilters,
}: TaskListContentProps) {
  const { data, isPending, isPlaceholderData } = useQuery(
    tasksListQuery(filters),
  )
  const deleteTask = useDeleteTask()
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const isPlaceholderEmpty =
    isPlaceholderData && data !== undefined && data.data.length === 0
  const showSkeleton = isPending || isPlaceholderEmpty

  function renderTaskActions(task: Task) {
    return (
      <TaskRowActions task={task} search={filters} onDelete={setTaskToDelete} />
    )
  }

  async function handleConfirmDelete() {
    if (!taskToDelete) return

    const isLastRowOnPage = data?.data.length === 1 && filters.page > 1

    try {
      await deleteTask.mutateAsync(taskToDelete.id)
    } catch {
      return
    }

    setTaskToDelete(null)

    if (isLastRowOnPage) onPageChange(filters.page - 1)
  }

  return (
    <>
      {showSkeleton ? <TaskListSkeleton /> : null}
      {!showSkeleton && data && data.data.length === 0 ? (
        isFiltered ? (
          <EmptyState
            icon={<SearchXIcon className="size-5" />}
            title="No tasks match your filters"
            description="Try a different search term or reset the filters to see everything."
            action={
              <ResetFiltersButton
                onReset={onResetFilters}
                variant="outline"
                className="mt-1"
              />
            }
          />
        ) : (
          <EmptyState
            title="No tasks yet"
            description="Tasks you create will appear here."
          />
        )
      ) : null}
      {!showSkeleton && data && data.data.length > 0 ? (
        <div className="space-y-4">
          <div
            className={cn(
              'transition-opacity',
              isPlaceholderData && 'opacity-60',
            )}
          >
            <TaskList tasks={data.data} renderActions={renderTaskActions} />
          </div>
          <TaskPagination
            meta={data.meta}
            onPageChange={onPageChange}
            disabled={isPlaceholderData}
          />
        </div>
      ) : null}
      <DeleteTaskDialog
        task={taskToDelete}
        isPending={deleteTask.isPending}
        onOpenChange={() => setTaskToDelete(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  )
}
