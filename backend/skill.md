# Backend Skill

## Scope
- Build APIs and server logic with FastAPI, PostgreSQL, SQLAlchemy, Pydantic, and Alembic.
- Keep HTTP routing in `app/api/routes`, persistence entities in `app/models`, validation contracts in `app/schemas`, business operations in `app/services`, database access in `app/repositories`, and general helpers in `app/utils`.

## Practices
- Keep route handlers focused on HTTP concerns and delegate work to services.
- Validate all external input with explicit Pydantic schemas.
- Keep database transactions and query behavior in the repository/service layers.
- Manage schema changes through Alembic migrations.
- Centralize configuration and database lifecycle management in `app/core`.
- Return stable, documented error responses and avoid exposing internal exception details.
- Cover API, service, and persistence behavior with focused tests in `tests/`.
- The installed `clerk-backend-api` skill applies only if this project is explicitly integrated with Clerk. The current FastAPI/PostgreSQL structure does not require Clerk; do not add Clerk or authentication endpoints by default.
- When using Clerk, follow that skill's endpoint discovery and request rules. Before any write request, verify `CLERK_SECRET_KEY` and `CLERK_BAPI_SCOPES`, obtain user confirmation, and follow its irreversible-delete and metadata safeguards.
- Keep Clerk-specific calls behind backend services; never expose a Clerk secret key to the frontend.
