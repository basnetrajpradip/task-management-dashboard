import { useNavigate, useSearch } from '@tanstack/react-router'
import type { TaskFilters } from '../types'

type TaskFilterPatch = Partial<TaskFilters>

export function useTaskFilters() {
  const filters = useSearch({ from: '/tasks/' })
  const navigate = useNavigate({ from: '/tasks/' })

  function updateFilters(
    patch: TaskFilterPatch,
    options?: { replace?: boolean },
  ) {
    void navigate({
      search: (previous) => ({
        ...previous,
        ...patch,
        page: patch.page ?? 1,
      }),
      replace: options?.replace ?? false,
    })
  }

  function setPage(page: number) {
    updateFilters({ page })
  }

  return { filters, updateFilters, setPage }
}
