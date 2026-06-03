import { describe, expect, it } from 'vitest';
import { AxiosError } from 'axios';
import { getErrorMessage } from './errors';

function axiosErrorWith(data: unknown): AxiosError {
  const error = new AxiosError('Request failed');
  error.response = { data, status: 400, statusText: '', headers: {}, config: {} } as never;
  return error;
}

describe('getErrorMessage', () => {
  it('retorna o primeiro erro de campo quando há "errors"', () => {
    const error = axiosErrorWith({ errors: { Title: ['Título obrigatório'] }, detail: 'ignorado' });
    expect(getErrorMessage(error)).toBe('Título obrigatório');
  });

  it('usa "detail" quando não há "errors"', () => {
    const error = axiosErrorWith({ detail: 'Tarefa concluída não pode ser editada' });
    expect(getErrorMessage(error)).toBe('Tarefa concluída não pode ser editada');
  });

  it('usa o fallback para erro não-Axios', () => {
    expect(getErrorMessage(new Error('boom'), 'Mensagem padrão')).toBe('Mensagem padrão');
  });
});
