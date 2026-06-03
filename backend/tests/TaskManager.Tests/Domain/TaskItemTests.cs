using FluentAssertions;
using TaskManager.Api.Domain.Entities;
using TaskManager.Api.Domain.Enums;
using TaskManager.Api.Domain.Exceptions;

namespace TaskManager.Tests.Domain;

public class TaskItemTests
{
    [Fact]
    public void Create_ShouldStartAsPending_WithUtcEqualTimestamps()
    {
        var task = TaskItem.Create("Estudar", "descrição");

        task.Id.Should().NotBe(Guid.Empty);
        task.Status.Should().Be(TaskItemStatus.Pending);
        task.Title.Should().Be("Estudar");
        task.Description.Should().Be("descrição");
        task.CreatedAt.Should().Be(task.UpdatedAt);
        task.CreatedAt.Kind.Should().Be(DateTimeKind.Utc);
    }

    [Fact]
    public void Update_ShouldChangeFields_AndKeepCreatedAt()
    {
        var task = TaskItem.Create("titulo", null);
        var createdAt = task.CreatedAt;

        task.Update("novo titulo", "nova descrição", TaskItemStatus.InProgress);

        task.Title.Should().Be("novo titulo");
        task.Description.Should().Be("nova descrição");
        task.Status.Should().Be(TaskItemStatus.InProgress);
        task.CreatedAt.Should().Be(createdAt);
        task.UpdatedAt.Should().BeOnOrAfter(createdAt);
    }

    [Fact]
    public void Update_OnDoneTask_ShouldThrow()
    {
        var task = TaskItem.Create("titulo", null);
        task.Update("titulo", null, TaskItemStatus.Done);

        var act = () => task.Update("tentativa", null, TaskItemStatus.Pending);

        act.Should().Throw<TaskAlreadyCompletedException>();
    }
}
