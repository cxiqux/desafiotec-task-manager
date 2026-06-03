using TaskManager.Api.Domain.Enums;
using TaskManager.Api.Domain.Exceptions;

namespace TaskManager.Api.Domain.Entities;

// Nomeada TaskItem para não colidir com System.Threading.Tasks.Task.
public class TaskItem
{
    public Guid Id { get; private set; }
    public string Title { get; private set; } = null!;
    public string? Description { get; private set; }
    public TaskItemStatus Status { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public DateTime UpdatedAt { get; private set; }

    // Exigido pelo EF Core.
    private TaskItem()
    {
    }

    private TaskItem(string title, string? description)
    {
        Id = Guid.NewGuid();
        Title = title;
        Description = description;
        Status = TaskItemStatus.Pending;
        CreatedAt = DateTime.UtcNow;
        UpdatedAt = CreatedAt;
    }

    public static TaskItem Create(string title, string? description)
        => new(title, description);

    public void Update(string title, string? description, TaskItemStatus status)
    {
        EnsureEditable();

        Title = title;
        Description = description;
        Status = status;
        Touch();
    }

    // Tarefas concluídas não podem mais ser editadas.
    private void EnsureEditable()
    {
        if (Status == TaskItemStatus.Done)
        {
            throw new TaskAlreadyCompletedException(Id);
        }
    }

    private void Touch() => UpdatedAt = DateTime.UtcNow;
}
