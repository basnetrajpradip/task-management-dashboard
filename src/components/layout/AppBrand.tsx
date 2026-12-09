import { Link } from '@tanstack/react-router'
import { CheckCheckIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppBrandProps {
  className?: string
  onNavigate?: () => void
}

export function AppBrand({ className, onNavigate }: AppBrandProps) {
  return (
    <Link
      to="/tasks"
      onClick={onNavigate}
      className={cn(
        'flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
        className,
      )}
    >
      <CheckCheckIcon aria-hidden="true" className="size-6 shrink-0" />
      <span className="truncate text-[15px] font-semibold tracking-tight">
        Task Manager
      </span>
    </Link>
  )
}
