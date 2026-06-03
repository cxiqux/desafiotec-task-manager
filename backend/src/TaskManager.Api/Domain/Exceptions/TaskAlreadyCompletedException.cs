namespace TaskManager.Api.Domain.Exceptions;

// Tentativa de editar tarefa concluída → HTTP 409 (Conflict).
public sealed class TaskAlreadyCompletedException : DomainException
{
    public TaskAlreadyCompletedException(Guid taskId)
        : base($"A tarefa '{taskId}' está concluída e não pode mais ser editada.")
    {
    }
}
