import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { PencilIcon, PlusIcon, SearchXIcon, Trash2Icon } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorFallback } from '@/components/common/ErrorFallback'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useDeleteTask } from '../api/tasks.mutations'
import { tasksListQuery } from '../api/tasks.queries'
import type { Task } from '../types'
import { useTaskFilters } from '../hooks/useTaskFilters'
import { useTaskSearchInput } from '../hooks/useTaskSearchInput'
import { DeleteTaskDialog } from './DeleteTaskDialog'
import { ResetFiltersButton } from './ResetFiltersButton'
import { TaskFilters } from './TaskFilters'
import { TaskList } from './TaskList'
import { TaskListSkeleton } from './TaskListSkeleton'
import { TaskPagination } from './TaskPagination'

export function TaskListPage() {
  const { filters, setPage, resetFilters, isFiltered } = useTaskFilters()
  const { value: searchValue, setValue: setSearchValue } = useTaskSearchInput()
  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useQuery(tasksListQuery(filters))
  const deleteTask = useDeleteTask()
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const isPlaceholderEmpty =
    isPlaceholderData && data !== undefined && data.data.length === 0
  const showSkeleton = isPending || isPlaceholderEmpty

  function handleReset() {
    setSearchValue('')
    resetFilters()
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

    if (isLastRowOnPage) setPage(filters.page - 1)
  }

  function renderTaskActions(task: Task) {
    return (
      <div className="flex items-center justify-end gap-1">
        <Button variant="ghost" size="sm" asChild>
          <Link
            to="/tasks/$taskId/edit"
            params={{ taskId: task.id }}
            search={filters}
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
          onClick={() => setTaskToDelete(task)}
          aria-label={`Delete ${task.title}`}
        >
          <Trash2Icon />
          Delete
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Track and manage the work your team has in motion."
        actions={
          <Button asChild>
            <Link to="/tasks/new" search={filters}>
              <PlusIcon />
              New task
            </Link>
          </Button>
        }
      />
      <TaskFilters
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onReset={handleReset}
      />
      {showSkeleton ? <TaskListSkeleton /> : null}
      {!showSkeleton && isError ? (
        <ErrorFallback error={error} onRetry={() => void refetch()} />
      ) : null}
      {!showSkeleton && !isError && data && data.data.length === 0 ? (
        isFiltered ? (
          <EmptyState
            icon={<SearchXIcon className="size-5" />}
            title="No tasks match your filters"
            description="Try a different search term or reset the filters to see everything."
            action={
              <ResetFiltersButton
                onReset={handleReset}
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
      {!showSkeleton && !isError && data && data.data.length > 0 ? (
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
            onPageChange={setPage}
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
    </div>
  )
}
