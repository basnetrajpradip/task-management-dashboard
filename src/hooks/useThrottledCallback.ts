import { useCallback, useEffect, useRef } from 'react'

export function useThrottledCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay = 300,
) {
  const callbackRef = useRef(callback)
  const lastRunRef = useRef(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingArgsRef = useRef<Args | null>(null)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    },
    [],
  )

  return useCallback(
    (...args: Args) => {
      const now = Date.now()
      const remaining = delay - (now - lastRunRef.current)

      if (remaining <= 0) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
          timeoutRef.current = null
        }

        lastRunRef.current = now
        pendingArgsRef.current = null
        callbackRef.current(...args)
        return
      }

      pendingArgsRef.current = args

      if (timeoutRef.current) return

      timeoutRef.current = setTimeout(() => {
        const pendingArgs = pendingArgsRef.current

        lastRunRef.current = Date.now()
        timeoutRef.current = null
        pendingArgsRef.current = null

        if (pendingArgs) callbackRef.current(...pendingArgs)
      }, remaining)
    },
    [delay],
  )
}
