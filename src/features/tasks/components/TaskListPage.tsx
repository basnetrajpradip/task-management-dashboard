import { Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryErrorBoundary } from '@/components/common/QueryErrorBoundary'
import { Button } from '@/components/ui/button'
import { useTaskFilters } from '../hooks/useTaskFilters'
import { useTaskSearchInput } from '../hooks/useTaskSearchInput'
import { TaskFilters } from './TaskFilters'
import { TaskListContent } from './TaskListContent'

export function TaskListPage() {
  const { filters, setPage, resetFilters, isFiltered } = useTaskFilters()
  const { value: searchValue, setValue: setSearchValue } = useTaskSearchInput()

  function handleReset() {
    setSearchValue('')
    resetFilters()
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Tasks"
        description="Track and manage the work your team has in motion."
        actions={
          <Button
            asChild
            className="w-full bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 sm:w-auto"
          >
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
      <QueryErrorBoundary>
        <TaskListContent
          filters={filters}
          isFiltered={isFiltered}
          onPageChange={setPage}
          onResetFilters={handleReset}
        />
      </QueryErrorBoundary>
    </div>
  )
}
