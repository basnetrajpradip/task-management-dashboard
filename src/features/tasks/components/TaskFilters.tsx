import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTaskFilters } from '../hooks/useTaskFilters'
import type { TaskFilters as TaskFilterValues } from '../types'
import { TaskSearchInput } from './TaskSearchInput'

type StatusFilter = TaskFilterValues['status']
type PriorityFilter = TaskFilterValues['priority']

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

interface TaskFiltersProps {
  searchValue: string
  onSearchChange: (value: string) => void
}

export function TaskFilters({ searchValue, onSearchChange }: TaskFiltersProps) {
  const { filters, updateFilters } = useTaskFilters()

  return (
    <div className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center">
      <div className="w-full md:w-64">
        <TaskSearchInput value={searchValue} onChange={onSearchChange} />
      </div>
      <Select
        value={filters.status}
        onValueChange={(value) =>
          updateFilters({ status: value as StatusFilter })
        }
      >
        <SelectTrigger className="w-full md:w-40" aria-label="Filter by status">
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
          className="w-full md:w-40"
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
    </div>
  )
}
