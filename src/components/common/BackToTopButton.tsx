import { useEffect, useState } from 'react'
import { ArrowUpIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useThrottledCallback } from '@/hooks/useThrottledCallback'

const SCROLL_THROTTLE_MS = 150
const SHOW_AFTER_PX = 320

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  const handleScroll = useThrottledCallback(() => {
    setVisible(window.scrollY > SHOW_AFTER_PX)
  }, SCROLL_THROTTLE_MS)

  useEffect(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  if (!visible) return null

  return (
    <Button
      type="button"
      size="icon"
      className="fixed right-4 bottom-4 z-40 rounded-full shadow-lg motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 md:right-6 md:bottom-6"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
      }
      aria-label="Back to top"
    >
      <ArrowUpIcon />
    </Button>
  )
}
