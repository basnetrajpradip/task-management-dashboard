import type { ErrorComponentProps } from '@tanstack/react-router'
import { useRouter } from '@tanstack/react-router'
import { ErrorFallback } from './ErrorFallback'

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter()

  return (
    <div className="mx-auto w-full max-w-lg py-16">
      <ErrorFallback
        error={error}
        title="Something went wrong"
        onRetry={() => {
          reset()
          void router.invalidate()
        }}
      />
    </div>
  )
}
