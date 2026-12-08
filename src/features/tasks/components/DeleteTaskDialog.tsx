import { Loader2Icon } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import type { Task } from '../types'

interface DeleteTaskDialogProps {
  task: Task | null
  isPending: boolean
  focusTarget?: HTMLElement | null
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export function DeleteTaskDialog({
  task,
  isPending,
  focusTarget,
  onOpenChange,
  onConfirm,
}: DeleteTaskDialogProps) {
  return (
    <AlertDialog
      open={task !== null}
      onOpenChange={(open) => {
        if (!open && !isPending) onOpenChange(open)
      }}
    >
      <AlertDialogContent
        onCloseAutoFocus={(event) => {
          if (!focusTarget?.isConnected) return

          event.preventDefault()
          focusTarget.focus()
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Delete task?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-medium text-foreground">{task?.title}</span>{' '}
            will be permanently deleted. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isPending}
            onClick={(event) => {
              event.preventDefault()
              onConfirm()
            }}
          >
            {isPending ? (
              <Loader2Icon className="motion-safe:animate-spin" />
            ) : null}
            {isPending ? 'Deleting...' : 'Delete task'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
