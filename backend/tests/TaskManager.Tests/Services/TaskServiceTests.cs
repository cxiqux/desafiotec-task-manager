using FluentAssertions;
using FluentValidation;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Application.DTOs;
using TaskManager.Api.Application.Exceptions;
using TaskManager.Api.Application.Services;
using TaskManager.Api.Application.Validators;
using TaskManager.Api.Domain.Enums;
using TaskManager.Api.Domain.Exceptions;
using TaskManager.Api.Infrastructure.Persistence;
using TaskManager.Tests.TestSupport;

namespace TaskManager.Tests.Services;

public class TaskServiceTests : IDisposable
{
    private readonly SqliteConnection _connection;
    private readonly AppDbContext _dbContext;
    private readonly TaskService _service;

    public TaskServiceTests()
    {
        (_dbContext, _connection) = InMemoryDbContextFactory.Create();
        _service = new TaskService(
            _dbContext,
            new CreateTaskRequestValidator(),
            new UpdateTaskRequestValidator());
    }

    [Fact]
    public async Task CreateAsync_ShouldPersist_AsPending()
    {
        var result = await _service.CreateAsync(new CreateTaskRequest("Nova tarefa", "descrição"), CancellationToken.None);

        result.Status.Should().Be(TaskItemStatus.Pending);
        result.CreatedAt.Should().Be(result.UpdatedAt);
        (await _dbContext.Tasks.CountAsync()).Should().Be(1);
    }

    [Fact]
    public async Task CreateAsync_WithInvalidTitle_ShouldThrowValidation()
    {
        var act = () => _service.CreateAsync(new CreateTaskRequest("ab", null), CancellationToken.None);

        await act.Should().ThrowAsync<ValidationException>();
        (await _dbContext.Tasks.CountAsync()).Should().Be(0);
    }

    [Fact]
    public async Task GetAllAsync_ShouldFilterByStatus()
    {
        var a = await _service.CreateAsync(new CreateTaskRequest("Tarefa A", null), CancellationToken.None);
        await _service.CreateAsync(new CreateTaskRequest("Tarefa B", null), CancellationToken.None);
        await _service.UpdateAsync(a.Id, new UpdateTaskRequest("Tarefa A", null, TaskItemStatus.InProgress), CancellationToken.None);

        var inProgress = await _service.GetAllAsync(TaskItemStatus.InProgress, CancellationToken.None);

        inProgress.Should().ContainSingle().Which.Id.Should().Be(a.Id);
    }

    [Fact]
    public async Task UpdateAsync_NonExistent_ShouldThrowNotFound()
    {
        var act = () => _service.UpdateAsync(
            Guid.NewGuid(), new UpdateTaskRequest("Título válido", null, TaskItemStatus.Pending), CancellationToken.None);

        await act.Should().ThrowAsync<TaskNotFoundException>();
    }

    [Fact]
    public async Task UpdateAsync_OnDoneTask_ShouldThrowAlreadyCompleted()
    {
        var created = await _service.CreateAsync(new CreateTaskRequest("Tarefa", null), CancellationToken.None);
        await _service.UpdateAsync(created.Id, new UpdateTaskRequest("Tarefa", null, TaskItemStatus.Done), CancellationToken.None);

        var act = () => _service.UpdateAsync(
            created.Id, new UpdateTaskRequest("Tarefa", null, TaskItemStatus.Pending), CancellationToken.None);

        await act.Should().ThrowAsync<TaskAlreadyCompletedException>();
    }

    [Fact]
    public async Task DeleteAsync_ShouldRemove()
    {
        var created = await _service.CreateAsync(new CreateTaskRequest("Tarefa", null), CancellationToken.None);

        await _service.DeleteAsync(created.Id, CancellationToken.None);

        (await _dbContext.Tasks.CountAsync()).Should().Be(0);
    }

    [Fact]
    public async Task DeleteAsync_NonExistent_ShouldThrowNotFound()
    {
        var act = () => _service.DeleteAsync(Guid.NewGuid(), CancellationToken.None);

        await act.Should().ThrowAsync<TaskNotFoundException>();
    }

    public void Dispose()
    {
        _dbContext.Dispose();
        _connection.Dispose();
    }
}
