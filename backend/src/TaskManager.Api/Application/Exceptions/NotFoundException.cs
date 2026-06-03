namespace TaskManager.Api.Application.Exceptions;

// Recurso inexistente → HTTP 404 (mapeado no middleware).
public class NotFoundException : Exception
{
    public NotFoundException(string message) : base(message)
    {
    }
}
