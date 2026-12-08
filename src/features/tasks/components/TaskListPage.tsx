import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { PencilIcon, PlusIcon, SearchXIcon } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorFallback } from '@/components/common/ErrorFallback'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { tasksListQuery } from '../api/tasks.queries'
import type { Task } from '../types'
import { useTaskFilters } from '../hooks/useTaskFilters'
import { useTaskSearchInput } from '../hooks/useTaskSearchInput'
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

  function handleReset() {
    setSearchValue('')
    resetFilters()
  }

  function renderTaskActions(task: Task) {
    return (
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
      {isPending ? <TaskListSkeleton /> : null}
      {!isPending && isError ? (
        <ErrorFallback error={error} onRetry={() => void refetch()} />
      ) : null}
      {!isPending && !isError && data && data.data.length === 0 ? (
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
      {!isPending && !isError && data && data.data.length > 0 ? (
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
    </div>
  )
}
