using TaskManager.Api.Domain.Enums;

namespace TaskManager.Api.Application.DTOs;

public record UpdateTaskRequest(string Title, string? Description, TaskItemStatus Status);
