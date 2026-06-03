import { type FormEvent, useState } from 'react';
import { Button } from '@/components/Button';
import { getErrorMessage } from '@/api/errors';
import { useCreateTask } from '../hooks/useCreateTask';
import styles from './TaskForm.module.css';

export function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const createTask = useCreateTask();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    try {
      await createTask.mutateAsync({
        title: title.trim(),
        description: description.trim() || null,
      });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>Nova tarefa</h2>

      <input
        className={styles.input}
        placeholder="Título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
      />

      <textarea
        className={styles.textarea}
        placeholder="Descrição (opcional)"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        maxLength={500}
        rows={2}
      />

      {error && <p className={styles.error}>{error}</p>}

      <Button type="submit" className={styles.submit} disabled={createTask.isPending}>
        {createTask.isPending ? 'Criando…' : 'Criar tarefa'}
      </Button>
    </form>
  );
}
