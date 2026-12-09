import { Button } from '@/components/ui/button'
import { PaginationEllipsis, PaginationItem } from '@/components/ui/pagination'

interface TaskPaginationButtonsProps {
  pages: Array<number | 'ellipsis'>
  currentPage: number
  disabled: boolean
  onPageChange: (page: number) => void
  onPrefetch?: (page: number) => void
}

export function TaskPaginationButtons({
  pages,
  currentPage,
  disabled,
  onPageChange,
  onPrefetch,
}: TaskPaginationButtonsProps) {
  return pages.map((item, index) =>
    item === 'ellipsis' ? (
      <PaginationItem key={`ellipsis-${index}`}>
        <PaginationEllipsis className="size-9 sm:size-10" />
      </PaginationItem>
    ) : (
      <PaginationItem key={item}>
        <Button
          variant={item === currentPage ? 'default' : 'ghost'}
          size="icon-sm"
          className="size-9 sm:size-10"
          onClick={() => onPageChange(item)}
          onMouseEnter={onPrefetch ? () => onPrefetch(item) : undefined}
          onFocus={onPrefetch ? () => onPrefetch(item) : undefined}
          disabled={disabled}
          aria-current={item === currentPage ? 'page' : undefined}
          aria-label={`Go to page ${item}`}
        >
          {item}
        </Button>
      </PaginationItem>
    ),
  )
}
