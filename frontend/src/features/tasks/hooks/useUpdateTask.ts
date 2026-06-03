import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTask } from '@/api/tasks';
import type { UpdateTaskInput } from '@/types/task';
import { taskKeys } from './useTasks';

interface UpdateTaskVariables {
  id: string;
  input: UpdateTaskInput;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateTaskVariables) => updateTask(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}
