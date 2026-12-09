import { useEffect, useRef, useState } from 'react'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useTaskFilters } from './useTaskFilters'

const SEARCH_DEBOUNCE_MS = 300

export function useTaskSearchInput() {
  const { filters, updateFilters } = useTaskFilters()
  const [value, setValue] = useState(filters.q)
  const debouncedValue = useDebouncedValue(value, SEARCH_DEBOUNCE_MS)
  const lastSyncedQuery = useRef(filters.q)

  useEffect(() => {
    const query = debouncedValue.trim()
    const urlChanged = filters.q !== lastSyncedQuery.current

    // Adopt URL changes first so a stale debounced value cannot overwrite
    // back/forward navigation or a filter reset.
    if (urlChanged) {
      lastSyncedQuery.current = filters.q
      setValue((current) =>
        current.trim() === filters.q ? current : filters.q,
      )
      return
    }

    const inputSettled = debouncedValue === value
    if (!inputSettled || query === filters.q) return

    lastSyncedQuery.current = query
    updateFilters({ q: query }, { replace: true })
  }, [debouncedValue, filters.q, updateFilters, value])

  return { value, setValue }
}
