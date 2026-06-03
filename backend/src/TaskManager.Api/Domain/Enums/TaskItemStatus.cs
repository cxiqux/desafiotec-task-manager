namespace TaskManager.Api.Domain.Enums;

// Serializado na API como "pending", "in_progress", "done".
public enum TaskItemStatus
{
    Pending,
    InProgress,
    Done
}
