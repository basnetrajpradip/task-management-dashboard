import { AlertTriangleIcon, RefreshCwIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorFallbackProps {
  error?: unknown
  onRetry?: () => void
  title?: string
  description?: string
}

function errorMessage(error: unknown): string | undefined {
  if (error instanceof Error && error.message) return error.message

  return undefined
}

export function ErrorFallback({
  error,
  onRetry,
  title = 'Could not load tasks',
  description,
}: ErrorFallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-2xl bg-card px-6 py-16 text-center shadow-sm ring-1 ring-foreground/5"
    >
      <div className="flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangleIcon className="size-5" />
      </div>
      <div className="space-y-1">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mx-auto max-w-sm text-sm text-muted-foreground">
          {description ??
            errorMessage(error) ??
            'Something unexpected happened while talking to the API.'}
        </p>
      </div>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCwIcon />
          Try again
        </Button>
      ) : null}
    </div>
  )
}
