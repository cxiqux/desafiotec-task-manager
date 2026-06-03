using TaskManager.Api.Application.DTOs;
using TaskManager.Api.Domain.Entities;

namespace TaskManager.Api.Application.Mapping;

public static class TaskMappingExtensions
{
    public static TaskResponse ToResponse(this TaskItem task) =>
        new(task.Id, task.Title, task.Description, task.Status, task.CreatedAt, task.UpdatedAt);
}
