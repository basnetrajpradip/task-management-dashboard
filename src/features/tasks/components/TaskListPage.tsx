import { useQuery } from '@tanstack/react-query'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorFallback } from '@/components/common/ErrorFallback'
import { PageHeader } from '@/components/common/PageHeader'
import { cn } from '@/lib/utils'
import { tasksListQuery } from '../api/tasks.queries'
import { useTaskFilters } from '../hooks/useTaskFilters'
import { useTaskSearchInput } from '../hooks/useTaskSearchInput'
import { TaskFilters } from './TaskFilters'
import { TaskList } from './TaskList'
import { TaskListSkeleton } from './TaskListSkeleton'
import { TaskPagination } from './TaskPagination'

export function TaskListPage() {
  const { filters, setPage } = useTaskFilters()
  const { value: searchValue, setValue: setSearchValue } = useTaskSearchInput()
  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useQuery(tasksListQuery(filters))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Track and manage the work your team has in motion."
      />
      <TaskFilters searchValue={searchValue} onSearchChange={setSearchValue} />
      {isPending ? <TaskListSkeleton /> : null}
      {!isPending && isError ? (
        <ErrorFallback error={error} onRetry={() => void refetch()} />
      ) : null}
      {!isPending && !isError && data && data.data.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Tasks you create will appear here."
        />
      ) : null}
      {!isPending && !isError && data && data.data.length > 0 ? (
        <div className="space-y-4">
          <div
            className={cn(
              'transition-opacity',
              isPlaceholderData && 'opacity-60',
            )}
          >
            <TaskList tasks={data.data} />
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
