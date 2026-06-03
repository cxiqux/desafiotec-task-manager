using FluentValidation;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Application.DTOs;
using TaskManager.Api.Application.Exceptions;
using TaskManager.Api.Application.Mapping;
using TaskManager.Api.Domain.Entities;
using TaskManager.Api.Domain.Enums;
using TaskManager.Api.Infrastructure.Persistence;

namespace TaskManager.Api.Application.Services;

public class TaskService : ITaskService
{
    private readonly AppDbContext _dbContext;
    private readonly IValidator<CreateTaskRequest> _createValidator;
    private readonly IValidator<UpdateTaskRequest> _updateValidator;

    public TaskService(
        AppDbContext dbContext,
        IValidator<CreateTaskRequest> createValidator,
        IValidator<UpdateTaskRequest> updateValidator)
    {
        _dbContext = dbContext;
        _createValidator = createValidator;
        _updateValidator = updateValidator;
    }

    public async Task<IReadOnlyList<TaskResponse>> GetAllAsync(TaskItemStatus? status, CancellationToken cancellationToken)
    {
        var query = _dbContext.Tasks.AsNoTracking();

        if (status is not null)
        {
            query = query.Where(t => t.Status == status);
        }

        var tasks = await query
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync(cancellationToken);

        return tasks.Select(t => t.ToResponse()).ToList();
    }

    public async Task<TaskResponse> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        var task = await FindOrThrowAsync(id, cancellationToken);
        return task.ToResponse();
    }

    public async Task<TaskResponse> CreateAsync(CreateTaskRequest request, CancellationToken cancellationToken)
    {
        await _createValidator.ValidateAndThrowAsync(request, cancellationToken);

        var task = TaskItem.Create(request.Title, request.Description);

        _dbContext.Tasks.Add(task);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return task.ToResponse();
    }

    public async Task<TaskResponse> UpdateAsync(Guid id, UpdateTaskRequest request, CancellationToken cancellationToken)
    {
        await _updateValidator.ValidateAndThrowAsync(request, cancellationToken);

        var task = await FindOrThrowAsync(id, cancellationToken);

        task.Update(request.Title, request.Description, request.Status);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return task.ToResponse();
    }

    public async Task DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var task = await FindOrThrowAsync(id, cancellationToken);

        _dbContext.Tasks.Remove(task);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    private async Task<TaskItem> FindOrThrowAsync(Guid id, CancellationToken cancellationToken)
    {
        return await _dbContext.Tasks.FirstOrDefaultAsync(t => t.Id == id, cancellationToken)
            ?? throw new TaskNotFoundException(id);
    }
}
