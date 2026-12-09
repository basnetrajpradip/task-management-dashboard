import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from '@/components/ui/pagination'
import { getPageItems } from '@/lib/pagination'
import type { TaskListMeta } from '../types'
import { TaskPaginationButtons } from './TaskPaginationButtons'

const MOBILE_PAGE_NUMBERS = 3
const DESKTOP_PAGE_NUMBERS = 5

interface TaskPaginationProps {
  meta: TaskListMeta
  onPageChange: (page: number) => void
  onPrefetch?: (page: number) => void
  disabled?: boolean
}

export function TaskPagination({
  meta,
  onPageChange,
  onPrefetch,
  disabled = false,
}: TaskPaginationProps) {
  const start = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1
  const end = Math.min(meta.page * meta.limit, meta.total)

  if (meta.totalPages <= 1) {
    return (
      <p className="text-center text-xs text-muted-foreground sm:text-left sm:text-sm">
        Showing {start}-{end} of {meta.total} tasks
      </p>
    )
  }

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
      <p className="text-center text-xs text-muted-foreground sm:text-left sm:text-sm">
        Showing {start}-{end} of {meta.total} tasks
      </p>

      <Pagination className="mx-0 w-auto justify-center sm:justify-end">
        <PaginationContent className="gap-1 sm:hidden">
          <PaginationItem>
            <Button
              variant="outline"
              size="icon-sm"
              className="size-9 sm:size-10"
              onClick={() => onPageChange(meta.page - 1)}
              disabled={disabled || meta.page <= 1}
              aria-label="Go to previous page"
            >
              <ChevronLeftIcon />
            </Button>
          </PaginationItem>
          <TaskPaginationButtons
            pages={getPageItems(
              meta.page,
              meta.totalPages,
              MOBILE_PAGE_NUMBERS,
            )}
            currentPage={meta.page}
            disabled={disabled}
            onPageChange={onPageChange}
            onPrefetch={onPrefetch}
          />
          <PaginationItem>
            <Button
              variant="outline"
              size="icon-sm"
              className="size-9 sm:size-10"
              onClick={() => onPageChange(meta.page + 1)}
              disabled={disabled || meta.page >= meta.totalPages}
              aria-label="Go to next page"
            >
              <ChevronRightIcon />
            </Button>
          </PaginationItem>
        </PaginationContent>

        <PaginationContent className="hidden gap-0.5 sm:flex">
          <PaginationItem>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(meta.page - 1)}
              onMouseEnter={
                onPrefetch ? () => onPrefetch(meta.page - 1) : undefined
              }
              onFocus={onPrefetch ? () => onPrefetch(meta.page - 1) : undefined}
              disabled={disabled || meta.page <= 1}
              aria-label="Go to previous page"
            >
              <ChevronLeftIcon />
              <span>Previous</span>
            </Button>
          </PaginationItem>
          <TaskPaginationButtons
            pages={getPageItems(
              meta.page,
              meta.totalPages,
              DESKTOP_PAGE_NUMBERS,
            )}
            currentPage={meta.page}
            disabled={disabled}
            onPageChange={onPageChange}
            onPrefetch={onPrefetch}
          />
          <PaginationItem>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(meta.page + 1)}
              onMouseEnter={
                onPrefetch ? () => onPrefetch(meta.page + 1) : undefined
              }
              onFocus={onPrefetch ? () => onPrefetch(meta.page + 1) : undefined}
              disabled={disabled || meta.page >= meta.totalPages}
              aria-label="Go to next page"
            >
              <span>Next</span>
              <ChevronRightIcon />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
