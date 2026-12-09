export const MOBILE_SIBLINGS = 0
export const DESKTOP_SIBLINGS = 1

function pageRange(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export function pageItems(
  current: number,
  total: number,
  siblings: number,
): Array<number | 'ellipsis'> {
  const maxPageItems = siblings * 2 + 5

  if (total <= maxPageItems) return pageRange(1, total)

  const leftSibling = Math.max(current - siblings, 1)
  const rightSibling = Math.min(current + siblings, total)
  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < total - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftItemCount = 3 + 2 * siblings
    return [...pageRange(1, leftItemCount), 'ellipsis', total]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightItemCount = 3 + 2 * siblings
    return [1, 'ellipsis', ...pageRange(total - rightItemCount + 1, total)]
  }

  return [
    1,
    'ellipsis',
    ...pageRange(leftSibling, rightSibling),
    'ellipsis',
    total,
  ]
}
