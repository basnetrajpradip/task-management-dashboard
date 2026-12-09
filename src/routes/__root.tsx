import { useState } from 'react'
import {
  Link,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { CheckCheckIcon, MenuIcon } from 'lucide-react'
import { BackToTopButton } from '@/components/common/BackToTopButton'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { MobileSidebar } from '@/components/layout/MobileSidebar'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import type { RouterContext } from '@/router'

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
})

function RootLayout() {
  const [navigationOpen, setNavigationOpen] = useState(false)

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 lg:block">
        <AppSidebar />
      </aside>

      <MobileSidebar open={navigationOpen} onOpenChange={setNavigationOpen} />

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/90 px-4 backdrop-blur lg:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setNavigationOpen(true)}
            aria-label="Open navigation"
          >
            <MenuIcon />
          </Button>
          <Link
            to="/tasks"
            className="flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CheckCheckIcon className="size-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Taskflow
            </span>
          </Link>
          <span className="ml-auto flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-xs font-semibold text-teal-950 ring-2 ring-background">
            AM
          </span>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8 xl:px-8"
        >
          <Outlet />
        </main>
      </div>

      <BackToTopButton />
      <Toaster />
    </div>
  )
}
