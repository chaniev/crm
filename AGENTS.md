# Repository Agent Rules

## Scope and routing

These rules apply throughout the repository. A nested `AGENTS.md` adds rules
for its scope and takes precedence there in case of conflict.

Read the instructions for every affected area. A shared contract change
includes the backend that owns it and every affected consumer.

| Affected area | Instructions |
|---|---|
| Backend | `backend/AGENTS.md` |
| Frontend | `frontend/AGENTS.md` |
| Telegram bot | `bot/AGENTS.md` |
| Deployment and runtime | `deploy/AGENTS.md` |
| Backlog | `backlog/AGENTS.md` |

Before editing code, read the style guide named by each affected stack.
New and modified code follows that guide. The harness checks automated rules,
and review covers conventions the tools cannot enforce. Changes to conventions
include the corresponding guide update.

## Terminology and task scope

- A **user request** is the current request in chat. It does not automatically
  create a backlog entry.
- A **backlog card** is a `TASK-NNN` Markdown file under `backlog/`.
- An **implementation task** is authorized project work on a dedicated branch
  and worktree, normally linked to a backlog card.
- An **implementation plan** describes work for review. Its existence alone
  grants no permission to start implementation.

## Product requirements registry

`docs/requirements/` is the source of truth for desired product behavior.
`docs/requirements/README.md` defines the format, statuses and change process.

- Every active card and unfinished plan contains requirements metadata.
- Each behavior-changing task references an existing `REQ-*` or adds one.
  The same task updates affected cards and `docs/requirements/CHANGELOG.md`.
- Implementation requires decision `принято` for every referenced requirement.
  A decision of `предложено` leaves the work unapproved.
- `none` requires a concrete reason why behavior is preserved. `pending` is
  valid only in `backlog/needs-clarification` for an unresolved product decision.

## Evidence and instruction precedence

For desired behavior, the following sources apply in descending priority.

1. Explicit user decisions in the current request, recorded in the registry
   in the same task when behavior changes.
2. Accepted requirements and the accepted card or plan linking them to the work.
3. Approved UX or architecture contracts consistent with those requirements.
4. Applicable root and nested `AGENTS.md` process and engineering rules.

For current behavior, evidence ranks from tests and public contracts or types,
through runtime and build configuration, to source code. Documentation provides
supporting context. An intentional behavior change includes updated validation.

Raise conflicts between sources of equal priority before making changes.
The same applies if a request conflicts with architecture, security, data
retention or deployment invariants.

## Plan decision readiness

Before changing project code, run the plan preflight in `docs/HARNESS.md`.
Execution requires `readiness: yes` and a passing preflight. A ready plan
records approval sources for all in-scope product and material technical
decisions, including UX direction, reviews, contracts, migration and rollback.

A new product or material technical choice stops the affected plan. It returns
to planning with `readiness: no` until the owner's decision is recorded, the
plan and applicable REQ or ADR are updated, and preflight passes again.
Independent ready plans may continue. Routine local details within agreed
contracts remain the executor's responsibility.

## Architecture invariants

Backend owns CRM business logic, including roles, permissions, access scope,
memberships, attendance, audit and validation. It also owns persistence
consistency, public and internal API contracts, and ProblemDetails.
Frontend and bot present these decisions without deriving CRM rules independently.

## Architecture decision workflow

`.agents/skills/architecture-decision/SKILL.md` applies before implementing
a significant, costly-to-reverse decision about layer ownership, shared contracts,
data or migrations, security boundaries, deployment topology, foundational
technology or a broad structural refactor. Routine local choices within existing
contracts need no ADR.

- Accepted `REQ-*` cards define product behavior. ADRs document technical choices
  in `docs/architecture/adr/`. Plans link to applicable ADRs.
- Agents may draft a `Proposed` ADR. Only an explicit user decision or a named
  human owner can make it `Accepted`.
- Cross-layer decisions require evidence from every affected producer and consumer.
- Broad structural refactors require explicit review by `refactoring-specialist`
  when available, or another qualified reviewer as described in `docs/AGENT_ROUTING.md`.

