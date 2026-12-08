import {
  Link,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { BackToTopButton } from '@/components/common/BackToTopButton'
import { Toaster } from '@/components/ui/sonner'
import type { RouterContext } from '@/router'

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <header className="border-b">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center px-4 md:px-6">
          <Link
            to="/tasks"
            className="-ml-2 inline-flex h-10 items-center rounded-md px-2 text-base font-semibold tracking-tight hover:text-foreground/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-safe:transition-colors"
          >
            Task Management
          </Link>
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8"
      >
        <Outlet />
      </main>
      <BackToTopButton />
      <Toaster />
    </div>
  )
}
