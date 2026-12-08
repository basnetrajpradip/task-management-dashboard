import { useCallback } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { taskSearchDefaults } from '../schemas/task.schema'
import type { TaskFilters } from '../types'

type TaskFilterPatch = Partial<TaskFilters>

export function useTaskFilters() {
  const filters = useSearch({ from: '/tasks/' })
  const navigate = useNavigate({ from: '/tasks/' })

  const updateFilters = useCallback(
    (patch: TaskFilterPatch, options?: { replace?: boolean }) => {
      void navigate({
        search: (previous) => ({
          ...previous,
          ...patch,
          page: patch.page ?? 1,
        }),
        replace: options?.replace ?? false,
      })
    },
    [navigate],
  )

  const setPage = useCallback(
    (page: number) => updateFilters({ page }),
    [updateFilters],
  )

  const resetFilters = useCallback(() => {
    void navigate({ search: { ...taskSearchDefaults } })
  }, [navigate])

  const isFiltered =
    filters.q !== taskSearchDefaults.q ||
    filters.status !== taskSearchDefaults.status ||
    filters.priority !== taskSearchDefaults.priority ||
    filters.sortBy !== taskSearchDefaults.sortBy ||
    filters.order !== taskSearchDefaults.order

  return { filters, updateFilters, setPage, resetFilters, isFiltered }
}
