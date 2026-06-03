# Gerenciador de Tarefas — Desafio Técnico

Aplicação fullstack de gerenciamento de tarefas (CRUD + filtro por status), com **.NET 8** no backend e **React + TypeScript** no frontend.

Permite criar, listar, filtrar por status, editar (exceto tarefas concluídas), concluir e excluir tarefas.

---

## Stack

| Camada | Tecnologias |
|--------|-------------|
| **Backend** | .NET 8, ASP.NET Core Web API, EF Core, SQLite, FluentValidation, xUnit |
| **Frontend** | React, TypeScript, Vite, TanStack Query, Axios, CSS Modules, Vitest |
| **Infra** | Docker, Docker Compose, Nginx |

---

## Arquitetura

Backend em **camadas dentro de um único projeto** (`TaskManager.Api`), com separação clara de responsabilidades:

```
backend/
└── src/TaskManager.Api/
    ├── Domain/          # Entidade TaskItem + enum, regras de negócio e exceções
    ├── Application/     # DTOs, Validators, Services, mapeamento (casos de uso)
    ├── Infrastructure/  # DbContext (EF Core + SQLite), configurações e migrations
    ├── Controllers/     # Endpoints REST
    ├── Middleware/      # Tratamento global de erros (ProblemDetails)
    └── Program.cs       # Composição (DI, JSON, CORS, Swagger)

frontend/
└── src/
    ├── api/             # Cliente HTTP (axios) + chamadas tipadas + tratamento de erro
    ├── types/           # Tipos TypeScript compartilhados (contrato da API)
    ├── components/      # UI reutilizável (Button, Modal)
    ├── features/tasks/  # Funcionalidade de tarefas (componentes + hooks React Query)
    └── utils/           # Utilitários (formatação de data)
```

**Decisões principais:**
- **Domínio rico**: a entidade encapsula o estado (setters privados) e as regras de negócio (ex.: tarefa concluída não pode ser editada) vivem no domínio, não espalhadas pelo controller.
- **Status como enum**, persistido como texto no banco e serializado em snake_case na API (`pending`, `in_progress`, `done`).
- **Erros padronizados** via middleware global retornando [ProblemDetails (RFC 7807)](https://datatracker.ietf.org/doc/html/rfc7807).
- **Datas (`createdAt`/`updatedAt`) sempre geradas pelo backend** em UTC; o cliente nunca as define.
- **Frontend desacoplado da rede**: componentes consomem hooks/funções tipadas, nunca o axios diretamente.

---

## API

Base URL local: `http://localhost:5107`

| Método | Rota | Descrição | Sucesso | Erros |
|--------|------|-----------|---------|-------|
| `POST` | `/tasks` | Cria uma tarefa | `201` | `400` |
| `GET` | `/tasks` | Lista tarefas (filtro: `?status=pending`) | `200` | `400` (status inválido) |
| `GET` | `/tasks/{id}` | Detalha uma tarefa | `200` | `404` |
| `PUT` | `/tasks/{id}` | Atualiza título, descrição e status | `200` | `400`, `404`, `409` (concluída) |
| `DELETE` | `/tasks/{id}` | Exclui uma tarefa | `204` | `404` |

**Status possíveis:** `pending`, `in_progress`, `done`.

**Campos da tarefa:** `id` (Guid), `title`, `description`, `status`, `createdAt`, `updatedAt`.

Documentação interativa (Swagger) disponível em `http://localhost:5107/swagger` ao rodar o backend em modo Development.

---

## Como executar

### Opção 1 — Docker (recomendado)

Pré-requisito: **Docker** + **Docker Compose**.

```bash
docker compose up --build
```

- Frontend: **http://localhost:8080**
- Backend (API): **http://localhost:5107**

Os dados ficam persistidos em um volume Docker (`backend-data`). Para parar e remover tudo (incluindo dados):

```bash
docker compose down -v
```

### Opção 2 — Manual (desenvolvimento)

Pré-requisitos: **.NET 8 SDK** e **Node.js 20+**.

**Backend:**
```bash
cd backend
dotnet tool restore          # opcional — só p/ criar novas migrations (dotnet-ef)
dotnet run --project src/TaskManager.Api
```
A API sobe em `http://localhost:5107` e aplica as migrations automaticamente (cria o `taskmanager.db`).

**Frontend** (em outro terminal):
```bash
cd frontend
npm install
npm run dev
```
O app sobe em `http://localhost:5173`. A URL da API é configurável via `frontend/.env` (`VITE_API_URL`).

---

## Testes

**Backend** (xUnit — domínio, validators e serviço):
```bash
cd backend
dotnet test
```

**Frontend** (Vitest + Testing Library):
```bash
cd frontend
npm test
```

---

## Estrutura de pastas (raiz)

```
.
├── backend/            # API .NET 8
├── frontend/           # SPA React + TypeScript
├── docker-compose.yml  # Orquestra backend + frontend
└── README.md
```
