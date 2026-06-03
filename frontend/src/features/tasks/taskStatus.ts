import type { TaskStatus } from '@/types/task';

export const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Pendente',
  in_progress: 'Em progresso',
  done: 'Concluída',
};

export const STATUS_ORDER: TaskStatus[] = ['pending', 'in_progress', 'done'];
