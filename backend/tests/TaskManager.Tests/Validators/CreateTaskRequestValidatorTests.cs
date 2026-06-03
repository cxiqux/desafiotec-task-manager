using FluentValidation.TestHelper;
using TaskManager.Api.Application.DTOs;
using TaskManager.Api.Application.Validators;

namespace TaskManager.Tests.Validators;

public class CreateTaskRequestValidatorTests
{
    private readonly CreateTaskRequestValidator _validator = new();

    [Theory]
    [InlineData("")]
    [InlineData("ab")]
    public void Should_Fail_When_Title_TooShortOrEmpty(string title)
    {
        var result = _validator.TestValidate(new CreateTaskRequest(title, null));
        result.ShouldHaveValidationErrorFor(x => x.Title);
    }

    [Fact]
    public void Should_Fail_When_Title_TooLong()
    {
        var result = _validator.TestValidate(new CreateTaskRequest(new string('a', 101), null));
        result.ShouldHaveValidationErrorFor(x => x.Title);
    }

    [Fact]
    public void Should_Fail_When_Description_TooLong()
    {
        var result = _validator.TestValidate(new CreateTaskRequest("título válido", new string('a', 501)));
        result.ShouldHaveValidationErrorFor(x => x.Description);
    }

    [Fact]
    public void Should_Pass_When_Valid()
    {
        var result = _validator.TestValidate(new CreateTaskRequest("Tarefa válida", "descrição"));
        result.ShouldNotHaveAnyValidationErrors();
    }
}
