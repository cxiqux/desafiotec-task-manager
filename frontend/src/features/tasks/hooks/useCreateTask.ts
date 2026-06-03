import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '@/api/tasks';
import type { CreateTaskInput } from '@/types/task';
import { taskKeys } from './useTasks';

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) => createTask(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}
