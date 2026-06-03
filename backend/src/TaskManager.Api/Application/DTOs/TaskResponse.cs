using TaskManager.Api.Domain.Enums;

namespace TaskManager.Api.Application.DTOs;

public record TaskResponse(
    Guid Id,
    string Title,
    string? Description,
    TaskItemStatus Status,
    DateTime CreatedAt,
    DateTime UpdatedAt);
