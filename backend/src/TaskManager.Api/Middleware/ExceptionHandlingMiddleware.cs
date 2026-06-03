using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using TaskManager.Api.Application.Exceptions;
using TaskManager.Api.Domain.Exceptions;

namespace TaskManager.Api.Middleware;

public class ExceptionHandlingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;

    public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception exception)
        {
            await HandleAsync(context, exception);
        }
    }

    private async Task HandleAsync(HttpContext context, Exception exception)
    {
        var (status, title) = exception switch
        {
            ValidationException => (StatusCodes.Status400BadRequest, "Erro de validação."),
            NotFoundException => (StatusCodes.Status404NotFound, "Recurso não encontrado."),
            DomainException => (StatusCodes.Status409Conflict, "Conflito com o estado atual do recurso."),
            _ => (StatusCodes.Status500InternalServerError, "Erro interno do servidor.")
        };

        // Erros 500 são inesperados: registramos o detalhe e não o expomos ao cliente.
        if (status == StatusCodes.Status500InternalServerError)
        {
            _logger.LogError(exception, "Erro não tratado na requisição {Path}", context.Request.Path);
        }

        string detail;
        if (exception is ValidationException)
        {
            detail = "Um ou mais campos são inválidos.";
        }
        else if (status == StatusCodes.Status500InternalServerError)
        {
            detail = "Ocorreu um erro inesperado.";
        }
        else
        {
            detail = exception.Message;
        }

        var problem = new ProblemDetails
        {
            Status = status,
            Title = title,
            Detail = detail,
            Type = $"https://httpstatuses.io/{status}"
        };

        if (exception is ValidationException validation && validation.Errors.Any())
        {
            problem.Extensions["errors"] = validation.Errors
                .GroupBy(e => e.PropertyName)
                .ToDictionary(g => g.Key, g => g.Select(e => e.ErrorMessage).ToArray());
        }

        context.Response.StatusCode = status;
        context.Response.ContentType = "application/problem+json";
        await context.Response.WriteAsJsonAsync(problem);
    }
}
