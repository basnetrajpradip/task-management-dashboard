import { Link } from '@tanstack/react-router'
import { SearchXIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function TaskNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <SearchXIcon className="size-5" />
      </div>
      <h1 className="text-2xl font-semibold tracking-tight">Task not found</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This task does not exist or may have been deleted.
      </p>
      <Button asChild>
        <Link to="/tasks">Back to tasks</Link>
      </Button>
    </div>
  )
}
