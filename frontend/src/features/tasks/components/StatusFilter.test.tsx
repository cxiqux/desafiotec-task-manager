import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StatusFilter } from './StatusFilter';

describe('StatusFilter', () => {
  it('renderiza todas as abas de status', () => {
    render(<StatusFilter value="all" onChange={() => {}} />);

    expect(screen.getByRole('tab', { name: 'Todas' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Pendente' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Em progresso' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Concluída' })).toBeInTheDocument();
  });

  it('marca a aba ativa com aria-selected', () => {
    render(<StatusFilter value="pending" onChange={() => {}} />);
    expect(screen.getByRole('tab', { name: 'Pendente' })).toHaveAttribute('aria-selected', 'true');
  });

  it('chama onChange com o status correto ao clicar', async () => {
    const onChange = vi.fn();
    render(<StatusFilter value="all" onChange={onChange} />);

    await userEvent.click(screen.getByRole('tab', { name: 'Em progresso' }));

    expect(onChange).toHaveBeenCalledWith('in_progress');
  });
});
