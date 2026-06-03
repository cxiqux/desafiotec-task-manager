namespace TaskManager.Api.Domain.Exceptions;

// Base para violações de regra de negócio; traduzida em resposta HTTP pelo middleware.
public abstract class DomainException : Exception
{
    protected DomainException(string message) : base(message)
    {
    }
}
