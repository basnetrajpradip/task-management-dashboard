import { useState } from 'react'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { MenuIcon } from 'lucide-react'
import { BackToTopButton } from '@/components/common/BackToTopButton'
import { AppBrand } from '@/components/layout/AppBrand'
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

      <aside className="fixed top-3 bottom-3 left-3 z-40 hidden w-72 overflow-hidden rounded-3xl shadow-2xl ring-1 shadow-black/10 ring-black/5 lg:block">
        <AppSidebar />
      </aside>

      <MobileSidebar open={navigationOpen} onOpenChange={setNavigationOpen} />

      <div className="lg:pl-[19.5rem]">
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
          <AppBrand />
          <span className="ml-auto flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground ring-2 ring-background">
            AM
          </span>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[96rem] px-4 py-6 md:px-6 md:py-8 xl:px-8"
        >
          <Outlet />
        </main>
      </div>

      <BackToTopButton />
      <Toaster />
    </div>
  )
}
