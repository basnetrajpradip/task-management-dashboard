import { useCallback, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { SearchXIcon } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { useThrottledCallback } from '@/hooks/useThrottledCallback'
import { cn } from '@/lib/utils'
import { useDeleteTask } from '../api/tasks.mutations'
import { taskDetailQuery, tasksListQuery } from '../api/tasks.queries'
import type { Task, TaskFilters } from '../types'
import { DeleteTaskDialog } from './DeleteTaskDialog'
import { ResetFiltersButton } from './ResetFiltersButton'
import { TaskList } from './TaskList'
import { TaskListSkeleton } from './TaskListSkeleton'
import { TaskPagination } from './TaskPagination'
import { TaskRowActions } from './TaskRowActions'

const PREFETCH_THROTTLE_MS = 250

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
  const queryClient = useQueryClient()
  const { data, isPending, isPlaceholderData } = useQuery(
    tasksListQuery(filters),
  )
  const deleteTask = useDeleteTask()
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [deleteFocusTarget, setDeleteFocusTarget] =
    useState<HTMLElement | null>(null)
  const isPlaceholderEmpty =
    isPlaceholderData && data !== undefined && data.data.length === 0
  const showSkeleton = isPending || isPlaceholderEmpty
  const total = data?.meta.total ?? 0
  const firstResult =
    data && total > 0 ? (data.meta.page - 1) * data.meta.limit + 1 : 0
  const lastResult = data
    ? Math.min(data.meta.page * data.meta.limit, total)
    : 0
  const statusMessage = isPending
    ? 'Loading tasks'
    : total === 0
      ? isFiltered
        ? 'No tasks match your filters'
        : 'No tasks yet'
      : `Showing ${firstResult}-${lastResult} of ${total} tasks`

  const prefetchTask = useCallback(
    (task: Task) => {
      void queryClient.prefetchQuery(taskDetailQuery(task.id))
    },
    [queryClient],
  )
  const throttledPrefetchTask = useThrottledCallback(
    prefetchTask,
    PREFETCH_THROTTLE_MS,
  )

  const prefetchPage = useCallback(
    (page: number) => {
      if (page === filters.page) return
      if (page < 1 || (data && page > data.meta.totalPages)) return

      void queryClient.prefetchQuery(tasksListQuery({ ...filters, page }))
    },
    [data, filters, queryClient],
  )
  const throttledPrefetchPage = useThrottledCallback(
    prefetchPage,
    PREFETCH_THROTTLE_MS,
  )

  const requestDelete = useCallback((task: Task) => {
    const activeElement = document.activeElement
    setDeleteFocusTarget(
      activeElement instanceof HTMLElement ? activeElement : null,
    )
    setTaskToDelete(task)
  }, [])

  const renderTaskActions = useCallback(
    (task: Task) => (
      <TaskRowActions task={task} search={filters} onDelete={requestDelete} />
    ),
    [filters, requestDelete],
  )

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
      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {statusMessage}
      </p>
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
            aria-busy={isPlaceholderData}
            className={cn(
              'motion-safe:transition-opacity',
              isPlaceholderData && 'opacity-60',
            )}
          >
            <TaskList
              tasks={data.data}
              renderActions={renderTaskActions}
              onPrefetch={throttledPrefetchTask}
            />
          </div>
          <TaskPagination
            meta={data.meta}
            onPageChange={onPageChange}
            onPrefetch={throttledPrefetchPage}
            disabled={isPlaceholderData}
          />
        </div>
      ) : null}
      <DeleteTaskDialog
        task={taskToDelete}
        isPending={deleteTask.isPending}
        focusTarget={deleteFocusTarget}
        onOpenChange={() => setTaskToDelete(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  )
}
