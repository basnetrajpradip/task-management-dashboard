import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTaskFilters } from '../hooks/useTaskFilters'
import type { TaskFilters as TaskFilterValues } from '../types'
import { ResetFiltersButton } from './ResetFiltersButton'
import { TaskSearchInput } from './TaskSearchInput'

type StatusFilter = TaskFilterValues['status']
type PriorityFilter = TaskFilterValues['priority']
type SortBy = TaskFilterValues['sortBy']
type SortOrder = TaskFilterValues['order']

const statusOptions: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'All statuses' },
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

const priorityOptions: Array<{ value: PriorityFilter; label: string }> = [
  { value: 'all', label: 'All priorities' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

interface SortOption {
  value: string
  label: string
  sortBy: SortBy
  order: SortOrder
}

const sortOptions: SortOption[] = [
  {
    value: 'dueDate-asc',
    label: 'Due date, soonest first',
    sortBy: 'dueDate',
    order: 'asc',
  },
  {
    value: 'dueDate-desc',
    label: 'Due date, latest first',
    sortBy: 'dueDate',
    order: 'desc',
  },
  {
    value: 'createdAt-desc',
    label: 'Newest created',
    sortBy: 'createdAt',
    order: 'desc',
  },
  {
    value: 'createdAt-asc',
    label: 'Oldest created',
    sortBy: 'createdAt',
    order: 'asc',
  },
]

function sortValue(filters: TaskFilterValues): string {
  return `${filters.sortBy}-${filters.order}`
}

interface TaskFiltersProps {
  searchValue: string
  onSearchChange: (value: string) => void
  onReset: () => void
}

export function TaskFilters({
  searchValue,
  onSearchChange,
  onReset,
}: TaskFiltersProps) {
  const { filters, updateFilters, isFiltered } = useTaskFilters()

  function handleSortChange(value: string) {
    const option = sortOptions.find((item) => item.value === value)
    if (!option) return

    updateFilters({ sortBy: option.sortBy, order: option.order })
  }

  return (
    <div className="rounded-2xl bg-card p-3 shadow-sm ring-1 ring-foreground/5">
      <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center">
        <div className="min-w-0 flex-1">
          <TaskSearchInput value={searchValue} onChange={onSearchChange} />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Select
            value={filters.status}
            onValueChange={(value) =>
              updateFilters({ status: value as StatusFilter })
            }
          >
            <SelectTrigger
              className="w-full bg-muted/50 sm:w-40"
              aria-label="Filter by status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.priority}
            onValueChange={(value) =>
              updateFilters({ priority: value as PriorityFilter })
            }
          >
            <SelectTrigger
              className="w-full bg-muted/50 sm:w-40"
              aria-label="Filter by priority"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortValue(filters)} onValueChange={handleSortChange}>
            <SelectTrigger
              className="col-span-2 w-full bg-muted/50 sm:w-52"
              aria-label="Sort tasks"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isFiltered ? (
            <ResetFiltersButton
              onReset={onReset}
              className="col-span-2 w-full justify-center sm:ml-auto sm:w-auto"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
