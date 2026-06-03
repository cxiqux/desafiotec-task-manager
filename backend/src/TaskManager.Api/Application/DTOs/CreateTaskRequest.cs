namespace TaskManager.Api.Application.DTOs;

// Status não é aceito na criação: toda tarefa nasce como "pending".
public record CreateTaskRequest(string Title, string? Description);
