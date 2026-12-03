# Trip Backend (`be-nest`)

Backend REST API service built with **NestJS 12**, **TypeORM (PostgreSQL)**, **JWT authentication**, and **OpenAPI (Swagger)**.

## Prerequisites

- **Node.js** `20.19+` or `22.12+`
- **pnpm**
- **PostgreSQL**

## Project Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a `.env` file from `.env.example` and configure your database and JWT secrets:

   ```bash
   cp .env.example .env
   ```

### Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | HTTP port to listen on | `3000` |
| `NODE_ENV` | Runtime environment (`development`, `production`) | — |
| `SWAGGER_ENABLED` | Set to `false` to disable `/docs` | `true` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | PostgreSQL username | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | — |
| `DB_NAME` | PostgreSQL database name | — |
| `DB_SSL` | Set to `true` to enable TLS (e.g., AWS RDS) | `false` |
| `JWT_ACCESS_SECRET` | Secret key for signing access JWTs | — |
| `JWT_ACCESS_EXPIRES_IN` | Access token TTL | `15m` |
| `JWT_REFRESH_SECRET` | Secret key for signing refresh JWTs | — |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token TTL | `7d` |

> **Note:** In `src/config/database.config.ts`, `synchronize` is always `false`. Pending migrations run automatically on startup when `NODE_ENV !== 'production'`, and SQL query logging is enabled when `NODE_ENV === 'development'`.

## Database Migrations

Migrations use TypeORM with [`src/database/data-source.ts`](src/database/data-source.ts) and [`scripts/migration.mjs`](scripts/migration.mjs).

```bash
# Generate a migration from entity changes (defaults to "Migration" if no name is passed)
pnpm run migration:generate AddTripTable

# Create an empty manual migration
pnpm run migration:create SeedInitialData

# Apply pending migrations locally
pnpm run migration:run

# Verify entities match migrations (for CI)
pnpm run migration:check

# Revert the latest migration
pnpm run migration:revert

# Production / RDS release step (uses pre-built dist/)
pnpm run migration:run:prod
```

## Running the App

```bash
# development
pnpm run start

# watch mode
pnpm run start:dev

# debug watch mode
pnpm run start:debug

# production build + run
pnpm run build
pnpm run start:prod
```

## API Documentation (Swagger / OpenAPI)

OpenAPI 3.0 documentation is configured in [`src/config/swagger.config.ts`](src/config/swagger.config.ts) with the `@nestjs/swagger` compiler plugin enabled in [`nest-cli.json`](nest-cli.json).

Once the server is running (default port `3000`):

- **Swagger UI (interactive):** `http://localhost:3000/docs`
- **OpenAPI JSON spec:** `http://localhost:3000/docs-json`
- **OpenAPI YAML spec:** `http://localhost:3000/docs-yaml`

### Using Authenticated Endpoints in Swagger UI

1. Call `POST /auth/register` or `POST /auth/login` to obtain an `accessToken`.
2. Click **Authorize** in Swagger UI and paste the `accessToken`.
3. Protected endpoints such as `GET /auth/me` will automatically include the `Authorization: Bearer <token>` header.

### Endpoints Overview

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Service greeting check |
| `POST` | `/auth/register` | Public | Register a new user and return user info + JWT pair |
| `POST` | `/auth/login` | Public | Authenticate with email/password and return user info + JWT pair |
| `POST` | `/auth/refresh` | Public | Exchange a refresh token for a new JWT pair |
| `GET` | `/auth/me` | Bearer JWT | Return the authenticated user's `userId` and `email` |

## Testing & Code Quality

```bash
# unit tests (Vitest)
pnpm run test

# unit tests in watch mode
pnpm run test:watch

# unit test coverage
pnpm run test:cov

# end-to-end tests
pnpm run test:e2e

# lint (oxlint)
pnpm run lint

# format (prettier)
pnpm run format
```

## Project Structure

```text
src/
├── auth/                  # JWT auth controller, service, guard, and DTOs
├── config/
│   ├── database.config.ts # PostgreSQL / TypeORM configuration
│   └── swagger.config.ts  # OpenAPI / Swagger UI setup
├── database/              # TypeORM module registration
├── users/                 # User entity, module, and service
├── app.controller.ts      # Root controller
├── app.module.ts          # Root module
└── main.ts                # Application bootstrap
test/
└── app.e2e-spec.ts        # End-to-end tests
```

## Conventions

- **ESM imports:** This package uses `"type": "module"`. Always include `.js` extensions on relative imports (for example, `import { AuthService } from './auth.service.js';`).
- **DTO & OpenAPI annotations:** Add `class-validator` rules and `@ApiProperty()` metadata (with `example` and `description`) to request/response DTOs, and document controller routes with `@ApiOperation()` and `@Api*Response()` decorators.
- **Testing:** Unit tests use Vitest (`vi.fn()` instead of `jest.fn()`).
