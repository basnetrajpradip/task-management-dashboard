import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from '@/components/ui/pagination'
import type { TaskListMeta } from '../types'

interface TaskPaginationProps {
  meta: TaskListMeta
  onPageChange: (page: number) => void
  onPrefetch?: (page: number) => void
  disabled?: boolean
}

function pageItems(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  const items: Array<number | 'ellipsis'> = [1]
  const first = Math.max(2, current - 1)
  const last = Math.min(total - 1, current + 1)

  if (first > 2) items.push('ellipsis')

  for (let page = first; page <= last; page += 1) items.push(page)

  if (last < total - 1) items.push('ellipsis')

  items.push(total)

  return items
}

export function TaskPagination({
  meta,
  onPageChange,
  onPrefetch,
  disabled = false,
}: TaskPaginationProps) {
  const start = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1
  const end = Math.min(meta.page * meta.limit, meta.total)
  const pages = pageItems(meta.page, meta.totalPages)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-muted-foreground sm:text-sm">
        Showing {start}-{end} of {meta.total} tasks
      </p>
      {meta.totalPages > 1 ? (
        <Pagination className="mx-0 w-auto justify-start sm:justify-end">
          <PaginationContent>
            <PaginationItem>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(meta.page - 1)}
                onMouseEnter={
                  onPrefetch ? () => onPrefetch(meta.page - 1) : undefined
                }
                onFocus={
                  onPrefetch ? () => onPrefetch(meta.page - 1) : undefined
                }
                disabled={disabled || meta.page <= 1}
                aria-label="Go to previous page"
              >
                <ChevronLeftIcon />
                <span className="hidden sm:inline">Previous</span>
              </Button>
            </PaginationItem>
            <PaginationItem className="sm:hidden">
              <span className="px-2 text-sm text-muted-foreground">
                Page {meta.page} of {meta.totalPages}
              </span>
            </PaginationItem>
            {pages.map((item, index) =>
              item === 'ellipsis' ? (
                <PaginationItem
                  key={`ellipsis-${index}`}
                  className="hidden sm:block"
                >
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item} className="hidden sm:block">
                  <Button
                    variant={item === meta.page ? 'default' : 'ghost'}
                    size="icon-sm"
                    onClick={() => onPageChange(item)}
                    onMouseEnter={
                      onPrefetch ? () => onPrefetch(item) : undefined
                    }
                    onFocus={onPrefetch ? () => onPrefetch(item) : undefined}
                    disabled={disabled}
                    aria-current={item === meta.page ? 'page' : undefined}
                    aria-label={`Go to page ${item}`}
                  >
                    {item}
                  </Button>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(meta.page + 1)}
                onMouseEnter={
                  onPrefetch ? () => onPrefetch(meta.page + 1) : undefined
                }
                onFocus={
                  onPrefetch ? () => onPrefetch(meta.page + 1) : undefined
                }
                disabled={disabled || meta.page >= meta.totalPages}
                aria-label="Go to next page"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRightIcon />
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ) : null}
    </div>
  )
}
