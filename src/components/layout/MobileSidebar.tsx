import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { AppSidebar } from './AppSidebar'

interface MobileSidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="inset-y-0 top-0 left-0 flex h-svh w-[min(18rem,85vw)] max-w-none translate-x-0 translate-y-0 gap-0 overflow-hidden rounded-none border-0 bg-sidebar p-0 text-sidebar-foreground shadow-2xl ring-0 data-open:slide-in-from-left data-closed:slide-out-to-left"
      >
        <DialogTitle className="sr-only">Navigation</DialogTitle>
        <DialogDescription className="sr-only">
          Links to the task list, new task form and status views.
        </DialogDescription>
        <AppSidebar
          className="h-svh w-full"
          onNavigate={() => onOpenChange(false)}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
