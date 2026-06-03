import { useState } from 'react';
import { getErrorMessage } from '@/api/errors';
import type { Task } from '@/types/task';
import { useTasks } from '../hooks/useTasks';
import { useUpdateTask } from '../hooks/useUpdateTask';
import { useDeleteTask } from '../hooks/useDeleteTask';
import { TaskForm } from './TaskForm';
import { StatusFilter, type StatusFilterValue } from './StatusFilter';
import { TaskList } from './TaskList';
import { EditTaskModal } from './EditTaskModal';
import styles from './TasksPage.module.css';

export function TasksPage() {
  const [filter, setFilter] = useState<StatusFilterValue>('all');
  const [editing, setEditing] = useState<Task | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const status = filter === 'all' ? undefined : filter;
  const tasksQuery = useTasks(status);
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const mutatingId = updateTask.isPending
    ? updateTask.variables?.id
    : deleteTask.isPending
      ? deleteTask.variables
      : null;

  async function handleComplete(task: Task) {
    setActionError(null);
    try {
      await updateTask.mutateAsync({
        id: task.id,
        input: { title: task.title, description: task.description, status: 'done' },
      });
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  }

  async function handleDelete(task: Task) {
    if (!window.confirm(`Excluir a tarefa "${task.title}"?`)) return;
    setActionError(null);
    try {
      await deleteTask.mutateAsync(task.id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Gerenciador de Tarefas</h1>
        <p className={styles.subtitle}>Organize suas tarefas de forma simples.</p>
      </header>

      <TaskForm />

      <StatusFilter value={filter} onChange={setFilter} />

      {actionError && (
        <p className={styles.actionError} role="alert">
          {actionError}
        </p>
      )}

      <TaskList
        tasks={tasksQuery.data ?? []}
        isLoading={tasksQuery.isLoading}
        isError={tasksQuery.isError}
        errorMessage={tasksQuery.error ? getErrorMessage(tasksQuery.error) : undefined}
        mutatingId={mutatingId}
        onRetry={() => tasksQuery.refetch()}
        onComplete={handleComplete}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {editing && <EditTaskModal task={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
