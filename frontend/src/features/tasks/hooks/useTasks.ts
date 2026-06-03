import { useQuery } from '@tanstack/react-query';
import { getTasks } from '@/api/tasks';
import type { TaskStatus } from '@/types/task';

export const taskKeys = {
  all: ['tasks'] as const,
  list: (status?: TaskStatus) => [...taskKeys.all, { status: status ?? 'all' }] as const,
};

export function useTasks(status?: TaskStatus) {
  return useQuery({
    queryKey: taskKeys.list(status),
    queryFn: () => getTasks(status),
  });
}
