# Deploy Agent Rules

## Scope

Applies to all tasks inside `deploy/` together with the root `AGENTS.md`.
Deploy owns local and server-oriented runtime composition for the CRM stack.

---

## Main areas

- `docker-compose.yml` -> local/source-build service topology and runtime wiring
- `docker-compose.server.yml` -> image-only server runtime wiring
- `.env.example` -> tracked, non-secret runtime configuration contract
- `SERVER_INSTALL.md` -> server installation, validation, and recovery runbook
- `build-images.sh`, `export-images.sh`, `load-images.sh`, `lib/` -> image lifecycle tooling

---

## Runtime and secret rules

- Store secrets only in untracked runtime environment files or an approved
  secret store.
- Tracked examples contain inert placeholders only. Never commit working
  passwords, tokens, API credentials, cookies, private proxy access secrets, or
  MTProto session material.
- Keep PostgreSQL internal unless an explicit requirement approves publication.
- Service dependencies use health conditions. Named volumes, published ports
  and shutdown behavior are explicit. Runtime defaults match `.env.example`
  and require no undocumented host setup.
- Do not change public ports, internal service names, or volume names without
  updating all consumers, migration/recovery instructions, and validation.

---

## Compose parity

`docker-compose.yml` and `docker-compose.server.yml` must remain equivalent in
runtime service wiring. Expected differences are limited to source build
configuration versus prebuilt image use unless a documented server-only
exception is required.

When changing a service, environment variable, dependency, healthcheck, volume,
port, or shutdown rule:

- update both Compose files in the same task;
- update `deploy/.env.example` and affected operational documentation;
- validate both configurations;
- document any intentional parity exception next to the configuration.

---

## Parallel worktree runtime

When a CRM stack is started from a task worktree:

- use a task-local uncommitted `.env`;
- use a unique `COMPOSE_PROJECT_NAME`;
- use unique published `BACKEND_PORT` and `FRONTEND_PORT` values;
- rely on the task-specific Compose project to isolate networks, containers,
  and named volumes;
- set `BOT_ENABLED=false` unless bot runtime validation is required;
- never run multiple long-polling bot instances with the same Telegram token;
- resolve the exact Compose project before `down`, `down -v`, or cleanup;
- never stop or remove resources owned by another task workspace.

Use `.agents/skills/task-worktree/SKILL.md` for worktree and local runtime
isolation rules.

---

## Required validation

Use the root verification harness. Its canonical deploy area must validate both
Compose configurations and deployment shell syntax. Command definitions live
only in `scripts/harness/commands.py`.

If service wiring changes, validate affected startup, readiness, shutdown, one
representative dependency failure, and the documented recovery path.

If backend, frontend, or bot runtime variables change, also run the affected
layer checks from the nearest `AGENTS.md`.

---

## Code review rules

Flag:

- credentials or functional secrets in tracked examples or command output
- PostgreSQL or another private service published without an explicit requirement
- drift between local and server Compose runtime wiring
- dependency ordering without a meaningful health contract
- destructive cleanup with unresolved project, container, or volume ownership
- runtime variable changes missing service binding, example, consumer, or docs updates
- deploy scripts that lose image provenance, rollback, or platform clarity

Each operational change has a verification path and a compatible rollback or recovery path.

---

## Preferred capabilities

When available, prefer:

- docker-expert
- dotnet-backend-specialist
- react-specialist
- python-pro

The required deployment outcomes and validation do not depend on a particular
agent topology.
