using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Infrastructure.Persistence;

namespace TaskManager.Tests.TestSupport;

// SQLite in-memory: mais fiel que o EF InMemory (respeita o mapeamento real).
// A conexão precisa ficar aberta enquanto o banco existir.
public static class InMemoryDbContextFactory
{
    public static (AppDbContext Context, SqliteConnection Connection) Create()
    {
        var connection = new SqliteConnection("DataSource=:memory:");
        connection.Open();

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(connection)
            .Options;

        var context = new AppDbContext(options);
        context.Database.EnsureCreated();

        return (context, connection);
    }
}
