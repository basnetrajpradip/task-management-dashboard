import type { QueryKey } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { toApiError } from '@/lib/api-error'
import type { TaskFormValues, TaskListResponse } from '../types'
import { createTask, deleteTask, updateTask } from './tasks.api'
import { taskKeys } from './tasks.queries'

interface UpdateTaskVariables {
  id: string
  values: TaskFormValues
}

interface DeleteTaskContext {
  snapshots: Array<[QueryKey, TaskListResponse | undefined]>
}

export function useDeleteTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.lists() })

      const snapshots = queryClient.getQueriesData<TaskListResponse>({
        queryKey: taskKeys.lists(),
      })

      queryClient.setQueriesData<TaskListResponse>(
        { queryKey: taskKeys.lists() },
        (list) => {
          if (!list || !list.data.some((task) => task.id === id)) return list

          return {
            data: list.data.filter((task) => task.id !== id),
            meta: { ...list.meta, total: Math.max(0, list.meta.total - 1) },
          }
        },
      )

      return { snapshots } satisfies DeleteTaskContext
    },
    onError: (error, _id, context) => {
      for (const [queryKey, snapshot] of context?.snapshots ?? []) {
        queryClient.setQueryData(queryKey, snapshot)
      }

      toast.error('Could not delete task', {
        description: toApiError(error).message,
      })
    },
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: taskKeys.detail(id) })
      toast.success('Task deleted')
    },
    onSettled: (_data, error) => {
      void queryClient.invalidateQueries({
        queryKey: taskKeys.lists(),
        refetchType: error ? 'none' : 'active',
      })
    },
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, values }: UpdateTaskVariables) => updateTask(id, values),
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toast.success('Task updated')
    },
  })
}

export function useCreateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TaskFormValues) => createTask(values),
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toast.success('Task created')
    },
  })
}
