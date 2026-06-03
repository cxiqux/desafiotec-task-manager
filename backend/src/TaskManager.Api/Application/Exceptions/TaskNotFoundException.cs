namespace TaskManager.Api.Application.Exceptions;

public sealed class TaskNotFoundException : NotFoundException
{
    public TaskNotFoundException(Guid id) : base($"Tarefa '{id}' não encontrada.")
    {
    }
}
