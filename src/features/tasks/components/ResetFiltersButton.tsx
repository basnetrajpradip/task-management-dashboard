import type { ComponentProps } from 'react'
import { RotateCcwIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ResetFiltersButtonProps {
  onReset: () => void
  variant?: ComponentProps<typeof Button>['variant']
  className?: string
}

export function ResetFiltersButton({
  onReset,
  variant = 'ghost',
  className,
}: ResetFiltersButtonProps) {
  return (
    <Button variant={variant} size="sm" onClick={onReset} className={className}>
      <RotateCcwIcon />
      Reset filters
    </Button>
  )
}
