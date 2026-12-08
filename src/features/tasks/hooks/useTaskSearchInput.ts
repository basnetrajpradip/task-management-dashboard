import { useEffect, useRef, useState } from 'react'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useTaskFilters } from './useTaskFilters'

const SEARCH_DEBOUNCE_MS = 300

export function useTaskSearchInput() {
  const { filters, updateFilters } = useTaskFilters()
  const [value, setValue] = useState(filters.q)
  const debouncedValue = useDebouncedValue(value, SEARCH_DEBOUNCE_MS)
  const lastUrlQuery = useRef(filters.q)

  useEffect(() => {
    if (filters.q !== lastUrlQuery.current) {
      lastUrlQuery.current = filters.q
      setValue((current) =>
        current.trim() === filters.q ? current : filters.q,
      )
      return
    }

    if (debouncedValue !== value) return

    const query = debouncedValue.trim()
    if (query === filters.q) return

    lastUrlQuery.current = query
    updateFilters({ q: query }, { replace: true })
  }, [debouncedValue, filters.q, updateFilters, value])

  return { value, setValue }
}
