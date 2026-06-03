import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Task } from '@/types/task';
import { TaskItem } from './TaskItem';

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: '1',
    title: 'Minha tarefa',
    description: 'descrição',
    status: 'pending',
    createdAt: '2026-06-03T10:00:00Z',
    updatedAt: '2026-06-03T10:00:00Z',
    ...overrides,
  };
}

const noop = () => {};

describe('TaskItem', () => {
  it('desabilita "Editar" e oculta "Concluir" em tarefa concluída', () => {
    render(
      <TaskItem task={makeTask({ status: 'done' })} onComplete={noop} onEdit={noop} onDelete={noop} />,
    );

    expect(screen.getByRole('button', { name: 'Editar' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Concluir' })).not.toBeInTheDocument();
  });

  it('chama onComplete ao clicar em "Concluir" numa tarefa pendente', async () => {
    const onComplete = vi.fn();
    const task = makeTask();
    render(<TaskItem task={task} onComplete={onComplete} onEdit={noop} onDelete={noop} />);

    await userEvent.click(screen.getByRole('button', { name: 'Concluir' }));

    expect(onComplete).toHaveBeenCalledWith(task);
  });
});
