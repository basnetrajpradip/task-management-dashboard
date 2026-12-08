import { Link } from '@tanstack/react-router'
import { Loader2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { TaskFilters } from '../types'

interface TaskFormActionsProps {
  pending: boolean
  submitLabel: string
  cancelSearch: TaskFilters
}

export function TaskFormActions({
  pending,
  submitLabel,
  cancelSearch,
}: TaskFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      {pending ? (
        <Button type="button" variant="outline" disabled>
          Cancel
        </Button>
      ) : (
        <Button type="button" variant="outline" asChild>
          <Link to="/tasks" search={cancelSearch}>
            Cancel
          </Link>
        </Button>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2Icon className="animate-spin" /> : null}
        {pending ? 'Saving...' : submitLabel}
      </Button>
    </div>
  )
}
