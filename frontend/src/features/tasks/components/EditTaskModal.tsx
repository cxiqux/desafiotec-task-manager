import { type FormEvent, useState } from 'react';
import { Modal } from '@/components/Modal';
import { Button } from '@/components/Button';
import { getErrorMessage } from '@/api/errors';
import type { Task, TaskStatus } from '@/types/task';
import { STATUS_LABELS, STATUS_ORDER } from '../taskStatus';
import { useUpdateTask } from '../hooks/useUpdateTask';
import styles from './EditTaskModal.module.css';

interface EditTaskModalProps {
  task: Task;
  onClose: () => void;
}

export function EditTaskModal({ task, onClose }: EditTaskModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? '');
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [error, setError] = useState<string | null>(null);
  const updateTask = useUpdateTask();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    try {
      await updateTask.mutateAsync({
        id: task.id,
        input: { title: title.trim(), description: description.trim() || null, status },
      });
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <Modal title="Editar tarefa" onClose={onClose}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Título
          <input
            className={styles.input}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
          />
        </label>

        <label className={styles.label}>
          Descrição
          <textarea
            className={styles.textarea}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={500}
            rows={3}
          />
        </label>

        <label className={styles.label}>
          Status
          <select
            className={styles.select}
            value={status}
            onChange={(event) => setStatus(event.target.value as TaskStatus)}
          >
            {STATUS_ORDER.map((option) => (
              <option key={option} value={option}>
                {STATUS_LABELS[option]}
              </option>
            ))}
          </select>
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.footer}>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={updateTask.isPending}>
            {updateTask.isPending ? 'Salvando…' : 'Salvar'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
