import type { ReactNode } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import {
  CheckCheckIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  ListTodoIcon,
  PlusIcon,
  TimerIcon,
  XIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { taskSearchDefaults } from '@/features/tasks/schemas/task.schema'
import type { TaskFilters, TaskStatus } from '@/features/tasks/types'
import { cn } from '@/lib/utils'

const statusViews: Array<{
  status: TaskStatus
  label: string
  icon: ReactNode
}> = [
  {
    status: 'todo',
    label: 'To do',
    icon: <CircleDashedIcon className="size-4" />,
  },
  {
    status: 'in_progress',
    label: 'In progress',
    icon: <TimerIcon className="size-4" />,
  },
  {
    status: 'done',
    label: 'Done',
    icon: <CircleCheckIcon className="size-4" />,
  },
]

function readStatus(searchStr: string): TaskStatus | 'all' {
  const value = new URLSearchParams(searchStr).get('status')

  return value === 'todo' || value === 'in_progress' || value === 'done'
    ? value
    : 'all'
}

function navLinkClass(active: boolean): string {
  return cn(
    'group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
    active
      ? 'bg-white/[0.12] text-white ring-1 ring-white/10'
      : 'text-sidebar-foreground/65 hover:bg-white/[0.06] hover:text-white',
  )
}

interface SidebarLinkProps {
  to: '/tasks' | '/tasks/new'
  label: string
  icon: ReactNode
  active: boolean
  search?: TaskFilters
  onNavigate?: () => void
}

function SidebarLink({
  to,
  label,
  icon,
  active,
  search,
  onNavigate,
}: SidebarLinkProps) {
  return (
    <Link
      to={to}
      search={search}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={navLinkClass(active)}
    >
      <span
        className={cn(
          'flex size-5 shrink-0 items-center justify-center transition-colors',
          active
            ? 'text-sidebar-primary'
            : 'text-sidebar-foreground/40 group-hover:text-sidebar-foreground/80',
        )}
      >
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </Link>
  )
}

interface AppSidebarProps {
  className?: string
  onNavigate?: () => void
  onClose?: () => void
}

export function AppSidebar({
  className,
  onNavigate,
  onClose,
}: AppSidebarProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const searchStr = useRouterState({
    select: (state) => state.location.searchStr,
  })
  const status = pathname === '/tasks' ? readStatus(searchStr) : 'all'
  const isListView = pathname === '/tasks'
  const isTasksArea =
    isListView || (pathname.startsWith('/tasks/') && pathname !== '/tasks/new')
  const tasksActive = isTasksArea && (isListView ? status === 'all' : true)
  const newTaskActive = pathname === '/tasks/new'

  return (
    <div
      className={cn(
        'flex h-full flex-col bg-sidebar text-sidebar-foreground',
        className,
      )}
    >
      <div className="flex h-20 items-center gap-3 px-5">
        <Link
          to="/tasks"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-black/20">
            <CheckCheckIcon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold tracking-tight text-white">
              Taskflow
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-sidebar-foreground/45">
              Admin workspace
            </span>
          </span>
        </Link>
        {onClose ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="ml-auto text-sidebar-foreground/60 hover:bg-white/10 hover:text-white"
            aria-label="Close navigation"
          >
            <XIcon />
          </Button>
        ) : null}
      </div>

      <div className="mx-5 h-px bg-white/10" />

      <nav
        aria-label="Main navigation"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-sidebar-foreground/35 uppercase">
          Workspace
        </p>
        <div className="space-y-1">
          <SidebarLink
            to="/tasks"
            label="All tasks"
            icon={<ListTodoIcon className="size-4" />}
            active={tasksActive}
            onNavigate={onNavigate}
          />
          <SidebarLink
            to="/tasks/new"
            label="New task"
            icon={<PlusIcon className="size-4" />}
            active={newTaskActive}
            onNavigate={onNavigate}
          />
        </div>

        <p className="mt-7 px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-sidebar-foreground/35 uppercase">
          Status views
        </p>
        <div className="space-y-1">
          {statusViews.map((view) => (
            <SidebarLink
              key={view.status}
              to="/tasks"
              label={view.label}
              icon={view.icon}
              active={isListView && status === view.status}
              search={{ ...taskSearchDefaults, status: view.status }}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
          <div className="relative shrink-0">
            <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-sm font-semibold text-teal-950 ring-2 ring-white/15">
              AM
            </span>
            <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-sidebar bg-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              Alex Morgan
            </p>
            <p className="truncate text-[11px] text-sidebar-foreground/45">
              alex@taskflow.app
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
