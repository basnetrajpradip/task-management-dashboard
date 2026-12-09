import { SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface TaskSearchInputProps {
  value: string
  onChange: (value: string) => void
}

export function TaskSearchInput({ value, onChange }: TaskSearchInputProps) {
  return (
    <div className="relative">
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tasks by title..."
        aria-label="Search tasks by title"
        className="h-11 border-transparent bg-muted/50 pl-9 focus-visible:border-ring focus-visible:bg-background"
      />
    </div>
  )
}
