import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { TaskFormValues } from '../types'
import { createTask, updateTask } from './tasks.api'
import { taskKeys } from './tasks.queries'

interface UpdateTaskVariables {
  id: string
  values: TaskFormValues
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
