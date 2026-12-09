export const MOBILE_PAGE_NUMBERS = 3
export const DESKTOP_PAGE_NUMBERS = 5

function pageRange(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export function pageItems(
  current: number,
  total: number,
  maxPageNumbers: number,
): Array<number | 'ellipsis'> {
  if (total <= maxPageNumbers) return pageRange(1, total)

  const middleCount = maxPageNumbers - 2
  const half = Math.floor(middleCount / 2)

  if (current - half <= 2) {
    return [...pageRange(1, maxPageNumbers - 1), 'ellipsis', total]
  }

  if (current + half >= total - 1) {
    return [1, 'ellipsis', ...pageRange(total - maxPageNumbers + 2, total)]
  }

  const start = current - half

  return [
    1,
    'ellipsis',
    ...pageRange(start, start + middleCount - 1),
    'ellipsis',
    total,
  ]
}