## Cross-layer change impact

A shared contract change includes updates and validation for all affected
consumers in the same task or an explicitly approved coordinated dependency.
Runtime and infrastructure changes require validation of every affected service.

| Change | Required synchronization |
|---|---|
| Staff API | `frontend/src/lib/api/**`, facade exports in `frontend/src/lib/api.ts`, affected UI and consumer tests |
| Internal Bot API | `bot/src/gym_crm_bot/crm/**` plus contract tests in backend and bot |
| Permissions or domain semantics | Backend authorization and domain coverage, consumers displaying backend decisions |
| ProblemDetails or validation | Backend contract tests and affected frontend and bot error mapping |
| Runtime variable | Service binding, both Compose files, `deploy/.env.example` and operational docs |
| Database schema | Migration policy in `backend/AGENTS.md`, clean bootstrap and every retained-database upgrade path |

## Capability and skill routing

Scoped instructions define the active skills and preferred roles.
`frontend/AGENTS.md` routes UI work by task. `docs/DESIGN_PROCESS.md` governs
prototype approval, implementation and acceptance. Archived skills are historical
references only. Repository rules, executable contracts and backend-owned CRM
decisions take precedence over generic skill guidance.

## Backlog capture

The first `зафиксируй` or `зафикчируй` in a user request triggers capture.
Append everything after that trigger to `backlog/inbox/YYYY-MM-DD.md` for the
current date, creating the file if needed. Other backlog work follows
`backlog/AGENTS.md`.

## Git task workspace policy

The coordinator owns workspace setup, integration and cleanup. Before starting,
resuming or cleaning up implementation work, read and follow
`.agents/skills/task-worktree/SKILL.md`.

- The primary repository stays on `main` for coordination only.
- Each implementation task has one dedicated branch and one dedicated worktree.
  The plan's branch name is used verbatim. Otherwise work starts from current
  `origin/main`.
- Each running stack has an isolated Docker Compose project.
- Any ambiguity about the branch, worktree, base, ownership of changes or
  dependencies blocks the affected work until resolved.

## Validation policy

Run verification from the repository root. `scripts/harness/commands.py` owns
the command matrix used by `.github/workflows/quality.yml`. Scoped instructions
define outcomes and additional scenarios without duplicating commands.

```sh
python3 scripts/harness/verify_change.py --base origin/main
```

For a task with a verification contract, add `--task-id TASK-NNN` for discovery.
The diagnostic alternative `--task-contract` takes an explicit path. The two
options are mutually exclusive. `--dry-run` previews selected areas and commands.
`docs/HARNESS.md` defines evidence, managed runtime and full-baseline fallback.

- Descriptive docs, requirements, backlog and Markdown agent or skill instructions
  use the selected knowledge checks without installing or testing unchanged apps.
- Mixed changes combine all affected areas. Executable resources, runtime config,
  shared contracts and unknown paths retain their required checks. Selector or
  knowledge validator changes also require harness regression tests.
- Task contracts can extend the diff-selected baseline with Playwright,
  runtime smoke or manual checks. Confirm only manual checks actually performed.

| Change | Required outcomes |
|---|---|
| Backend | Formatting, Release build, dependency audit and tests |
| Frontend | Install, audit, check and affected Playwright flows |
| Bot | Locked dependency sync, lint, format, typing and tests |
| Deploy or runtime | Both Compose configurations and affected behavior |
| Instructions or CI | Valid paths, command syntax and affected validation entry points |

Security and dependency audit failures must remain visible. Reports identify
skipped or blocked checks and the exact environment dependency still unverified.

## Code review rules

A finding identifies the violated contract, the failure path and its impact
on behavior, security, data or operations. Review covers duplicated CRM rules,
mixed layer responsibilities, hidden coupling, contract drift, bypassed
authorization, validation, idempotency or audit, destructive changes without
migration or rollback, and unrelated refactoring. CI handles formatting and
mechanical lint checks.
