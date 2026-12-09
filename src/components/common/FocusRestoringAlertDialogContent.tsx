import { useRef } from 'react'
import type { ComponentProps } from 'react'
import { AlertDialogContent } from '@/components/ui/alert-dialog'

type FocusRestoringAlertDialogContentProps = ComponentProps<
  typeof AlertDialogContent
>

export function FocusRestoringAlertDialogContent({
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: FocusRestoringAlertDialogContentProps) {
  const triggerRef = useRef<HTMLElement | null>(null)

  return (
    <AlertDialogContent
      {...props}
      onOpenAutoFocus={(event) => {
        onOpenAutoFocus?.(event)
        if (event.defaultPrevented) return

        const activeElement = document.activeElement
        triggerRef.current =
          activeElement instanceof HTMLElement ? activeElement : null
      }}
      onCloseAutoFocus={(event) => {
        onCloseAutoFocus?.(event)
        if (event.defaultPrevented) return

        const trigger = triggerRef.current
        if (!trigger?.isConnected) return

        event.preventDefault()
        trigger.focus()
      }}
    />
  )
}
