import { Button } from '@/components/Button';
import type { Task } from '@/types/task';
import { TaskItem } from './TaskItem';
import styles from './TaskList.module.css';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  mutatingId?: string | null;
  onRetry: () => void;
  onComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskList({
  tasks,
  isLoading,
  isError,
  errorMessage,
  mutatingId,
  onRetry,
  onComplete,
  onEdit,
  onDelete,
}: TaskListProps) {
  if (isLoading) {
    return <div className={styles.state}>Carregando tarefas…</div>;
  }

  if (isError) {
    return (
      <div className={styles.state}>
        <p>{errorMessage ?? 'Não foi possível carregar as tarefas.'}</p>
        <Button variant="secondary" onClick={onRetry}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <div className={styles.state}>Nenhuma tarefa por aqui ainda.</div>;
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isMutating={mutatingId === task.id}
          onComplete={onComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
