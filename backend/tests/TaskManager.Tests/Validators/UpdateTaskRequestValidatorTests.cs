using FluentValidation.TestHelper;
using TaskManager.Api.Application.DTOs;
using TaskManager.Api.Application.Validators;
using TaskManager.Api.Domain.Enums;

namespace TaskManager.Tests.Validators;

public class UpdateTaskRequestValidatorTests
{
    private readonly UpdateTaskRequestValidator _validator = new();

    [Fact]
    public void Should_Fail_When_Title_Empty()
    {
        var result = _validator.TestValidate(new UpdateTaskRequest("", null, TaskItemStatus.Pending));
        result.ShouldHaveValidationErrorFor(x => x.Title);
    }

    [Fact]
    public void Should_Fail_When_Status_OutOfRange()
    {
        var result = _validator.TestValidate(new UpdateTaskRequest("Título", null, (TaskItemStatus)99));
        result.ShouldHaveValidationErrorFor(x => x.Status);
    }

    [Fact]
    public void Should_Pass_When_Valid()
    {
        var result = _validator.TestValidate(new UpdateTaskRequest("Título", "descrição", TaskItemStatus.Done));
        result.ShouldNotHaveAnyValidationErrors();
    }
}
