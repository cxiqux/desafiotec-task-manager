import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AxiosError } from 'axios';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as tasksApi from '@/api/tasks';
import { TaskForm } from './TaskForm';

vi.mock('@/api/tasks');

function renderForm() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <TaskForm />
    </QueryClientProvider>,
  );
}

describe('TaskForm', () => {
  beforeEach(() => vi.resetAllMocks());

  it('cria a tarefa com valores tratados e limpa os campos', async () => {
    const createMock = vi.mocked(tasksApi.createTask).mockResolvedValue({
      id: '1',
      title: 'Nova tarefa',
      description: null,
      status: 'pending',
      createdAt: '2026-06-03T10:00:00Z',
      updatedAt: '2026-06-03T10:00:00Z',
    });

    renderForm();
    const titleInput = screen.getByPlaceholderText('Título da tarefa');
    await userEvent.type(titleInput, 'Nova tarefa');
    await userEvent.click(screen.getByRole('button', { name: 'Criar tarefa' }));

    await waitFor(() =>
      expect(createMock).toHaveBeenCalledWith({ title: 'Nova tarefa', description: null }),
    );
    await waitFor(() => expect(titleInput).toHaveValue(''));
  });

  it('exibe a mensagem de erro quando a API falha', async () => {
    const error = new AxiosError('fail');
    error.response = {
      data: { errors: { Title: ['Título inválido'] } },
      status: 400,
      statusText: '',
      headers: {},
      config: {},
    } as never;
    vi.mocked(tasksApi.createTask).mockRejectedValue(error);

    renderForm();
    await userEvent.type(screen.getByPlaceholderText('Título da tarefa'), 'ab');
    await userEvent.click(screen.getByRole('button', { name: 'Criar tarefa' }));

    expect(await screen.findByText('Título inválido')).toBeInTheDocument();
  });
});
