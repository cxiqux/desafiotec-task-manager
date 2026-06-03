import { Button } from '@/components/Button';
import type { Task } from '@/types/task';
import { formatDate } from '@/utils/formatDate';
import { StatusBadge } from './StatusBadge';
import styles from './TaskItem.module.css';

interface TaskItemProps {
  task: Task;
  isMutating?: boolean;
  onComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskItem({ task, isMutating, onComplete, onEdit, onDelete }: TaskItemProps) {
  const isDone = task.status === 'done';

  return (
    <li className={styles.item}>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{task.title}</h3>
          <StatusBadge status={task.status} />
        </div>

        {task.description && <p className={styles.description}>{task.description}</p>}

        <span className={styles.date}>Criada em {formatDate(task.createdAt)}</span>
      </div>

      <div className={styles.actions}>
        {!isDone && (
          <Button variant="secondary" onClick={() => onComplete(task)} disabled={isMutating}>
            Concluir
          </Button>
        )}
        <Button
          variant="ghost"
          onClick={() => onEdit(task)}
          disabled={isDone || isMutating}
          title={isDone ? 'Tarefas concluídas não podem ser editadas' : undefined}
        >
          Editar
        </Button>
        <Button variant="danger" onClick={() => onDelete(task)} disabled={isMutating}>
          Excluir
        </Button>
      </div>
    </li>
  );
}
