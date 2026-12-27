# 2026-08-30 18:43
- moved: TASK-167, TASK-168
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-167-schedule-attendance-label.plan.md, /backlog/implementation-plans/TASK-168-attendance-today-worklist.plan.md

# 2026-08-19 22:49

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-118-attendance-start-time-snapshots.plan.md

## Skipped tasks
- TASK-118-attendance-start-time-snapshots.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; a detailed test-first plan was created for explicit review in branch `feature/TASK-118-attendance-start-time-snapshots` after TASK-117 is merged.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan selects one lazy occurrence-level `(GroupId, TrainingDate)` start-time snapshot shared by all client marks, preserved through `Unmarked`, and reused by web/internal-bot writes, history, audit, missed-training ordering and acknowledgement. It requires red/green PostgreSQL constraint/concurrency coverage, synchronized frontend/bot history consumers and clean-schema validation; unknown legacy time is not backfilled or presented as factual. Project code was not changed.

# 2026-08-16 17:16

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-117-group-weekday-specific-start-times.plan.md

## Skipped tasks
- TASK-117-group-weekday-specific-start-times.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; a detailed full-stack test-first plan was created for explicit review in branch `feature/TASK-117-group-weekday-specific-start-times`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan proposes the breaking `scheduleEntries[{weekday,startTime}]` contract, normalized child-table persistence, atomic exact-set replacement, synchronized backend/frontend/bot consumers, planning-stage mobile form UX/UI, red/green test evidence and clean PostgreSQL/device regression barriers. Project code was not changed.

# 2026-07-22 08:31

## Moved to implementation
- /backlog/implementation/TASK-077-membership-sale-amount-override.md

## Created implementation plans
- none — existing `/backlog/implementation-plans/TASK-077-membership-sale-amount-override.plan.md` was updated after product/architecture approval.

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 0
- plans updated: 1
- note: user approved active implementation status, whole-RUB-only catalog/sale/refund values, explicit confirmation of each new individual sale amount, nullable request semantics, strict preserve-SingleVisit inputs, canonical sale-owned behavior and executable assertion-based red/green testing. Project code was not changed; implementation remains isolated to `feature/TASK-077-membership-sale-amount-override`.

# 2026-07-22 00:30

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-077-membership-sale-amount-override.plan.md

## Skipped tasks
- TASK-077-membership-sale-amount-override.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; plan created for product/architecture review before active implementation in branch `feature/TASK-077-membership-sale-amount-override`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan makes `ClientMembershipSale.GrossAmount` the only monetary source, removes the duplicated membership amount, introduces explicit pricing provenance and nullable catalog support, and blocks execution until amount-only behavior, zero-amount policy and the sale-producing operation matrix are approved.

# 2026-07-21 22:06

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-069-membership-comment-audit.plan.md

## Skipped tasks
- TASK-069-membership-comment-audit.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; plan created for explicit review before active implementation in branch `feature/TASK-069-membership-comment-audit`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: stable membership identity was confirmed as `ClientMembershipSale.Id`/`saleId`; the plan keeps comment metadata on the sale, requires test-first authorization/audit/isolation coverage and blocks completion on any financial, validity, refund, write-off or versioning side effect.

# 2026-06-29 00:00

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-061-membership-validity-end-date.plan.md

## Skipped tasks
- TASK-061-membership-validity-end-date.md - not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; plan created for explicit review before active implementation in branch `fix/TASK-061-membership-validity-end-date`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: risky membership-semantics bugfix planned with backend-owned inclusive expiration calculation, frontend suggestion alignment, automated regression coverage for `2026-06-10 -> 2026-07-09`, and stop conditions for data migration or broader contract changes.

# 2026-06-28 23:08

## Moved to implementation
- /backlog/implementation/TASK-062-admin-active-label.md

## Created implementation plans
- /backlog/implementation-plans/TASK-062-admin-active-label.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: low-risk frontend UI-copy bugfix selected explicitly by user; plan keeps backend role semantics unchanged and defines automated regression coverage for administrator and trainer labels.

# 2026-06-12 14:06

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-060-expired-memberships-access.plan.md

## Skipped tasks
- TASK-060-expired-memberships-access.md - not moved: task is in `/backlog/risky` and touches roles, permissions and membership semantics; implementation plan created, active code execution requires explicit review and dedicated branch `feature/TASK-060-expired-memberships-access`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: risky task planning is allowed by the skill; source task remains in `/backlog/risky`, with regression barriers and stop conditions captured in the plan.

# 2026-06-09 20:12

## Moved to implementation
- /backlog/implementation/TASK-059-merge-home-attendance.md

## Created implementation plans
- /backlog/implementation-plans/TASK-059-merge-home-attendance.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: full-stack backend/frontend task selected because clarification is complete, scope is localized to access scope, routing, navigation and the merged home/attendance screen, and the plan includes automated regression barriers.

# 2026-05-07 21:28

## Moved to implementation
- /backlog/implementation/TASK-024-left-side-main-menu.md

## Created implementation plans
- /backlog/implementation-plans/TASK-024-left-side-main-menu.plan.md

## Skipped tasks
- TASK-023-client-card-notes.md — skipped: current backend client domain/contract has no notes field, so implementation would require a DB/schema migration; skill forbids moving migration-touching tasks into implementation.
- TASK-029-rename-users-to-trainers.md — skipped: current `Users` section manages administrators and coaches, not only trainers; task constraints require stopping for IA clarification in this case.

## Summary
- moved: 1
- skipped: 2
- plans created: 1

# 2026-05-07 21:56

## Moved to implementation
- /backlog/implementation/TASK-023-client-card-notes.md

## Created implementation plans
- /backlog/implementation-plans/TASK-023-client-card-notes.plan.md

## Skipped tasks
- TASK-029-rename-users-to-trainers.md — skipped: current `Users` section manages `HeadCoach`, `Administrator` and `Coach` accounts; task constraints require stopping if the section is not trainer-only.

## Summary
- moved: 1
- skipped: 1
- plans created: 1

# 2026-05-07 22:21

## Moved to implementation
- none

## Created implementation plans
- none

## Skipped tasks
- TASK-029-rename-users-to-trainers.md — skipped: current frontend `users` resource covers `HeadCoach`, `Administrator` and `Coach`, while task constraints require stopping if the section manages not only trainers; information architecture must be clarified before implementation planning.

## Summary
- moved: 0
- skipped: 1
- plans created: 0

# 2026-05-07 23:01

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-027-professional-client-privilege.plan.md
- /backlog/implementation-plans/TASK-031-branches-backend-domain-contracts.plan.md
- /backlog/implementation-plans/TASK-032-branches-frontend-settings-and-forms.plan.md
- /backlog/implementation-plans/TASK-033-branches-bot-contract-consumer.plan.md

## Skipped tasks
- TASK-027-professional-client-privilege.md — not moved: task is in `/backlog/risky`; high-risk planning is allowed, but active implementation selection requires explicit review.
- TASK-031-branches-backend-domain-contracts.md — not moved: task is in `/backlog/risky`; high-risk planning is allowed, but active implementation selection requires explicit review.
- TASK-032-branches-frontend-settings-and-forms.md — not moved: task is in `/backlog/risky` and depends on TASK-031 backend contracts; plan created, active implementation blocked until backend contract is stable.
- TASK-033-branches-bot-contract-consumer.md — not moved: task is in `/backlog/risky` and depends on TASK-031 backend contracts; plan created, active implementation blocked until backend contract is stable.

## Summary
- moved: 0
- skipped: 4
- plans created: 4

# 2026-05-12 22:19

## Moved to implementation
- /backlog/implementation/TASK-030-crm-settings-section.md

## Created implementation plans
- /backlog/implementation-plans/TASK-030-crm-settings-section.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1

# 2026-05-13 13:30

## Moved to implementation
- /backlog/implementation/TASK-029-rename-users-to-trainers.md

## Created implementation plans
- /backlog/implementation-plans/TASK-029-rename-users-to-trainers.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1

# 2026-05-13 17:18

## Moved to implementation
- /backlog/implementation/TASK-034-group-schedule-backend-model.md

## Created implementation plans
- /backlog/implementation-plans/TASK-034-group-schedule-backend-model.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1

# 2026-05-13 18:01

## Moved to implementation
- /backlog/implementation/TASK-035-group-schedule-frontend-experience.md

## Created implementation plans
- /backlog/implementation-plans/TASK-035-group-schedule-frontend-experience.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is marked high risk, but has clear acceptance criteria and no unresolved clarification questions; plan includes dependency, UX and regression barriers.

# 2026-05-13 20:42

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-026-statistics-and-financial-reports.plan.md

## Skipped tasks
- TASK-026-statistics-and-financial-reports.md - not moved: task is marked high risk and its own scope is decomposition into separate implementation tasks, not direct financial report implementation; plan created for safe backlog-only decomposition.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: direct product-code execution is intentionally blocked until TASK-026 creates smaller backend/frontend implementation tasks with automated regression barriers.

# 2026-05-13 20:54

## Moved to implementation
- none

## Created implementation tasks
- /backlog/risky/TASK-036-membership-refunds-sale-semantics.md
- /backlog/risky/TASK-037-financial-reports-backend-api.md
- /backlog/risky/TASK-038-finance-reports-frontend.md

## Closed tasks
- /backlog/done/TASK-026-statistics-and-financial-reports.md

## Created implementation plans
- none

## Skipped tasks
- none

## Summary
- moved: 0
- skipped: 0
- plans created: 0
- tasks created: 3
- tasks closed: 1
- note: TASK-026 was decomposed into three risky implementation tasks; direct product-code implementation remains delegated to those smaller tasks.

# 2026-05-13 22:33

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-037-financial-reports-backend-api.plan.md

## Skipped tasks
- TASK-037-financial-reports-backend-api.md - not moved: task is in `/backlog/risky`, touches financial aggregates and access behavior, and depends on `TASK-036` sale/refund/period attribution contracts before product-code execution.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for high-risk backend report API; active implementation is conditional on completing `TASK-036` and creating a dedicated TASK-037 branch from updated `main`.

# 2026-05-13 22:32

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-036-membership-refunds-sale-semantics.plan.md

## Skipped tasks
- TASK-036-membership-refunds-sale-semantics.md - not moved: task is in `/backlog/risky`; high-risk planning is allowed, but active implementation selection requires explicit review and a dedicated implementation branch.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for phased backend implementation of membership sale/refund semantics and historical attribution periods; source task remains in `/backlog/risky`.

# 2026-05-13 22:33

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-038-finance-reports-frontend.plan.md

## Skipped tasks
- TASK-038-finance-reports-frontend.md - not moved: task is marked high risk, depends on TASK-037 backend report API, and direct frontend implementation must wait for a stable backend contract; plan created for safe implementation preparation.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: TASK-038 remains in /backlog/risky; implementation can start later in feature/TASK-038-finance-reports-frontend after TASK-037 exposes the required report and access contracts.

# 2026-05-14 13:58

## Moved to implementation
- /backlog/implementation/TASK-043-schedule-calendar-like-view.md

## Created implementation plans
- /backlog/implementation-plans/TASK-043-schedule-calendar-like-view.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is marked high risk because it touches backend contract, frontend schedule UI and access behavior, but it has closed clarification questions, clear acceptance criteria and a concrete automated regression strategy.

# 2026-05-14 21:17

## Moved to implementation
- /backlog/implementation/TASK-042-audit-log-grid-actor-full-name.md

## Created implementation plans
- /backlog/implementation-plans/TASK-042-audit-log-grid-actor-full-name.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is medium risk and localized to frontend audit presentation; backend contract changes are out of scope unless implementation discovers missing actor full name data, in which case a backend follow-up should be created.

# 2026-05-14 22:33

## Moved to implementation
- /backlog/implementation/TASK-044-hide-technical-information.md

## Created implementation plans
- /backlog/implementation-plans/TASK-044-hide-technical-information.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is low risk and localized to frontend route-level presentation cleanup; implementation must preserve primary actions and add a Playwright regression barrier for absence of top service intro/hero blocks.

# 2026-05-15 00:15

## Moved to implementation
- /backlog/implementation/TASK-040-notifications-auto-dismiss.md

## Created implementation plans
- /backlog/implementation-plans/TASK-040-notifications-auto-dismiss.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is low risk and localized to frontend in-app notification behavior; implementation should start with explicit Mantine provider `autoClose`/`limit` and add a helper only if duplicate queues still accumulate.

# 2026-05-15 14:39

## Moved to implementation
- /backlog/implementation/TASK-045-schedule-mockup-polish.md
- /backlog/implementation/TASK-046-frontend-unified-visual-style.md

## Created implementation plans
- /backlog/implementation-plans/TASK-045-schedule-mockup-polish.plan.md
- /backlog/implementation-plans/TASK-046-frontend-unified-visual-style.plan.md

## Skipped tasks
- none

## Summary
- moved: 2
- skipped: 0
- plans created: 2
- note: selected explicit frontend visual batch. `TASK-045` must execute first in its own branch and produce reusable visual baseline/handoff notes; `TASK-046` must start later from updated `main` after `TASK-045` is available.

# 2026-05-20 19:48

## Moved to implementation
- /backlog/implementation/TASK-047-mobile-left-side-menu.md

## Created implementation plans
- /backlog/implementation-plans/TASK-047-mobile-left-side-menu.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task is low risk and localized to authenticated frontend app shell; implementation must keep navigation visibility driven by existing backend-derived user permissions and add responsive Playwright regression coverage for mobile left vertical navigation.

# 2026-05-20 23:53

## Moved to implementation
- /backlog/implementation/TASK-048-frontend-content-layout-contract.md

## Created implementation plans
- /backlog/implementation-plans/TASK-048-frontend-content-layout-contract.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: source task was explicitly selected from `/backlog/needs-clarification` but already had `Status: ready`; implementation is frontend-only, high-regression due to shared route layout, and must start with a `ui-designer` checkpoint before code migration.

# 2026-05-21 22:13

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-039-crm-messenger-chat-integration.plan.md

## Skipped tasks
- TASK-039-crm-messenger-chat-integration.md - not moved: source task remains in `/backlog/needs-clarification`, is marked high risk, and should be reviewed/decomposed before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for Telegram client chat integration. Direct execution is conditional on accepting the Telegram status limitations and choosing phased single-branch implementation or separate backend/frontend/runtime subtasks.

# 2026-05-21 22:50

## Moved to implementation
- none

## Created implementation plans
- none

## Skipped tasks
- TASK-039-crm-messenger-chat-integration.md - not moved: plan updated only. MVP decision is now fixed as separate official Telegram bot with one-time QR/deep-link onboarding.

## Summary
- moved: 0
- skipped: 1
- plans created: 0
- note: updated TASK-039 source notes and implementation plan to remove Telegram Business/user-account alternatives from MVP and to keep Telegram-level delivered/read receipts out of MVP.

# 2026-05-22 17:02

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-049-deploy-club-name-branding.plan.md

## Skipped tasks
- TASK-049-deploy-club-name-branding.md - not moved: source task remains in `/backlog/risky`, is medium risk due to backend/frontend/deploy runtime configuration, and should be executed only from its dedicated branch after plan review.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for deploy-time club name branding. Implementation should be contract-first via backend-normalized config, frontend consumption without separate env logic, deployment env examples, backend contract tests, frontend bootstrap/e2e coverage and compose validation.

# 2026-05-23 12:57

## Moved to implementation
- /backlog/implementation/TASK-052-frontend-content-layout-before-clients-mockups.md

## Created implementation plans
- /backlog/implementation-plans/TASK-052-frontend-content-layout-before-clients-mockups.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is a frontend-only prerequisite gate for `TASK-050` and must reconcile the `TASK-048` shared content-layout baseline with the clients mockups before unblocking clients-specific implementation.

# 2026-05-23 13:20

## Moved to implementation
- /backlog/implementation/TASK-051-mobile-bottom-navigation.md

## Created implementation plans
- /backlog/implementation-plans/TASK-051-mobile-bottom-navigation.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is a frontend-only all-screen mobile shell task that must derive bottom navigation from existing backend/session section access, keep desktop navigation unchanged and avoid fake notifications routes.

# 2026-05-24 12:33

## Moved to implementation
- /backlog/implementation/TASK-055-schedule-screen-mockups.md

## Created implementation plans
- /backlog/implementation-plans/TASK-055-schedule-screen-mockups.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is medium risk and localized to frontend schedule UI, with backend contract changes, schedule business rules and dated event semantics explicitly blocked unless a separate contract task is created.

# 2026-05-27 19:14

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-053-hide-group-type-system-identifier.plan.md

## Skipped tasks
- TASK-053-hide-group-type-system-identifier.md - not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; plan created for explicit review before any active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for full removal of group type `SystemIdentifier` from backend domain/schema/API/audit state and frontend consumers. Implementation must be contract-first in `feature/TASK-053-hide-group-type-system-identifier`, with backend tests, frontend lint/build/e2e, and final source search as regression barriers.

# 2026-05-27 23:25

## Moved to implementation
- /backlog/implementation/TASK-056-filter-panel-requirements.md

## Created implementation plans
- /backlog/implementation-plans/TASK-056-filter-panel-requirements.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is frontend-only, medium risk, and must use `feature/TASK-056-filter-panel-requirements` with `ui-designer` visual validation, `react-specialist` React structure ownership, Mantine/Onest preserved, and Playwright responsive regression coverage for all current filter screens.

# 2026-05-29 16:49

## Moved to implementation
- /backlog/implementation/TASK-057-audit-log-remove-object-column.md

## Created implementation plans
- /backlog/implementation-plans/TASK-057-audit-log-remove-object-column.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is low-risk and localized to the frontend audit log display. Implementation must use `feature/TASK-057-audit-log-remove-object-column`, keep backend audit contracts and details data unchanged, and add automated regression coverage for the removed visible title and `Объект` grid column.

# 2026-06-29 01:05

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-063-head-coach-group-assignment.plan.md

## Skipped tasks
- TASK-063-head-coach-group-assignment.md - not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; implementation plan created for explicit review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan created for allowing HeadCoach to be assigned as a group trainer through backend-owned options and validation, with report consumer compatibility, frontend group-form regression coverage, and explicit permission/access-scope regression barriers.

# 2026-07-12 19:33

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-064-home-attendance-membership-tabs.plan.md

## Skipped tasks
- TASK-064-home-attendance-membership-tabs.md - not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; implementation plan created for explicit review before active implementation selection in branch `feature/TASK-064-home-attendance-membership-tabs`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan localizes tri-state attendance, exact single-visit restoration provenance, atomic attendance/membership audit, shared internal bot compatibility, permission-aware tabs, row-level retry, state preservation and six-width responsive regression coverage.

# 2026-07-13 20:22

## Moved to implementation
- /backlog/implementation/TASK-065-groups-overview-compact.md

## Created implementation plans
- /backlog/implementation-plans/TASK-065-groups-overview-compact.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: task was explicitly selected by the user from `/backlog/tasks-ready`; it is a low-risk additive full-stack task prepared for `feature/TASK-065-groups-overview-compact`, with a separate backend summary contract, independent frontend loading/error states, UI-designer responsive/accessibility review, automated >50-row aggregation protection and Playwright geometry barriers.

# 2026-07-13 20:52

## Moved to implementation
- none

## Created implementation plans
- none

## Skipped tasks
- none

## Summary
- moved: 0
- skipped: 0
- plans created: 0
- plans updated: 1 (`TASK-065-groups-overview-compact.plan.md`)
- note: plan aligned with the latest approved desktop/mobile mockups and ui-designer review: no visible `Группы`, `Обзор групп`, `Список групп` or `Активные`; the additive backend summary contains only total and active-without-trainer counts; metrics and both actions share one <=60 px row with full `Создать группу` at 320 px, immediately before titleless list rows; visually hidden H1/H2 preserve accessibility.

# 2026-07-19 12:29

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-066-attendance-unmarked-default-filter.plan.md

## Skipped tasks
- TASK-066-attendance-unmarked-default-filter.md - not moved: source task remains in `/backlog/risky`, is medium risk and `Safe for Codex: no`; implementation plan created for explicit review before active implementation selection in branch `feature/TASK-066-attendance-unmarked-default-filter`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan localizes the change to a frontend derived view over the complete backend roster, removes rows only after confirmed save, preserves failed rows and retry, keeps a full-list view, and requires component, Playwright and backend attendance regression barriers.

# 2026-07-19 16:19

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-070-membership-catalog.plan.md

## Skipped tasks
- TASK-070-membership-catalog.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; implementation plan created for explicit review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-070-membership-catalog`, test-first PostgreSQL/API/UI coverage, immutable sale-price and atomic purchase/transfer barriers, administrator branch scope and audit. Updated requirement adds explicit catalog behavior kind `Professional`, removes the independent professional checkbox/write flow, derives privileges from the effective membership, preserves HeadCoach-only assignment and adds backend/frontend/bot regression coverage.

# 2026-07-19 20:15

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-067-missed-training-follow-up.plan.md

## Skipped tasks
- TASK-067-missed-training-follow-up.md — not moved: source task remains in `/backlog/tasks-ready`; risk is high and the current backend model has no canonical membership-freeze interval, while the acceptance criteria require freeze to break the missed-training sequence. Planning and safe decomposition completed pending prerequisite confirmation.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-067-missed-training-follow-up`, test-first streak and unified-attention coverage, backend-owned unique-client aggregation, an audited acknowledgement boundary, role/scope barriers, frontend/Telegram follow-up behavior, and an explicit prerequisite for freeze and lesson-occurrence semantics.

# 2026-07-21 09:18

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-068-client-comment-audit.plan.md

## Skipped tasks
- TASK-068-client-comment-audit.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; implementation plan created for explicit review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-068-client-comment-audit`, test-first nullable attribution and timestamp persistence, normalized note-transition semantics, safe current-name contract, exact note-audit cardinality, PII-free failure logging, role/scope access barriers and frontend localized rendering coverage.

# 2026-07-21 23:37

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-073-temporary-group-trainer-substitution.plan.md

## Skipped tasks
- TASK-073-temporary-group-trainer-substitution.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; implementation plan created for explicit security/architecture review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-073-temporary-group-trainer-substitution`, a separate substitution model, inclusive club-date semantics, concurrency-safe overlap protection, one backend-owned effective assignment service across web/attendance/photo/internal bot consumers, atomic audit, financial non-attribution and test-first fixed-date/backend/frontend regression barriers.

# 2026-07-23 18:08

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-078-membership-write-regressions.plan.md

## Skipped tasks
- TASK-078-membership-write-regressions.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `fix/TASK-078-membership-write-regressions`, separates the five write symptoms, requires a real-PostgreSQL red/green barrier beyond existing EF InMemory API tests, preserves TASK-070/TASK-077 lifecycle and immutable sale semantics, and covers atomic sale/version/audit writes, stable ProblemDetails, deterministic target selection, payment attribution, membership-scoped idempotency and frontend reload/error regression.

# 2026-07-23 19:55

## Moved to implementation
- /backlog/implementation/TASK-078-membership-write-regressions.md

## Created implementation plans
- none

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 0
- note: user explicitly approved execution of the reviewed TASK-078 plan in `fix/TASK-078-membership-write-regressions`; high-risk safeguards remain test-first real-PostgreSQL coverage, atomic audit/idempotency, exact card targeting and no production data repair.

# 2026-07-23 21:22

## Completed
- /backlog/done/TASK-078-membership-write-regressions.md
- /backlog/done/TASK-078-membership-write-regressions.plan.md

## Validation
- Backend: focused real-PostgreSQL/idempotency/model tests and full `GymCrm.slnx` suite passed.
- Frontend: 47 unit/component tests, lint, build and 6 focused Playwright scenarios passed.
- Bot: ruff and 36 pytest cases passed.
- Local stand: recreated twice from empty volumes; all four services healthy; purchase, correction, mark-payment, renewal and fresh reload smoke passed.

## Summary
- TASK-078 implemented on `fix/TASK-078-membership-write-regressions`.
- No new migration was created; membership idempotency storage and its explicit PostgreSQL-safe unique index were added to `InitialCreate` and the model snapshot.
- No production data repair was performed.
# 2026-07-23 23:00

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-079-client-birth-date-profile.plan.md

## Skipped tasks
- TASK-079-client-birth-date-profile.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit privacy/contract review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-079-client-birth-date-profile`, nullable PostgreSQL `date` storage with no backfill, exact create/update/details date-only contract, existing permissions and client-audit snapshots, explicit clear semantics, frontend full-year/leap-day calculation and API/component/Playwright regression barriers.

# 2026-07-24 13:05

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-083-membership-payment-status-simplification.plan.md

## Skipped tasks
- TASK-083-membership-payment-status-simplification.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit product/architecture review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-083-membership-payment-status-simplification`, moves payment metadata from membership version to paid-by-definition sale, separates payment/purchase/record/validity dates, reports sales by payment date with purchase-date organizational attribution, removes unpaid web/bot/attendance semantics, and requires real-PostgreSQL atomicity/schema/report barriers plus frontend and bot red/green coverage.

# 2026-07-24 20:14

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-082-super-administrator-role.plan.md

## Skipped tasks
- TASK-082-super-administrator-role.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit security/architecture review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-082-super-administrator-role`, one backend-owned four-role capability/actor-target/scope matrix, explicit `branchId` session contract, protected staff endpoints, atomic role/branch audit, two-branch attendance and operational access, HeadCoach-only negative barriers, TASK-080/TASK-081 boundaries and synchronized frontend/internal-bot/Python consumers.

# 2026-07-25 00:09

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-081-administrator-group-type-settings.plan.md

## Skipped tasks
- TASK-081-administrator-group-type-settings.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit permission/regression review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `fix/TASK-081-administrator-group-type-settings`, separates group-type visibility from staff `createRoleOptions` and neighboring settings tabs, preserves the backend `ManageSettings` role matrix, and requires frontend red/green role/edit coverage plus backend API, CSRF, linked-group and exact audit regression barriers.

# 2026-07-25 01:20

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-080-administrator-authorized-group-attendance.plan.md

## Skipped tasks
- TASK-080-administrator-authorized-group-attendance.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed test-first plan created for explicit security/architecture review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-080-administrator-authorized-group-attendance`, a dedicated audited grant model, explicit session attendance scope, compare-and-swap manager updates, branch/role/group lifecycle barriers, in-transaction save reauthorization against revoke races, shared web/internal-bot filtering and frontend desktop/390 px management/recovery coverage.

# 2026-07-26 12:13

## Moved to implementation
- /backlog/implementation/TASK-090-shared-mobile-ui-system.md

## Created implementation plans
- /backlog/implementation-plans/TASK-090-shared-mobile-ui-system.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: explicit user-selected TASK-090 moved from tasks-ready under the risky-task planning policy. Plan keeps implementation test-first, isolates work to branch `feature/TASK-090-shared-mobile-ui-system`, preserves backend ownership of CRM rules, and limits the foundation to shared mobile UI, theme/background config, semantic tokens, representative migration and regression barriers without implementing dependent TASK-085-TASK-089 workflows.

# 2026-07-26 16:43

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-091-administrator-role-creation-flow.plan.md

## Skipped tasks
- TASK-091-administrator-role-creation-flow.md — not moved: source task remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; detailed UX/UI and test-first plan created for explicit security/architecture review before active implementation selection.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan defines `feature/TASK-091-administrator-role-creation-flow`, separates administrative and trainer endpoint role families without changing the TASK-082 authorization matrix, requires backend unit/integration and frontend component/Playwright tests before functional code, preserves exact branch/global scope and audit semantics, and keeps TASK-092 in a separate branch.

# 2026-07-26 23:56

## Moved to implementation
- /backlog/implementation/TASK-084-mobile-touch-targets-compact-height.md
- /backlog/implementation/TASK-085-mobile-client-search.md
- /backlog/implementation/TASK-086-mobile-groups-search-filter-paging.md
- /backlog/implementation/TASK-087-coach-schedule-effective-scope.md
- /backlog/implementation/TASK-088-permission-redirect-feedback.md
- /backlog/implementation/TASK-089-desktop-client-list-preview-overflow.md
- /backlog/implementation/TASK-092-remove-administrator-widgets.md

## Created implementation plans
- /backlog/implementation-plans/TASK-084-mobile-touch-targets-compact-height.plan.md
- /backlog/implementation-plans/TASK-085-mobile-client-search.plan.md
- /backlog/implementation-plans/TASK-086-mobile-groups-search-filter-paging.plan.md
- /backlog/implementation-plans/TASK-087-coach-schedule-effective-scope.plan.md
- /backlog/implementation-plans/TASK-088-permission-redirect-feedback.plan.md
- /backlog/implementation-plans/TASK-089-desktop-client-list-preview-overflow.plan.md
- /backlog/implementation-plans/TASK-092-remove-administrator-widgets.plan.md

## Skipped tasks
- none

## Summary
- moved: 7
- skipped: 0
- plans created: 7
- note: user explicitly selected the seven-task batch. Every task has a dedicated branch, isolated-worktree precondition, tests-before-production red/green order and automated regression barrier. TASK-087 keeps its high-risk data-visibility classification but is marked Safe for Codex, uses the existing backend-owned `IEffectiveGroupAssignmentService`, and has explicit security/non-leakage gates. TASK-085 and TASK-089 have mandatory execution dependencies on TASK-017; TASK-089 also follows TASK-085.

# 2026-07-27 00:40

## Moved to implementation
- /backlog/implementation/TASK-093-add-button-placement.md
- /backlog/implementation/TASK-094-filter-surface-consistency.md
- /backlog/implementation/TASK-095-remove-residual-service-copy.md
- /backlog/implementation/TASK-096-trainer-list-search.md

## Created implementation plans
- /backlog/implementation-plans/TASK-093-add-button-placement.plan.md
- /backlog/implementation-plans/TASK-094-filter-surface-consistency.plan.md
- /backlog/implementation-plans/TASK-095-remove-residual-service-copy.plan.md
- /backlog/implementation-plans/TASK-096-trainer-list-search.plan.md

## Skipped tasks
- none

## Summary
- moved: 4
- skipped: 0
- plans created: 4
- note: user explicitly selected the four-task batch. UX research and UI handoff fixed the safe execution order as TASK-094 → TASK-093 → TASK-096, with TASK-095 after overlapping shared-toolbar work. TASK-086 remains owner of Groups search/filter/paging and TASK-092 remains owner of administrator widget removal. Every plan uses a separate branch/worktree, tests-before-production red/green order and automated mobile/theme/accessibility regression barrier; project code was not changed.

# 2026-07-27 20:00

## Moved to implementation
- /backlog/implementation/TASK-097-trainer-edit-single-return-action.md
- /backlog/implementation/TASK-098-trainer-list-default-badges-cleanup.md
- /backlog/implementation/TASK-099-audit-log-remove-action-column.md
- /backlog/implementation/TASK-101-remove-residual-metric-widgets-settings-group-edit.md

## Created implementation plans
- /backlog/implementation-plans/TASK-097-trainer-edit-single-return-action.plan.md
- /backlog/implementation-plans/TASK-098-trainer-list-default-badges-cleanup.plan.md
- /backlog/implementation-plans/TASK-099-audit-log-remove-action-column.plan.md
- /backlog/implementation-plans/TASK-100-membership-catalog-list-type-badges.plan.md
- /backlog/implementation-plans/TASK-101-remove-residual-metric-widgets-settings-group-edit.plan.md

## Skipped tasks
- TASK-100-membership-catalog-list-type-badges.md — not moved: source remains in `/backlog/needs-clarification`, `Safe for Codex: no`; product must decide whether the single exceptional `Профессиональный` system badge remains after generic type badges are removed. A conditional test-first plan was created with `Ready for Codex execution: no`.

## Summary
- moved: 4
- skipped: 1
- plans created: 5
- note: user explicitly selected the five-task batch. TASK-098 runs after TASK-096; TASK-101 runs after TASK-086/TASK-092; TASK-097 runs after TASK-095/TASK-101 to avoid overlapping ownership. Every executable task has a separate branch/worktree precondition, tests-before-production red/green order and automated component/Playwright/mobile regression barrier. TASK-100 was planned but not selected for execution because its TASK-070 product contract is unresolved. Project code was not changed.

# 2026-07-27 20:56

## Moved to implementation
- /backlog/implementation/TASK-017-client-list-return-state.md

## Created implementation plans
- /backlog/implementation-plans/TASK-017-client-list-return-state.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected low-risk frontend TASK-017. The plan uses branch `fix/TASK-017-client-list-return-state`, a versioned per-history-entry state boundary without URL/localStorage/sessionStorage or cached client data, unit and frontend integration tests before production code, red/green Playwright coverage for browser Back and the explicit return CTA, direct-link/stale-data fallbacks, mobile WebKit checks and one reusable contract for downstream TASK-085/TASK-089. Project code was not changed.

# 2026-07-28 00:45

## Moved to implementation
- /backlog/implementation/TASK-100-membership-catalog-list-type-badges.md

## Updated implementation plans
- /backlog/implementation-plans/TASK-100-membership-catalog-list-type-badges.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans updated: 1
- note: product clarification is resolved: all behavior/type/system badges are
  removed only from membership catalog list rows, including `Professional`;
  TASK-070 semantics and other interfaces remain unchanged. TASK-100 is
  low-risk and Safe for Codex, uses dedicated branch
  `fix/TASK-100-membership-catalog-list-type-badges`, preserves tests-before-
  production order and waits for TASK-093 merge because both plans touch
  `MembershipCatalogSettings.tsx`. Project code was not changed.

# 2026-07-29 00:15

## Status reviewed
- /backlog/implementation/TASK-084-mobile-touch-targets-compact-height.md

## Result
- status remains: `implementation`
- implementation state: `not_started`
- reviewed main: `6a9d28b1131a4561d150130ec697256e30f712a0`
- merge/branch found: no TASK-084 implementation branch or merge

## Evidence
- PR #107 on current `main` belongs to TASK-091 and does not close TASK-084.
- Known undersized controls remain: `36px` locator clear, `40px` mobile client
  pagination and `42px` schedule refresh.
- Required machine-readable touch-target inventory is absent.
- No acceptance or task-specific test checklist item was marked complete.

## Summary
- moved: 0
- completed: 0
- note: TASK-084 remains selected for implementation, but execution has not
  started. The next step is the declared isolated branch/worktree and the
  approved test-first plan.

# 2026-07-31 19:22

## Moved to implementation
- /backlog/implementation/TASK-102-remove-settings-tab-title-duplication.md

## Created implementation plans
- /backlog/implementation-plans/TASK-102-remove-settings-tab-title-duplication.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected low-risk frontend TASK-102. The plan uses
  dedicated branch `fix/TASK-102-remove-settings-tab-title-duplication`, an
  isolated worktree from current `origin/main`, component/Playwright tests
  before production code, expected red verification for four embedded
  `SectionHeader` instances, a standalone BranchSettings title guard, named
  tab-panel/accessibility coverage and responsive regression barriers for all
  required mobile, compact-height, tablet and desktop sizes. Project code was
  not changed.

# 2026-07-31 20:05

## Completed implementation
- /backlog/done/TASK-102-remove-settings-tab-title-duplication.md

## Completed implementation plan
- /backlog/done/TASK-102-remove-settings-tab-title-duplication.plan.md

## Evidence
- implementation commit: `f83065c`
- frontend lint, build and raw-color checks passed
- 413 unit tests passed
- 64 affected Chromium Playwright tests passed
- 32 target-iPhone WebKit tests passed
- backend and database structure were unchanged; migration was not required
- no Docker Compose task stack was created

## Summary
- moved to done: 1
- completed: 1
- note: TASK-102 removed the four duplicated embedded settings titles and
  three approved decorative descriptions while preserving named tab panels,
  toolbar operations, standalone branch title and operational state headings.

# 2026-08-02 15:22

## Moved to implementation
- /backlog/implementation/TASK-104-attendance-workbench-first-action.md

## Created implementation plans
- /backlog/implementation-plans/TASK-104-attendance-workbench-first-action.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, Safe-for-Codex frontend TASK-104.
  UX research and UI design handoffs fixed one compact attendance workbench
  header, removal of duplicated group/date/schedule context, row-local recovery,
  readable date minimums and above-fold primary-action geometry. The plan uses
  dedicated branch `fix/TASK-104-attendance-workbench-first-action`, an isolated
  worktree from current `origin/main`, tests-before-production red/green order
  and automated portrait, compact-height and target-iPhone WebKit regression
  barriers. Project code was not changed.

# 2026-08-02 15:57

## Moved to implementation
- /backlog/implementation/TASK-106-parallel-schedule-readability.md

## Created implementation plans
- /backlog/implementation-plans/TASK-106-parallel-schedule-readability.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, Safe-for-Codex frontend TASK-106.
  UX research and UI design handoffs fixed a desktop-only hybrid of readable
  individual overlap cards and grouped summary + Mantine Popover for dense or
  undersized clusters, with exact decision-data, keyboard/focus behavior and
  mobile timeline preservation. The plan uses dedicated branch
  `fix/TASK-106-parallel-schedule-readability`, an isolated worktree from
  current `origin/main`, unit/component/Playwright tests before production code
  and automated desktop, responsive and target-iPhone regression barriers.
  Project code was not changed.

# 2026-08-02 16:53

## Moved to implementation
- /backlog/implementation/TASK-107-audit-log-mobile-density-focus.md

## Created implementation plans
- /backlog/implementation-plans/TASK-107-audit-log-mobile-density-focus.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, Safe-for-Codex frontend TASK-107.
  UX research and UI design handoffs fixed a `96–124px` compact mobile row,
  exact/raw technical-description handling, responsive `44 x 44px`
  pagination, timer-free Mantine modal focus return and explicit retry/stale
  states. The plan uses dedicated branch
  `fix/TASK-107-audit-log-mobile-density-focus`, an isolated worktree from
  current `origin/main`, unit/component/integration/Playwright tests before
  production code, and automated portrait, compact-height and target-iPhone
  WebKit regression barriers. Project code was not changed.

# 2026-08-02 17:00

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-108-finance-report-task-first-hierarchy.plan.md

## Skipped tasks
- TASK-108-finance-report-task-first-hierarchy.md — not moved: source task
  remains in `/backlog/risky`, is medium risk and `Safe for Codex: no`; plan
  created for human financial-trust review before active implementation in
  branch `fix/TASK-108-finance-report-task-first-hierarchy`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan is frontend-only, keeps backend finance values/query params/
  permissions unchanged, requires component and Playwright red tests before
  functional code, and blocks execution on formula, attribution, stale-scope
  or financial-trust changes without review. Project code was not changed.

# 2026-08-16 17:14

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-114-membership-comment-isolation-regression.plan.md

## Skipped tasks
- TASK-114-membership-comment-isolation-regression.md — not moved: source task
  remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; a
  test-first diagnostic and implementation plan was created for explicit human
  review before active execution in branch
  `fix/TASK-114-membership-comment-isolation-regression`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: current `main` inspection already shows sale-local persistence,
  projection, frontend grouping and request identity, while existing coverage
  is mostly EF InMemory or mocked at the missing vertical boundary. The plan
  therefore requires an exact two-sale real-PostgreSQL red scenario before any
  functional change, uses component/Playwright row-local barriers, and stops
  speculative implementation if current `origin/main` is green so deployment
  or version skew can be reconciled. Project code was not changed.

# 2026-08-16 17:14

## Moved to implementation
- /backlog/implementation/TASK-116-client-profile-context-navigation.md

## Created implementation plans
- /backlog/implementation-plans/TASK-116-client-profile-context-navigation.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, `Safe for Codex: yes`,
  frontend-only TASK-116. The plan preserves backend-owned client scope and
  existing client/group list return snapshots, introduces a versioned typed
  history-state origin for attendance/group round trips, and requires pure
  state, component, route-integration and Playwright tests before production
  code. Dedicated branch `fix/TASK-116-client-profile-context-navigation`, an
  isolated worktree, pending-save recovery, mark-first keyboard priority,
  responsive geometry and target-iPhone WebKit barriers are mandatory. Project
  code was not changed.

# 2026-08-16 17:37

## Moved to implementation
- /backlog/implementation/TASK-112-schedule-single-day-mode.md

## Created implementation plans
- /backlog/implementation-plans/TASK-112-schedule-single-day-mode.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, `Safe for Codex: yes`,
  frontend-only TASK-112. UX research and UI-design handoffs fixed a wide-only
  `Неделя / День` switch, reusable day view, canonical
  `mode=week|day&weekday=1..7` history contract, responsive effective-mode
  policy and keyboard/focus behavior. The plan uses dedicated branch
  `feature/TASK-112-schedule-single-day-mode`, an isolated worktree,
  pure/component/integration/Playwright tests before production code and
  automated target-iPhone/overflow regression barriers. Backend/API and TASK-106
  overlap logic remain outside scope; project code was not changed.

# 2026-08-16 17:34

## Moved to implementation
- /backlog/implementation/TASK-111-ux-audit-regression-matrix.md

## Created implementation plans
- /backlog/implementation-plans/TASK-111-ux-audit-regression-matrix.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected low-risk, `Safe for Codex: yes`, test-only
  TASK-111. The plan formalizes attendance/settings/audit/schedule/profile
  surface and viewport coverage, separates page overflow from decision-data
  loss, uses branch `fix/TASK-111-ux-audit-regression-matrix`, preserves
  tests-before-harness/product order and requires Chromium, touch inventory
  and target-iPhone WebKit regression barriers. Full green execution is gated
  on TASK-106/107/109/110 being merged into `origin/main`; unresolved TASK-103
  navigation naming is excluded. Project code was not changed.

# 2026-08-16 17:39

## Moved to implementation
- /backlog/implementation/TASK-110-mobile-profile-trigger-touch-target.md

## Created implementation plans
- /backlog/implementation-plans/TASK-110-mobile-profile-trigger-touch-target.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected low-risk, `Safe for Codex: yes`, frontend-only
  TASK-110. The UI/React feasibility handoff localized the production fix to
  the actual profile-button border box, preserving Mantine menu semantics,
  visible icons and header rhythm. The plan uses dedicated branch
  `fix/TASK-110-mobile-profile-trigger-touch-target`, isolated worktree,
  component and Playwright tests before CSS, expected `48 x 42px` red evidence,
  machine-readable inventory and target-iPhone WebKit regression barriers.
  TASK-111 consumes the focused contract only after TASK-110 merges. Project
  code was not changed.

# 2026-08-16 17:43

## Moved to implementation
- /backlog/implementation/TASK-109-settings-scope-touch-order.md

## Created implementation plans
- /backlog/implementation-plans/TASK-109-settings-scope-touch-order.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, `Safe for Codex: yes`,
  frontend-only TASK-109. UX/UI handoffs selected one non-wrapping catalog
  toolbar in order branch scope → refresh → primary create, with local
  `44 x 44px` touch targets, branch-load recovery and unchanged backend
  branch/payload/permission semantics. The plan uses dedicated branch
  `fix/TASK-109-settings-scope-touch-order`, an isolated worktree,
  component/Playwright tests before production code, full touch inventory and
  target-iPhone WebKit regression barriers. Project code was not changed.

# 2026-08-16 19:01

## Completed implementation
- /backlog/done/TASK-116-client-profile-context-navigation.md

## Completed implementation plan
- /backlog/done/TASK-116-client-profile-context-navigation.plan.md

## Summary
- completed: 1
- implementation commit: `afc7f5c`
- integrated into local `main`: fast-forward at `bae4d08`
- validation: frontend lint, production build, 446 unit tests, 65 affected
  Chromium Playwright tests and 34 target-iPhone WebKit tests passed
- data/runtime: no backend/API/database changes, no migration required, no
  Docker Compose task stack created
- residual device evidence: physical Safari/iOS device checks were not
  performed; target-iPhone WebKit portrait and compact-landscape profiles
  passed

# 2026-08-16 20:24

## Moved to implementation
- /backlog/implementation/TASK-113-schedule-group-type-organization.md

## Created implementation plans
- /backlog/implementation-plans/TASK-113-schedule-group-type-organization.plan.md

## Skipped tasks
- none

## Summary
- moved: 1
- skipped: 0
- plans created: 1
- note: user explicitly selected medium-risk, `Safe for Codex: yes`,
  frontend-only TASK-113. The plan adds a payload-scoped single-select group
  type filter without backend/API changes, preserves time-first ordering and
  passive visible-result legend semantics, and uses branch
  `feature/TASK-113-schedule-group-type-organization` plus an isolated
  worktree. Unit and component integration tests, wide/mobile Playwright red
  scenarios, refresh/state preservation, touch/overflow checks and
  target-iPhone WebKit barriers are required before production code. Execution
  is gated on TASK-106 and TASK-112 being merged into current `origin/main`;
  their unmerged branches must not be copied. Project code was not changed.

# 2026-08-16 21:25

## Completed implementation
- /backlog/done/TASK-110-mobile-profile-trigger-touch-target.md

## Completed implementation plan
- /backlog/done/TASK-110-mobile-profile-trigger-touch-target.plan.md

## Summary
- completed: 1
- implementation commit: `449ee76`
- integrated into local `main`: fast-forward at `449ee76`
- test-first evidence: profile trigger measured `48 x 42.375px` before the CSS fix on seven coarse-pointer viewports and both target-iPhone WebKit projects
- validation: frontend lint, production build, 449 unit tests, 12 Chromium touch-inventory tests and 36 target-iPhone WebKit tests passed on integrated `main`
- data/runtime: no backend/API/database changes, no migration required, no Docker Compose task stack created
- residual device evidence: physical Safari/iOS Simulator, dynamic chrome, actual safe area/home indicator and physical-device touch checks were not performed

# 2026-08-19 22:50

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-115-membership-target-and-overlap-model.plan.md

## Skipped tasks
- TASK-115-membership-target-and-overlap-model.md — not moved: source task
  remains in `/backlog/risky`, is high risk and `Safe for Codex: no`; a
  detailed test-first full-stack plan was created for explicit human review
  before active execution in branch
  `feature/TASK-115-membership-target-and-overlap-model`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: the plan replaces singular current-membership assumptions with a
  target-aware collection, specifies group/coverage/overlap/attendance/report
  contracts, deterministic legacy transition, reviewed mobile-first forms and
  five independent regression barriers. Execution remains blocked on explicit
  decisions for SingleVisit restore after a later sale, attendance enforcement,
  cross-branch target scope, transfer API boundary and historical financial
  attribution. Project code was not changed.

# 2026-08-19 22:47

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-103-attendance-navigation-model.plan.md

## Skipped tasks
- /backlog/risky/TASK-103-attendance-navigation-model.md — карточка не
  перемещена: medium-risk backend session/access-scope и frontend
  route/recovery contract требуют отдельного human-reviewed execution; risky
  planning policy разрешает создать подробный план, сохранив status `risky`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: user explicitly selected TASK-103 for planning only. UX/UI handoffs
  fixed the four-role session matrix, standalone `/attendance`, management-only
  Home, mandatory primary mobile placement, named main/hidden h1 semantics and
  client-return/recovery behavior. The plan uses branch
  `feature/TASK-103-attendance-navigation-model`, an isolated worktree, unit,
  backend integration and Playwright tests before production code, coordinated
  backend/frontend rollout and automated target-device regression barriers.
  Project code was not changed.

# 2026-08-19 23:09

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-105-trainer-access-registry-contract.plan.md

## Skipped tasks
- /backlog/risky/TASK-105-trainer-access-registry-contract.md — карточка не
  перемещена: high-risk protected trainer-management route/API contract имеет
  `Safe for Codex: no`; подробный test-first plan создан для explicit human
  review перед атомарным исполнением в branch
  `feature/TASK-105-trainer-access-registry-contract`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan keeps `/coaches` as the only backend/frontend trainer route,
  preserves backend-owned access and `allowedActions`, specifies local
  exception filters, a single editable row target, workflow focus/state
  recovery, coordinated release/rollback and five automated regression
  barriers. Unit, backend integration, component/App integration and
  Playwright tests must be written and observed red before production code.
  Project code was not changed.

# 2026-08-20 00:42

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-119-full-lesson-calendar.plan.md

## Skipped tasks
- /backlog/risky/TASK-119-full-lesson-calendar.md — карточка не перемещена:
  high-risk umbrella меняет schedule domain, occurrence identity, attendance,
  migration, audit, permissions, web и bot; подробный test-first plan создан,
  но active execution требует review и отдельных child tasks/branches.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: UX/UI handoff закрепил day-first mobile calendar, visible row-level
  `Посещаемость`, preview/confirm warnings, occurrence-aware attendance route и
  target-device acceptance. План декомпозирует execution на шесть
  последовательно интегрируемых slices: calendar core, mutations/lifecycle,
  attendance migration, web, bot и release regression. Каждый slice требует
  отдельную branch/worktree, unit и integration tests до production code,
  expected-red evidence и automated regression barrier. TASK-119 остаётся в
  `/backlog/risky`; project code не изменялся.

# 2026-08-21 12:59

## Moved to implementation
- none

## Created implementation plans
- /backlog/implementation-plans/TASK-115-membership-target-and-overlap-model.plan.md

## Skipped tasks
- /backlog/risky/TASK-115-membership-target-and-overlap-model.md — карточка не
  перемещена: high-risk membership/attendance/persistence/finance contract
  имеет `Safe for Codex: no`. Superseded one-group plan полностью заменён
  detailed test-first multi-group plan для mandatory human review перед active
  execution в branch
  `feature/TASK-115-membership-target-and-overlap-model`.

## Summary
- moved: 0
- skipped: 1
- plans created: 1
- note: plan фиксирует normalized ordered targets на technical versions,
  immutable sale/refund/attendance snapshots, set-intersection overlap и
  Professional global exclusion, one backend entitlement resolver, no-sale
  target transfer, archive guard, deterministic legacy transition, atomic
  refund/report semantics и synchronized backend/frontend/bot rollout. UX/UI
  handoff определяет mobile purchase/renew/correction/transfer, cards/history,
  recovery states и target-iPhone acceptance. Unit, raw API, PostgreSQL,
  frontend/Playwright и bot tests должны быть написаны и observed red до
  production code. Project code не изменялся.

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-122
- skipped: none
- plans: /backlog/implementation-plans/TASK-122-client-query-endpoints-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-123
- skipped: none
- plans: /backlog/implementation-plans/TASK-123-client-lifecycle-endpoints-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-124
- skipped: none
- plans: /backlog/implementation-plans/TASK-124-client-membership-http-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-125
- skipped: none
- plans: /backlog/implementation-plans/TASK-125-client-membership-service-decomposition.plan.md

# 2026-08-23 01:15
- moved: TASK-126
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-126-app-shell-routing-decomposition.plan.md

# 2026-08-23 01:15
- moved: TASK-127
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-127-client-management-core-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-128
- skipped: none
- plans: /backlog/implementation-plans/TASK-128-client-membership-ui-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-129
- skipped: none
- plans: /backlog/implementation-plans/TASK-129-group-management-decomposition.plan.md

# 2026-08-23 01:15
- moved: none
- planned_in_place: TASK-130
- skipped: none
- plans: /backlog/implementation-plans/TASK-130-bot-core-service-decomposition.plan.md

# 2026-08-24 — TASK-119 full lesson calendar
- implemented: TASK-119 on `feature/TASK-119-full-lesson-calendar`
- verified_candidate: `5a5cabe`
- backend: format and Release/WarnAsError build passed; full suite 512/512;
  PostgreSQL migration/concurrency/transition and token replay coverage passed;
  NuGet audit clean; EF model has no pending changes.
- frontend: lint, typecheck, raw-color, 568 unit tests and production build
  passed; affected Chromium passed; target-iPhone WebKit passed 66/66.
- bot: locked dependency sync, Ruff lint/format, mypy and 65/65 pytest passed;
  attendance client/flow uses exact occurrence identity without group/date
  roster or save fallback.
- runtime: clean isolated Compose stack built from source, applied migrations
  through `20260823173644_AddLessonOccurrenceTrainerSubstitutions`; all four
  services healthy. Transition run `c0d26679-8efa-4146-a740-28528c2d3b37`
  reported `ReadyForActivation`, unresolved `0`, and `canActivate: true`.
- status_audit: TASK-075, TASK-112, TASK-117 and TASK-118 closed as superseded
  by the implemented occurrence model; their task/plan artifacts moved to done.
- cleanup: task Compose containers/network/disposable volumes removed.
- residual_manual_evidence: physical iPhone/Safari chrome, real safe area and
  software keyboard not executed; WebKit device profiles and compact landscape
  automated coverage passed.

# 2026-08-24 09:44 — TASK-113 superseded completion

- completed: TASK-113 by superseding TASK-119 implementation `5a5cabe` on integrated baseline `2adfc72`.
- task: `/backlog/done/TASK-113-schedule-group-type-organization.md`.
- completed historical plan: `/backlog/done/TASK-113-schedule-group-type-organization.plan.md`; it was not executed independently because TASK-119 replaced its frontend-local weekly-template boundary with the approved URL/API-backed occurrence calendar.
- follow-up: `/backlog/tasks-ready/TASK-131-schedule-group-type-filter-regression.md` owns the missing direct backend/frontend/Playwright regression barrier without reopening TASK-113.
- validation: backlog status/path/reference/duplicate audit only; project code and runtime were unchanged, so suites were not rerun.

# 2026-08-24 14:25
- moved: TASK-133
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-133-schedule-task-first-cards.plan.md

# 2026-08-28 — TASK-134 requirements workflow
- moved: TASK-134 from direct accepted request
- planned_in_place: none — scope accepted directly by user
- requirements: none — process-only, no product behavior change
- branch: feature/TASK-134-requirements-workflow
- validation: requirements registry/task/plan validator, diff gate, negative
  missing-metadata test, three skill quick validations, YAML parse, diff check
- integrated: local main fast-forward at candidate `bbc0507`; closure recorded
  after integration and TASK-134 moved to `backlog/done`

# 2026-08-29 — TASK-133 task-first schedule cards

- completed: TASK-133 on `feature/TASK-133-schedule-task-first-cards`.
- verified_candidate: `3150c2a038bd09e702784a1d0104e2d6dd0b2381`.
- frontend: requirements registry, clean dependency install, high-severity audit,
  lint, typecheck, raw-color scan, 580/580 unit tests and production build passed.
- browser: affected Chromium `group-schedule` passed 16/16; target-iPhone
  WebKit passed 66/66; dense baseline and viewport/compact-height traces were
  compared with the approved v2 task-first references.
- integrated: local `main` fast-forwarded to candidate `3150c2a` before closure.
- requirement: REQ-GRP-007 implementation set to `реализовано` after evidence
  became reachable from local `main`.
- residual_manual_evidence: physical iPhone/Safari chrome, real safe area,
  software keyboard and one-handed reach were not executed; target-device
  WebKit profiles and compact landscape automation passed.

# 2026-08-29 17:21
- moved: TASK-142, TASK-143, TASK-144, TASK-145, TASK-146, TASK-147, TASK-149, TASK-151, TASK-152, TASK-153
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-142-theme-contrast-matrix.plan.md, /backlog/implementation-plans/TASK-143-semantic-functional-tones.plan.md, /backlog/implementation-plans/TASK-144-reduced-motion-contract.plan.md, /backlog/implementation-plans/TASK-145-design-foundation-scales.plan.md, /backlog/implementation-plans/TASK-146-typography-scale.plan.md, /backlog/implementation-plans/TASK-147-theme-profile-schema.plan.md, /backlog/implementation-plans/TASK-149-mantine-component-recipes.plan.md, /backlog/implementation-plans/TASK-151-complete-shared-component-contracts.plan.md, /backlog/implementation-plans/TASK-152-design-system-catalog.plan.md, /backlog/implementation-plans/TASK-153-visual-regression-gate.plan.md

# 2026-08-29 — TASK-142…153 design-system batch

- completed_in_dependency_order: parallel TASK-142/TASK-143/TASK-144/TASK-145;
  then TASK-147, TASK-149 and TASK-146; then TASK-151; TASK-152 shell was
  prepared early and completed after its component dependencies; TASK-153 was
  integrated last after the reference UI stabilized.
- candidates: TASK-142 `5a25ca5`, TASK-143 `532ca88`, TASK-144 `6f64b7b`,
  TASK-145 `4174a23`, TASK-146 `0f98df7`, TASK-147 `8a1a179`, TASK-149
  `6383798`, TASK-151 `0714447`, TASK-152 `c261e5d`, TASK-153 `53c195b`.
- frontend: lint, typecheck, raw-color scan, production build/exclusion and
  634 unit tests passed on the integrated implementation tree; focused
  contrast, schema, recipes, typography, reduced-motion, catalog and shared
  component suites passed.
- browser: affected Chromium, target-iPhone WebKit and the deterministic
  six-case catalog visual matrix passed. The visual matrix ran clean twice;
  a controlled 1px-to-3px border mutation produced a reviewable 33,945-pixel
  diff and returned green after revert.
- harness: TASK-153 task-aware verification passed on exact candidate
  `53c195b`, including requirements validation, 63 harness tests, dependency
  audit, frontend gates, production exclusion and visual baselines.
- scope_note: TASK-151 extracted only contracts supported by repeated real
  consumers: pagination, avatar, loading and notification behavior; an
  unproven FieldFeedback abstraction was intentionally not introduced.
- residual_manual_evidence: no physical iPhone/Safari chrome, real safe area
  or software keyboard run; automated target-iPhone WebKit and compact/zoom
  coverage passed. The broad historical responsive-main-screens suite still
  contains unrelated manifest/mock mismatches, while all TASK-146-targeted
  responsive and zoom scenarios passed.
- integrated: all ten candidates are reachable from local `main`; task cards,
  plans and task-specific verification contracts moved to `backlog/done`.
# 2026-08-29 21:32
- moved: TASK-131
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-131-schedule-group-type-filter-regression.plan.md

# 2026-08-30 00:30
- moved: TASK-157, TASK-158, TASK-159, TASK-160, TASK-161, TASK-162, TASK-163, TASK-164
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-157-schedule-mobile-density.plan.md, /backlog/implementation-plans/TASK-158-mobile-typography.plan.md, /backlog/implementation-plans/TASK-159-spacing-scale-breakpoints.plan.md, /backlog/implementation-plans/TASK-160-list-row-surfaces.plan.md, /backlog/implementation-plans/TASK-161-mobile-control-recipes.plan.md, /backlog/implementation-plans/TASK-162-forms-sticky-cta.plan.md, /backlog/implementation-plans/TASK-163-attention-density.plan.md, /backlog/implementation-plans/TASK-164-groups-vertical-budget.plan.md

# 2026-08-30 18:50
- moved: none
- planned_in_place: TASK-155, TASK-165
- skipped: none
- plans: /backlog/implementation-plans/TASK-155-runtime-customer-branding.plan.md, /backlog/implementation-plans/TASK-165-user-facing-text-resources.plan.md

# 2026-08-30 18:51
- moved: none
- planned_in_place: TASK-166
- skipped: none
- plans: /backlog/implementation-plans/TASK-166-case-insensitive-login.plan.md

# 2026-09-05 — TASK-165 user-facing text resources

- completed: TASK-165 on `refactor/TASK-165-user-facing-text-resources`.
- inventory: accepted baseline 2,762 entries / 3,161 occurrences / 191
  duplicate groups; final 2,809 entries / 3,235 occurrences with zero
  Cyrillic and zero non-Cyrillic resource candidates outside resources.
- implementation: typed frontend feature resources, producing-assembly backend
  `.resx` helpers and bot presentation modules; protocol values, telemetry,
  fixtures, dynamic domain data and persisted history remain classified
  outside the resource boundary.
- enforcement: TypeScript, Roslyn and Python AST guards with exact empty
  allowlists are wired into the canonical frontend/backend/bot matrices.
- validation: full `verify_change.py --base origin/main --task-id TASK-165`
  matrix passed, including requirements, harness, backend, frontend, bot and
  Compose configuration checks.

# 2026-10-08 10:13
- moved: none — в implementation не переводилась
- planned_in_place: TASK-186 — planning-only; после review перенесена из risky в needs-clarification
- skipped: none
- plans: /backlog/implementation-plans/TASK-186-audit-access-head-coach-super-admin.plan.md
- review: /backlog/logs/TASK-186-security-review-2026-10-08.md
- blocker: требуется ответ владельца о timing отзыва доступа в бездействующей вкладке; роли и сохранение истории уже приняты
- scope: только planning artifacts и исправление requirement backlinks; project code, task branch/worktree и runtime не менялись
- validation: `python3 scripts/harness/verify_change.py --base origin/main` — PASS, 4 knowledge checks; repository-wide draft validation не является executable preflight. Проверки приложений не запускались.

# 2026-10-08 10:48
- moved: TASK-186 — needs-clarification → tasks-ready → implementation после закрытия вопроса и readiness preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-186-audit-access-head-coach-super-admin.plan.md
- decision: пользователь явно выбрал обнаружение отзыва открытой вкладкой при следующем запросе; отдельная фоновая проверка не требуется
- readiness: yes; evidence решения записано в source task и REQ-AUD-001, security review дополнен закрытием вопроса
- scope: завершено планирование; код, ветка, worktree и runtime не изменялись

## 2026-10-08 — TASK-186 завершена и интегрирована

- Локальный main: `0a9a8c38d82d382df10f7a26ae09bba8cf153d1f`; полный task harness на `35bba1bcb29ce91a0bb873796a061aee61643fd4` и knowledge harness интеграции passed.
- Карточка и plan перенесены из implementation / implementation-plans в
  [done/2026-10-08](../done/2026-10-08/TASK-186-audit-access-head-coach-super-admin.md);
  verification contract, manual evidence и rendered captures архивированы рядом.
- Исторические ссылки выше отражают расположение на момент записи.

# 2026-10-08 13:30
- moved: none — в implementation не переводилась
- planned_in_place: TASK-187 — planning-only; после review перенесена из risky в needs-clarification
- skipped: none
- plans: /backlog/implementation-plans/TASK-187-administrator-coach-creation-scope.plan.md
- review: /backlog/logs/TASK-187-security-review-2026-10-08.md
- blocker: административный reset отсутствует в коде; процедура временного доступа, API/auth/audit и UI-контракт не согласованы, обнаружено пересечение с TASK-173
- scope: task/plan/review/log и исправление requirement backlinks; принятые права не пересогласовывались, project code и runtime не менялись
- historical_links: прежние записи triage-log ссылаются на расположение TASK-187 на дату записи; текущая карточка — /backlog/needs-clarification/TASK-187-administrator-coach-creation-scope.md
- validation: `verify_change.py --base HEAD --report .artifacts/verification/TASK-187-plan.json` — PASS, 4 knowledge checks; ссылки новых task/plan/review и уникальность артефактов проверены отдельно
- validation_base: dry-run относительно origin/main включил уже интегрированную TASK-186; HEAD выбран для проверки только текущего planning diff. Backend/frontend TASK-186 повторно не проверялись в рамках TASK-187
- executable_preflight: ожидаемый отказ `plan is not executable`; readiness: no сохранён, repository-wide draft validation не выдаётся за разрешение реализации

# 2026-10-08 13:46
- moved: TASK-187 — needs-clarification → tasks-ready → implementation после снятия блокера и readiness preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-187-administrator-coach-creation-scope.plan.md
- decision: пользователь прямо исключил сброс пароля Администратором из требований; REQ-USR-002, scope и acceptance TASK-187 обновлены, зависимость от TASK-173 снята
- review: /backlog/logs/TASK-187-security-review-2026-10-08.md дополнен итоговым заключением для CRUD scope; новый auth/API/UI контракт не нужен
- readiness: yes; прежние записи о reset blocker — история, актуальная карточка находится в /backlog/implementation/TASK-187-administrator-coach-creation-scope.md
- scope: завершено планирование; в TASK-173 синхронизировано ограничение роли Administrator, остальные вопросы оставлены открытыми; код, ветки, worktree и runtime не изменялись

## 2026-10-09 — TASK-187 завершена

Локальный fast-forward main на `3074f71a9d8c4d487dd56c5573ed4ed9f90207f2`; tree совпал с green candidate. Полный harness: 24 passed; runtime и manual evidence сохранены.

Перенос завершённых артефактов (исторические ссылки в прежних logs не переписывались):

- `backlog/implementation/TASK-187-administrator-coach-creation-scope.md` → `backlog/done/2026-10-09/TASK-187-administrator-coach-creation-scope.md`.
- `backlog/implementation-plans/TASK-187-administrator-coach-creation-scope.plan.md` → `backlog/done/2026-10-09/TASK-187-administrator-coach-creation-scope.plan.md`.
- `backlog/implementation/TASK-187-administrator-coach-creation-scope.verification-contract.json` → `backlog/done/2026-10-09/TASK-187-administrator-coach-creation-scope.verification-contract.json`.
- `backlog/implementation/TASK-187-manual-evidence.json` → `backlog/done/2026-10-09/TASK-187-manual-evidence.json`.
- `backlog/implementation/TASK-187-evidence` → `backlog/done/2026-10-09/TASK-187-evidence`.

REQ-USR-001/004 реализованы; REQ-USR-002 остаётся частично. Closure меняет только knowledge artifacts.

# 2026-10-23 17:11
- moved: none — в implementation не переводились
- planned_in_place: TASK-188, TASK-189 — drafts; source tasks перенесены tasks-ready → needs-clarification до rendered UX selection
- skipped: none
- plans: /backlog/implementation-plans/TASK-188-group-create-weekday-start-times.plan.md; /backlog/implementation-plans/TASK-189-group-edit-schedule-entry.plan.md
- design: /backlog/mockups/TASK-188-189-group-schedule/brief.md
- blocker: владелец ещё не выбрал композицию A/B/C; принятые per-day times и переход в существующий редактор не пересогласовываются
- evidence: текущие API принимают per-slot times и lookup серии по groupId; existing dirty guard и backend scope позволяют сохранить контракты
- historical_links: прежние triage-log записи сохраняют пути на дату triage; текущие TASK-188/189 — в needs-clarification
- scope: planning artifacts и requirement backlinks; application code, ветки и worktrees не менялись
- validation: `verify_change.py --base origin/main` — PASS, 4 knowledge checks; scoped file links и уникальность task/plan проверены отдельно
- executable_preflight: оба явных `--plan` корректно отклонены как non-executable; repository-wide draft validation не является approval на исполнение
- visual_evidence: осмотр текущих форм на изолированных fixtures и 24 rendered concept states (390×844/1440×1200); backend data и основной stack не изменялись
- review: независимое чтение планов обнаружило и устранило неточный source-lesson fallback, имя backend helper и риск shared create-validation в identity edit

# 2026-10-23 17:26
- moved: TASK-188, TASK-189 — needs-clarification → tasks-ready → implementation после выбора A/A и успешного readiness preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-188-group-create-weekday-start-times.plan.md; /backlog/implementation-plans/TASK-189-group-edit-schedule-entry.plan.md
- decision: прямой ответ владельца продукта «выбираю вариант А А»; TASK-188 — выбор дней и постоянно видимые времена; TASK-189 — сводка расписания и кнопка перед identity-полями
- design: /backlog/mockups/TASK-188-189-group-schedule/brief.md — approval provenance и единый implementation contract; B/C сохранены только как исторические rendered альтернативы
- readiness: yes у обоих планов; open_questions: none; preflight до переноса PASS
- lifecycle: source_task и requirement backlinks обновлены на /backlog/implementation; исторические строки журналов не переписаны
- cleanup: временный HTML прототип и comparison page удалены после выбора; PNG evidence сохранены
- scope: завершено планирование; production code, task branches/worktrees и основной stack не изменялись, исполнение не начиналось
- validation: readiness preflight обоих планов повторно PASS после переноса; `verify_change.py --base origin/main` — PASS, 4 knowledge checks; ссылки, уникальность TASK IDs и status/directory проверены
- evidence: `.artifacts/verification/TASK-188-189-ready.json`; временный preview server остановлен, выбранные рендеры доступны из согласованного brief


## 2026-10-23 — TASK-188 / TASK-189 локальная интеграция

- implemented: TASK-188 → TASK-189; локальная main `6aeefcb`, проверенное дерево совпадает с candidate.
- done: карточки, планы, contracts и evidence перенесены совместно в `/backlog/done/2026-10-23/`.
- historical_paths: прежние ссылки `/backlog/implementation/TASK-188*`, `/backlog/implementation/TASK-189*` и планы из `/backlog/implementation-plans/` теперь соответствуют одноимённым файлам указанного архива; предыдущие записи сохранены.
- requirements: REQ-GRP-003/001 — реализовано; REQ-NFR-001 — частично, ограничения физического iPhone явно записаны.
- evidence: [журнал реализации и проверок](2026-10-23-TASK-188-189-implementation.md).

# 2026-10-23 18:54
- moved: none — в implementation не переводилась
- planned_in_place: TASK-190 — draft; после security review перенесена risky → needs-clarification
- skipped: none
- plans: /backlog/implementation-plans/TASK-190-super-admin-branch-hall-creation.plan.md
- review: /backlog/logs/TASK-190-security-review-2026-10-23.md
- architecture: /docs/architecture/adr/0002-branch-settings-action-contract.md — Proposed; выбор UI surface actions против общей HTTP policy требует owner decision
- blocker: фактический Administrator HTTP доступ глобальный и расходится с REQ-USR-001; создание SuperAdministrator уже принято и повторно не согласовывается
- visual_evidence: /backlog/mockups/TASK-190-existing-settings — текущий frontend с изолированными API fixtures на 390×844; подтверждены скрытая SA вкладка и ошибка вне hall dialog, данные CRM не менялись
- scope: task/plan/review/log, ADR/index и requirement backlinks; application code, branches/worktrees и основной runtime не менялись
- historical_links: прежние triage-log записи сохраняют путь risky на дату triage; текущая карточка — /backlog/needs-clarification/TASK-190-super-admin-branch-hall-creation.md

# 2026-10-23 19:18
- moved: none
- planned_in_place: TASK-190 — scope расширен прямым ответом владельца
- skipped: none
- plans: /backlog/implementation-plans/TASK-190-super-admin-branch-hall-creation.plan.md
- decision: «Включить исправление API-доступа в TASK-190 и расширить план»; первоначальный UI-only вариант отвергнут, Administrator mutation guards включены
- review: follow-up выявил зависимость ClientDetailScreen transfer от общего справочника; предложено сохранить GET и ограничить mutations
- blocker: ожидается решение по shared reads; техническая matrix предложена в ADR-0002, implementation не начинается
- validation: промежуточный draft прошёл 4 knowledge checks; финальный revised scope проверяется повторно после закрытия решения
- final_review: уточнены approval provenance и приоритет actor/lookup/target guards; foreign 403 отделён от missing by-ID 404
- validation: revised plan/ADR/task прошли 4 knowledge checks; scoped links, status/directory, TASK/plan uniqueness и diff whitespace проверены
- executable_preflight: ожидаемый отказ `plan is not executable`; readiness: no сохранён до решения по shared reads и acceptance ADR
- runtime: временный Vite preview остановлен; backend/БД и application tests в planning не запускались

## 2026-10-23 — TASK-190: начало реализации

- owner_decision: принят вариант B ADR-0002 с сохранением общего чтения; точный ответ записан в карточке и ADR.
- moved: /backlog/needs-clarification/TASK-190-super-admin-branch-hall-creation.md -> /backlog/implementation/TASK-190-super-admin-branch-hall-creation.md
- branch: codex/TASK-190-super-admin-branch-hall-creation
- plan: /backlog/implementation-plans/TASK-190-super-admin-branch-hall-creation.plan.md

## 2026-10-23 — TASK-190: завершение и архив

- main fast-forward: `6b5e39c8bb7fd0e739418d650dc6335a6cf1f2d5`; полный harness passed.
- [Актуальная карточка](/backlog/done/2026-10-23/TASK-190-super-admin-branch-hall-creation.md), [verification](/backlog/done/2026-10-23/TASK-190-evidence/verification.md).
- Завершённые card/plan/contract/manual evidence/baseline перемещены вместе. Исторические ссылки выше сохраняют путь на дату записи; актуальное соответствие:
  - `/backlog/implementation/TASK-190-super-admin-branch-hall-creation.md` → `/backlog/done/2026-10-23/TASK-190-super-admin-branch-hall-creation.md`
  - `/backlog/implementation-plans/TASK-190-super-admin-branch-hall-creation.plan.md` → `/backlog/done/2026-10-23/TASK-190-super-admin-branch-hall-creation.plan.md`
  - `/backlog/implementation/TASK-190-super-admin-branch-hall-creation.verification-contract.json` → `/backlog/done/2026-10-23/TASK-190-super-admin-branch-hall-creation.verification-contract.json`
  - `/backlog/implementation/TASK-190-manual-evidence.json` → `/backlog/done/2026-10-23/TASK-190-manual-evidence.json`
  - `/backlog/implementation/TASK-190-evidence` → `/backlog/done/2026-10-23/TASK-190-evidence`
  - `/backlog/mockups/TASK-190-existing-settings` → `/backlog/done/2026-10-23/TASK-190-existing-settings`

# 2026-10-24 11:50
- moved: none — в implementation не переводилась
- planned_in_place: TASK-191 — draft; после authorization review risky → needs-clarification
- skipped: none
- plans: /backlog/implementation-plans/TASK-191-administrator-client-branch-access.plan.md
- review: /backlog/logs/TASK-191-authorization-review-2026-10-24.md — primary/secondary reads, writes, error payloads, transfer, replay и consumers
- architecture: /docs/architecture/adr/0003-administrator-client-branch-scope.md — Proposed; вариант B с client-scope 404, безопасным transfer 204/replay
- decision: пользователь подтвердил «Скрывать чужие клиентские счётчики; общий справочник сохранить (рекомендуется)»; REQ-USR-001 и CHANGELOG обновлены
- blockers: расхождение REQ-CLI-007 с no-sale transfer TASK-115; acceptance HTTP/replay contract; rendered подтверждение restricted/transfer consumer states
- historical_paths: /backlog/risky/TASK-191-administrator-client-branch-access.md теперь соответствует /backlog/needs-clarification/TASK-191-administrator-client-branch-access.md; предыдущие triage logs сохранены
- scope: planning/review/ADR/requirements artifacts; application code, runtime, task branches и worktrees не менялись
- validation: knowledge harness — PASS (4 checks); executable preflight ожидаемо отклоняет readiness: no, что не является провалом проверки draft
- final_review: дополнительный backend review подтвердил messenger replay и необходимость согласовать file/send-versus-transfer ordering до readiness; включены в T1 и regression specification
- validation: финальные artifact links/unique task-plan/status-directory и git diff --check — PASS; application/runtime проверки не запускались для planning-only изменений

# 2026-10-24 12:16
- moved: TASK-191 — needs-clarification → tasks-ready → implementation после закрытия решений и PASS readiness preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-191-administrator-client-branch-access.plan.md
- decision: пользователь «1. сохранить текущую модель; 2. согласно рекомендации; 3. согласно рекомендации» — no-sale transfer, 404/204/safe replay и existing restricted/success/back UX приняты
- requirements: REQ-CLI-007 актуализирована (changes, частично до scope/response implementation); REQ-USR-001 сохраняет скрытие чужих counts; CHANGELOG и backlinks обновлены
- architecture: ADR-0003 Accepted; ADR-0002 Superseded by ADR-0003 с сохранением прежнего branch/hall контракта кроме client counts
- technical_review: завершены lock ordering, photo snapshot/upload cleanup, messenger read lease с durable Sending; новые permissions/schema/runtime config не вводятся
- design: /backlog/mockups/TASK-191-client-scope/README.md — rendered current components на 390/420/440/1440, WebKit mobile для целевых iPhone; production 204 transition ещё не реализован
- readiness: yes; open_questions: none; explicit preflight до переноса PASS
- historical_paths: прежние risky/needs-clarification/tasks-ready TASK-191 paths теперь соответствуют /backlog/implementation/TASK-191-administrator-client-branch-access.md; предыдущие log entries сохранены
- scope: только planning/REQ/ADR/evidence; implementation code не начинался, task branch/worktree не создавались
- validation: explicit readiness preflight после переноса PASS; knowledge harness PASS (4 checks), scoped links/unique task-plan/status-directory и git diff --check PASS
- evidence: .artifacts/verification/TASK-191-plan-ready.json; основной application/runtime regression suite не запускался для planning-only изменений
- cleanup: отдельный Vite preview 43191 остановлен; основной stack 3000/8080 и его данные не менялись

# 2026-10-24 — TASK-194 backend maintenance
- source: прямой запрос пользователя после maintenance-аудита.
- moved: TASK-194 (direct-user-request).
- plans: /backlog/implementation-plans/TASK-194-backend-maintenance.plan.md
- branch: codex/TASK-194-backend-maintenance; dependency base: 59765b7.
- readiness: preflight passed; только существующие контракты и локальные обратимые решения.
- initial evidence: 8/8 audit rollback regressions red before fix, 8/8 green after fix; 5/5 startup characterization tests green before refactor.

# 2026-10-24 — TASK-194 local verification completed
- scope: 11 unreachable private methods and an unused internal DTO removed; typed persistence startup; atomic mutation/audit in 10 settings/password/Telegram operations.
- additional evidence: password and Telegram failure regressions red before fix; all 10 rollback cases and successful retries green on PostgreSQL.
- validation: backend 708/708, frontend 750/750; builds, format, guards, lint/typecheck, dependency audits and knowledge checks passed.
- canonical evidence: task worktree `.artifacts/verification/TASK-194-full-baseline.json` and `.artifacts/verification/TASK-194-final-backend.json`.
- base drift: main/origin/main advanced from 59765b7 to addc759 through TASK-193 harness/docs changes; no production code overlap, task base preserved.
- lifecycle: locally ready in codex/TASK-194-backend-maintenance; task/plan remain implementation pending integration; no persistent runtime stack.

# 2026-11-15 22:40 MSK
- moved: none
- planned_in_place: TASK-196
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- review: /backlog/logs/TASK-196-technical-review-2026-11-15.md — read-only review прав, аудита, transaction и recovery завершён; принятие владельцем ADR-0004 ещё требуется
- source_evidence: /backlog/logs/TASK-196-source-review-2026-11-15.md — все 114 строк проверены; 6 отсутствующих телефонов и 4 неоднозначных ФИО, включая дополнительно A6/A46 второго файла; исходники не изменены
- architecture: /docs/architecture/adr/0004-atomic-xlsx-client-import.md — Proposed, рекомендованы authenticated backend batch + CLI и одна транзакция файла
- readiness: no — задача остаётся risky до решения владельца по ADR-0004; product approval не запрашивается заново
- validation: knowledge harness PASS, 4 checks; explicit executable preflight ожидаемо отклоняет draft; links, duplicate check и git diff --check PASS
- evidence: .artifacts/verification/TASK-196-planning.json
- scope: planning/review/ADR artifacts; project code, БД и реальные импорты не выполнялись; task branch/worktree не создавались

# 2026-11-15 22:47 MSK
- moved: TASK-196 — risky → tasks-ready → implementation после закрытия решений и PASS readiness preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- technical_decision: пользователь «Принять техническое решение ADR-0004»; ADR-0004 Accepted, required review закрыт
- product_decision: пользователь «V Д - не удаляй», затем «Оставлять в ФИО как в исходном файле»; V/Д/(Д) сохраняются в ФИО на исходных местах, не в заметке
- requirements: REQ-CLI-010 и CHANGELOG синхронизированы; прежнее удаление этих пометок заменено, остальные правила сохранены; реализация не начата
- source_evidence: повторно проверены 114 ФИО, сохранённые маркеры укладываются в лимиты; в source review добавлено уточнение без переписывания прежних результатов
- readiness: yes; open_questions: none; preflight до переноса PASS
- historical_paths: /backlog/risky/TASK-196-xlsx-client-import.md теперь соответствует /backlog/implementation/TASK-196-xlsx-client-import.md; старые triage/planning logs сохранены
- scope: planning/REQ/ADR/evidence; application code, исходные XLSX, БД и стенд не менялись, task branch/worktree не создавались
- validation: explicit readiness preflight после переноса PASS; knowledge harness 4/4 PASS, current artifact links/unique task-plan/status-directory и git diff --check PASS
- evidence: .artifacts/verification/TASK-196-plan-ready.json; приложение не запускалось для изменений документации

# 2026-11-15 — TASK-196: импорт через настройки и уточнение ролей
- moved: TASK-196 — implementation → needs-clarification после изменения точки входа, контракта группы и прав импорта
- planned_in_place: TASK-196
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- product_decision: Settings → Import, XLSX и явное название существующей группы вместо CLI/имени файла; только SuperAdministrator с предварительным выбором филиала и Administrator своего филиала, HeadCoach/Coach запрещены
- requirements: REQ-CLI-010 (не начато), REQ-BRN-002/REQ-USR-001 (частично), CHANGELOG; mapping/atomicity/audit сохранены
- architecture: ADR-0004 Superseded by ADR-0005; ADR-0005 Proposed, отдельный ImportClients capability и backend session scope, обязательный branchId, browser recovery без retry
- review: /backlog/logs/TASK-196-technical-review-2026-11-15.md — read-only backend/frontend delta review завершён; runtime/tests приложения не выполнялись
- readiness: no — требуются принятие ADR-0005 и выбранный rendered UI/interaction contract; это planning blockers, не implementation slices
- historical_paths: /backlog/implementation/TASK-196-xlsx-client-import.md теперь соответствует /backlog/needs-clarification/TASK-196-xlsx-client-import.md; прежние logs и решения сохранены как история
- scope: только task/plan/requirements/ADR/evidence; project code, исходные XLSX, БД/стенд, task branch/worktree не менялись
- validation: будет добавлена после выполнения knowledge harness и проверки ссылок
- validation_result: knowledge harness 4/4 PASS; current artifact links, unique task/plan и status-directory PASS; git diff --check PASS
- executable_preflight: ожидаемо отклоняет readiness: no; новый draft не является разрешением на implementation
- evidence: .artifacts/verification/TASK-196-settings-plan.json; app/runtime tests не запускались для planning-only изменений
- final_review: независимая сверка обновлённых task/plan/REQ/ADR завершена; устранены двусмысленность groupName, дублирующий session boolean и неверное отношение REQ-USR-001

# 2026-11-15 — TASK-196: новый веб-план и визуальные варианты
- moved: none
- planned_in_place: TASK-196 — единственный plan переписан под актуальный scope
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- design: /backlog/mockups/TASK-196-settings-import/README.md — UX/brief, три направления A/B/C, ready/unknown на 390/1440 и текущий SettingsScreen; рекомендован A, выбор владельца ожидается
- review: /backlog/logs/TASK-196-technical-review-2026-11-15.md — повторный producer/consumer review, общий writer без commit, проверка group identity, точная ручная сверка аудита
- architecture: ADR-0005 остаётся Proposed; уточнения review записаны, approval не выдуман
- readiness: no — принятие ADR-0005 и выбор визуального/interaction контракта; существующие продуктовые решения не переспрашиваются
- scope: plan/task/ADR/review/design evidence; production code, реальные XLSX/БД и runtime stack не менялись, branch/worktree не создавались
- validation: knowledge harness 4/4 PASS; ссылки, уникальность task/plan, status-directory и git diff --check PASS; explicit executable preflight ожидаемо отклоняет readiness: no
- design_validation: 14 Chromium renders (current/ready/unknown на 390/1440), 0 page errors/overflow; production API/PG, Safari/device acceptance не выполнялись
- evidence: .artifacts/verification/TASK-196-new-web-plan.json; runtime prototype изолирован, production routes/компоненты не менялись
- final_review: SPA guard ограничен управляемыми section/password/logout; browser Back/Forward без нового history blocker; forced access redirect не блокируется, локальный ID может быть потерян с recovery через actor/time/action

# 2026-11-15 — TASK-196: выбран вариант A
- moved: none
- planned_in_place: TASK-196
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- decision: пользователь «выбираю вариант А»; выбраны единая форма и представленный UI-контракт, B/C сохранены как история сравнения
- design: /backlog/mockups/TASK-196-settings-import/README.md — approval provenance и implementation contract A актуализированы
- readiness: no — остался только ADR-0005; выбор интерфейса не трактуется как принятие отдельного технического решения
- scope: task/plan/UI/ADR status notes; production code и реальные данные не менялись
- validation: knowledge harness 4/4 PASS; ссылки и git diff --check PASS; evidence .artifacts/verification/TASK-196-design-a-selected.json
- cleanup: временный prototype удалён после выбора; rendered screenshots и отчёт геометрии сохранены, production runtime не менялся

# 2026-11-15 23:44 MSK — TASK-196: принят технический контракт веб-импорта
- moved: TASK-196 — needs-clarification → tasks-ready → implementation после закрытия последнего решения и PASS explicit preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-196-xlsx-client-import.plan.md
- decision: пользователь «принимаю предложенное техническое решение»; ADR-0005 Accepted, UI-вариант A принят ранее
- readiness: yes; open_questions: none; technical/product evidence записаны раздельно; explicit preflight до и после переноса PASS
- task: /backlog/implementation/TASK-196-xlsx-client-import.md; branch codex/TASK-196-xlsx-client-import только объявлена
- historical_paths: прежний /backlog/needs-clarification/TASK-196-xlsx-client-import.md соответствует текущему /backlog/implementation/TASK-196-xlsx-client-import.md; прежние logs не переписывались
- scope: planning/ADR/status/link updates; требования продукта и статусы реализации REQ не изменены; production code, исходные XLSX, БД и стенды не менялись, task branch/worktree не создавались, execution_started: no
- validation: explicit executable preflight до/после переноса PASS; knowledge harness 4/4 PASS; ссылки, уникальность task/plan, status-directory и git diff --check PASS
- evidence: .artifacts/verification/TASK-196-web-plan-ready.json; application/runtime проверки не запускались для изменений документов

# 2026-11-18 21:04 MSK — TASK-202: план пустого телефона при импорте
- moved: TASK-202 — tasks-ready → implementation после успешного explicit preflight
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-202-import-empty-phone-default.plan.md
- identity: прежняя TASK-201 импорта перенумерована в TASK-202 по прямому решению пользователя; другая TASK-201-api-response-boundaries не менялась
- task: /backlog/implementation/TASK-202-import-empty-phone-default.md
- branch: codex/TASK-202-import-empty-phone-default только объявлена; creation/execution не начаты
- decisions: принятое REQ-CLI-010 и существующий ADR-0005 достаточны; новые material technical/UX решения не требуются
- regression: обнаружено, что synthetic 48/false становится успешным, 66/false сохраняет 4 ошибки ФИО вместо 9 ошибочных строк; plan включает обновление PostgreSQL и browser ожиданий без потери отрицательных проверок
- readiness: yes; preflight до переноса PASS; после переноса повторяется
- scope: plan/task/source metadata/текущие requirement links и append-only logs; code/tests/runtime не менялись, deployment не выполнялся
- validation: результат проверки финальных документов будет добавлен после выполнения
- validation_result: explicit preflight до/после переноса PASS; `verify_change.py --base HEAD --report .artifacts/verification/TASK-202-plan.json` — все четыре knowledge checks PASS (59 requirements, 40 active tasks, 2 active plans)
- scope_base: HEAD отделяет текущие Markdown-изменения от ранее интегрированных задач сверх origin/main; application/runtime проверки для подготовки плана не требовались и не запускались
- artifact_validation: 35 локальных ссылок, единственность TASK-202/plan, status-directory, lifecycle, свободная объявленная branch и дословный source PASS; `git diff --check` PASS
- review: план 179 строк; decisions не отложены в execution, test-first red указан, contract добавляет только backend/frontend и существующий import browser suite; новым механизмам и manual approval gates оснований нет
- execution_started: no; готовность плана не является выполнением или авторизацией deployment

# 2026-11-18 — TASK-202 implementation
- authorization: пользователь «реализуй план task-202»; локальная реализация и интеграция, без deployment
- workspace: /Users/muradchaniev/Documents/work/crm-worktrees/TASK-202-import-empty-phone-default
- branch/base: codex/TASK-202-import-empty-phone-default from origin/main e654e25; coordination plan c65d70f included before edits
- preflight: PASS before edits; requirements accepted; existing ADR-0005 preserved
- regression: backend red 19 failed / 63 passed, then green 82/82; Chromium red confirmed obsolete errors for blank rows
- implementation: one original-cell blank branch in ClientImportMapping; shared validation, DTO, writer and reader unchanged
- fixture_isolation: two XLSX scenarios per browser project use separate synthetic surnames to isolate parallel browser assertions
- evidence: /backlog/implementation/TASK-202-evidence/verification.md
- final_validation: pending canonical clean-candidate run

# 2026-11-18 21:39 MSK — TASK-202 локальная интеграция
- delivered: `02aafc0d34c363a3c5d35766cf256b954f395ae1`; merged fast-forward into main; candidate/main tree `7c6bcebf9dfed4c79606721fdaea545e6b62809e` identical
- final_validation: all 15 canonical/task checks PASS; backend 818/818 (0 skipped), frontend 770/770, browser 27/27
- audit: NuGet clean; existing npm high-threshold audit passed with 7 moderate minimatch/typescript-eslint findings, dependency files and threshold unchanged
- status: TASK-202 done; REQ-CLI-010 реализовано; code behavior matches accepted plan
- archived: task, plan, contract, verification.md and raw report colocated under /backlog/done/2026-11-18/
- historical_paths: former /backlog/implementation/TASK-202-import-empty-phone-default.md and /backlog/implementation-plans/TASK-202-import-empty-phone-default.plan.md now resolve to same filenames under /backlog/done/2026-11-18/; earlier logs preserved
- evidence: /backlog/done/2026-11-18/TASK-202-evidence/verification.md
- limits: no physical iPhone/Simulator, real Safari chrome/keyboard or deployment; existing WebKit projects verified
- closure_validation: pending knowledge checks and archive links; application tree unchanged
- closure_validation_result: knowledge 4/4 PASS; 45 local links, done colocation, archived contract digest and unchanged application tree PASS; git diff --check PASS
- runtime_cleanup: task-local browser port released; disposable import host finished; no Compose stack was created

# 2026-11-19 — TASK-203: план создания группы одним действием
- moved: none
- planned_in_place: TASK-203
- skipped: none — scope только текущего запроса создания групп
- plans: /backlog/implementation-plans/TASK-203-group-create-single-action.plan.md
- source_task: /backlog/needs-clarification/TASK-203-group-create-single-action.md
- branch: codex/TASK-203-group-create-single-action только объявлена
- decision: один submit принят по текущему диалогу; REQ-GRP-008 принято, реализация не начата
- proposal: server-owned create-options, точная validation, внутренний preview→create, recovery и ограниченный navigation guard; общий lookup и транзакция сохраняются
- readiness: no — проверенный прототип/его выбор и граница browser Back/Forward ещё не закрыты; не отложены в implementation slices
- evidence: /backlog/processed/2026-11-19-group-creation-request.md; текущие public contracts, tests и исходники прочитаны; новый runtime-аудит не выполнялся
- scope: task/plan/source/REQ/CHANGELOG/logs; код, ветки/worktree, реальные данные и runtime не менялись
- execution_started: no
- validation: результат knowledge checks будет добавлен после проверки финальных документов
- validation_result: knowledge harness 4/4 PASS; 60 requirements, 40 active tasks, 2 active plans; 22 локальные ссылки и полные ссылки на файлы PASS; unique task/plan и git diff --check PASS.
- evidence_report: .artifacts/verification/TASK-203-planning.json
- executable_preflight: ожидаемо отклоняет readiness: no; статус черновика не заменён на готовый ради прохождения проверки.
- verification_limits: application/runtime suites не запускались для Markdown-only planning; сценарии исполнения перечислены в плане.

# 2026-11-19 — TASK-203: уточнение решений владельца
- moved: none
- planned_in_place: TASK-203
- skipped: none — обновление только согласованного плана и связанных требований
- plans: /backlog/implementation-plans/TASK-203-group-create-single-action.plan.md
- source_task: /backlog/needs-clarification/TASK-203-group-create-single-action.md
- decision: предупреждать при уходе, включая browser Back/Forward; разрешать подтверждённый уход во время создания с потерей ввода и возможным завершением операции; неизвестный результат проверять через список; неблокирующие warnings игнорировать без показа и подтверждения
- evidence: /backlog/processed/2026-11-19-group-creation-request.md — добавлены дословные ответы и контекст четырёх решений
- requirements: REQ-GRP-008 — changes; уточнённая редакция принята, реализация не начата; CHANGELOG обновлён
- readiness: no — осталось проверить и выбрать прототип, завершить технический контракт защиты browser Back/Forward и оценку необходимости ADR
- execution_started: no
- validation: результат knowledge checks будет добавлен после проверки финальных документов
- validation_result: knowledge harness 4/4 PASS; 149 локальных Markdown-ссылок существуют; TASK-203 имеет одну карточку и один план; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-clarification.json
- verification_limits: изменены только документы; application/runtime проверки не требуются и не запускались

# 2026-11-19 — TASK-203: исключена защита кнопок браузера
- moved: none
- planned_in_place: TASK-203
- plans: /backlog/implementation-plans/TASK-203-group-create-single-action.plan.md
- source_task: /backlog/needs-clarification/TASK-203-group-create-single-action.md
- decision: кнопки браузера, включая Back/Forward, не предупреждают и не блокируют уход; ввод теряется без сохранения и восстановления; защита через действия приложения сохраняется
- evidence: /backlog/processed/2026-11-19-group-creation-request.md — добавлено дословное уточнение владельца, заменяющее прежнюю границу защиты
- requirements: REQ-GRP-008 — changes; решение принято, реализация не начата; CHANGELOG обновлён
- plan_changes: исключены history guard, beforeunload формы создания и связанный вопрос ADR; скорректированы критерии приёмки, UX-состояния и регрессионные сценарии
- readiness: no — остаются проверенный прототип, выбор владельца и итоговое согласование предложенного контракта
- execution_started: no
- verification_limits: изменены только документы; код и runtime не менялись
- validation_result: knowledge harness 4/4 PASS; 155 локальных Markdown-ссылок существуют; одна карточка и один план TASK-203, статус и каталог согласованы; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-browser-navigation.json

# 2026-11-19 — TASK-203: прототип варианта A для согласования
- moved: none
- planned_in_place: TASK-203
- prototype: /backlog/mockups/TASK-203-group-create-single-action/README.md
- workspace: /Users/muradchaniev/Documents/work/crm-worktrees/TASK-203-group-create-single-action; codex/TASK-203-group-create-single-action; origin/main 53a410b, актуальные документы из main 25951b2
- scope: временный изолированный прототип на Mantine/Onest и общих компонентах CRM; вымышленные данные; рабочие исходники и API не изменялись
- evidence: desktop/mobile screenshots, viewport-checks.json; основная операция, ошибки, уход, неизвестный результат, ограничения доступа и загрузка проверены в браузере
- validation: typecheck и отдельная сборка прототипа PASS; knowledge-проверки записываются после финальных документов
- readiness: no — вариант A ожидает выбора владельца; итоговое согласование технического контракта ещё не получено
- execution_started: no
- limits: нет проверки backend, реального импорта, Safari/iPhone, клавиатуры устройства и экранного диктора; исходники прототипа сохранены в локальном frontend/.artifacts/task-203-prototype
- validation_result: knowledge harness 4/4 PASS; 31 локальных ссылок task/plan/prototype существуют; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-prototype.json

# 2026-11-19 — TASK-203: удалена сводка по обратной связи владельца
- moved: none
- planned_in_place: TASK-203
- decision: убрать нижнюю сводку, повторяющую выбор в форме создания; источник — /backlog/processed/2026-11-19-group-creation-request.md
- prototype: /backlog/mockups/TASK-203-group-create-single-action/README.md — редакция A.2, снимки до/после сохранены
- scope: временный прототип, task/plan/REQ/CHANGELOG; рабочие исходники приложения не изменены
- readiness: no — удаление сводки принято, весь прототип и технический контракт ещё ожидают согласования
- execution_started: no
- validation_result: prototype typecheck/build PASS; визуальная проверка восьми размеров PASS; knowledge harness 4/4 PASS; 37 локальных ссылок существуют; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-prototype-no-summary.json

# 2026-11-19 — TASK-203: владелец согласовал прототип A.2
- moved: none
- planned_in_place: TASK-203
- decision: пользователь, владелец проекта, подтвердил «прототип согласован»; выбран вариант A.2 без нижней сводки
- evidence: /backlog/processed/2026-11-19-group-creation-request.md; /backlog/mockups/TASK-203-group-create-single-action/README.md
- product_decisions: accepted
- technical_decisions: proposed — отдельное согласование технического контракта не получено
- readiness: no — дизайнерский блокер снят, осталось согласование предложенного технического контракта
- execution_started: no
- scope: документы согласования, task/plan/REQ/CHANGELOG; рабочие исходники и прототип не менялись
- validation_result: knowledge harness 4/4 PASS; 38 локальных ссылок существуют; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-prototype-approved.json

# 2026-11-19 — TASK-203: технический контракт согласован, план готов
- moved: /backlog/needs-clarification/TASK-203-group-create-single-action.md -> /backlog/tasks-ready/TASK-203-group-create-single-action.md
- planned_in_place: TASK-203
- plans: /backlog/implementation-plans/TASK-203-group-create-single-action.plan.md
- decision: пользователь, владелец проекта, согласовал предложенный технический контракт после пояснения пяти пунктов
- evidence: /backlog/processed/2026-11-19-group-creation-request.md
- product_decisions: accepted
- technical_decisions: accepted
- readiness: yes
- open_questions: none
- execution_started: no — согласование плана, без начала рабочих изменений или развёртывания
- historical_paths: прежние записи журналов с /backlog/needs-clarification/TASK-203-group-create-single-action.md относятся к карточке, теперь находящейся в /backlog/tasks-ready/TASK-203-group-create-single-action.md; история сохранена
- validation_result: executable plan preflight PASS; knowledge harness 4/4 PASS; 193 локальных ссылок существуют; одна карточка tasks-ready и один ready plan; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-203-ready.json


## 2026-11-19 — TASK-203: implementation started
- branch: codex/TASK-203-group-create-single-action
- base: origin/main b779fcca442b496fb94198ca4101dc9fd9044b21
- workspace: ../crm-worktrees/TASK-203-group-create-single-action
- preflight: validate_plan_readiness.py passed; accepted requirements and A.2 prototype reused.
- existing planning snapshot matched origin/main tree exactly; preserved in 6498659 and merged with origin/main.
- moved: backlog/tasks-ready/TASK-203-group-create-single-action.md → backlog/implementation/TASK-203-group-create-single-action.md.
- dependency review: TASK-201 has only its own clarification card changed; no producer/consumer code ownership collision.
- initial regression: 5 frontend checks and 6 backend cases failed on the old implementation (missing one-action behavior/guard/options and false slot errors); corrected the API test path to the unprefixed test-host route before green verification.
- planning prototype source preserved locally in .artifacts/task-203-planning-prototype, outside the frontend linter; independent task dependencies installed.


## 2026-11-19 — TASK-203: local integration and closure
- verified_candidate: 97a70ce8ff321265d1278e5e3cd504b57f808c30
- integration: fast-forward main, identical tree 6c82b9467e14e543de8490041f99e8ee72e2531d.
- requirements: REQ-GRP-008 реализовано; решение принято, нормативный смысл сохранён.
- archived: card, plan, contract, manual provenance, prototype and verification evidence → backlog/done/2026-11-19/.
- previous_paths: backlog/implementation/TASK-203*, backlog/tasks-ready/TASK-203-group-create-single-action.md, backlog/implementation-plans/TASK-203-group-create-single-action.plan.md and backlog/mockups/TASK-203-group-create-single-action now resolve to that dated archive; historical logs retained.
- runtime: no shared deployment; ephemeral test runtimes owned and cleaned by the tests/harness.

# 2026-11-20 20:18 — TASK-204: план реализации подготовлен
- moved: TASK-204
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-204-client-full-name-search.plan.md
- task: /backlog/implementation/TASK-204-client-full-name-search.md
- readiness: yes — принятые REQ-CLI-008/REQ-USR-001; локальное восстановление поиска без нового UX/API/схемы
- execution_started: no — только планирование; runtime и тесты приложения не запускались
- evidence: CLI-01 и текущий код; причина остаётся предметом воспроизведения, новый поисковый механизм не утверждается
- historical_paths: /backlog/tasks-ready/TASK-204-client-full-name-search.md в прежнем triage-log и TRIAGE-knowledge-checks.json — адрес карточки на момент разбора; актуальный адрес указан выше, историческое evidence сохранено
- validation_result: explicit plan preflight PASS before/after move; knowledge harness 4/4 PASS; 9 task/plan links valid; one matching task/plan pair; git diff --check PASS
- evidence_report: .artifacts/verification/TASK-204-planning.json

# 2026-11-20 — планы по запросу владельца
- moved: TASK-176, TASK-181, TASK-182, TASK-184
- planned_in_place: none — черновики TASK-018, TASK-021, TASK-205, TASK-207, TASK-208 перенесены в needs-clarification
- skipped: TASK-019 — владелец отложил отдельный разбор; TASK-174 — нет актуального замера контраста; TASK-177 — текущий CSS уже задаёт 44×44 и расширенный label, нужен runtime замер; TASK-178 — session/title lifecycle уже учитывает logout, дефект не воспроизведён; TASK-206 — расхождение API/маппинга для одной учётной записи не подтверждено
- plans: /backlog/implementation-plans/TASK-018-client-detail-visual-noise.plan.md, /backlog/implementation-plans/TASK-021-client-detail-responsive-regression.plan.md, /backlog/implementation-plans/TASK-176-russian-accessibility-and-validation-focus.plan.md, /backlog/implementation-plans/TASK-181-native-navigation-links.plan.md, /backlog/implementation-plans/TASK-182-schedule-weekday-calendar-date.plan.md, /backlog/implementation-plans/TASK-184-finance-duplicate-warning-once.plan.md, /backlog/implementation-plans/TASK-205-attendance-lesson-context.plan.md, /backlog/implementation-plans/TASK-207-attention-mobile-client-identity.plan.md, /backlog/implementation-plans/TASK-208-audit-list-technical-metadata.plan.md
- Решение владельца в текущем чате: прототипов нет; TASK-019 пропустить и разбирать отдельно.

## 2026-11-21 — локальная интеграция

- [TASK-176](../../backlog/done/2026-11-21/TASK-176-russian-accessibility-and-validation-focus.md) — `3c98df6`, [приёмка](../../backlog/done/2026-11-21/TASK-176-evidence/acceptance.md).
- [TASK-181](../../backlog/done/2026-11-21/TASK-181-native-navigation-links.md) — `7945a10`, [приёмка](../../backlog/done/2026-11-21/TASK-181-evidence/acceptance.md).
- [TASK-182](../../backlog/done/2026-11-21/TASK-182-schedule-weekday-calendar-date.md) — `053c5a8`, [приёмка](../../backlog/done/2026-11-21/TASK-182-evidence/acceptance.md).
- [TASK-184](../../backlog/done/2026-11-21/TASK-184-finance-duplicate-warning-once.md) — `8121918`, [приёмка](../../backlog/done/2026-11-21/TASK-184-evidence/acceptance.md).

# 2026-11-21 15:57 — TASK-206, подготовка плана
- moved: TASK-206 → /backlog/implementation/TASK-206-administrator-branch-display-consistency.md
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-206-administrator-branch-display-consistency.plan.md
- Обновление к записи от 20.11: проверка на bf14d61 подтвердила расхождение трёх ответов API одной учётной записи. План прошёл preflight до переноса. Выполнено только планирование.

# 2026-11-21 16:05 — TASK-205: принят прототип и подготовлен план
- moved: TASK-205 → /backlog/implementation/TASK-205-attendance-lesson-context.md
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-205-attendance-lesson-context.plan.md
- Основание: решение владельца «прототип принимаю» и проверка существующих Staff API расписания и состава. Подготовлен план и контракт проверок. Рабочая реализация предстоит.

# 2026-11-21 — завершение TASK-206

- [TASK-206](../done/2026-11-21/TASK-206-administrator-branch-display-consistency.md) интегрирована в локальную main. Проверены HTTP-контракты чтения и сохранения, состояния списка и диалога в Chromium и двух профилях iPhone WebKit. [Доказательства](../done/2026-11-21/TASK-206-evidence/acceptance.md).

## 21.11.2026 — завершение TASK-207

Мобильный вариант А интегрирован в локальную main на `9f51ff8`. Карточка из `tasks-ready` через `implementation`, план из `implementation-plans`, макеты и доказательства перенесены в [архив TASK-207](../done/2026-11-21/TASK-207-attention-mobile-client-identity.md). Полный контракт проверил Chromium, оба профиля iPhone WebKit и frontend.

# 2026-11-21 — завершена TASK-205

Контекст занятия и возврат к исходному списку интегрированы в локальную main коммитом `c2d0175`. Карточка и план закрыты. [Приёмка и проверки](../done/2026-11-21/TASK-205-evidence/acceptance.md).

# 2026-11-21 19:05 — планы исправления контраста и выбора дней недели

- moved: TASK-174, TASK-177 из `backlog/tasks-ready` в `backlog/implementation` вместе с исходными снимками TASK-174.
- planned_in_place: none
- skipped: none
- plans: [TASK-174](../implementation-plans/TASK-174-secondary-text-contrast-regression.plan.md), [TASK-177](../implementation-plans/TASK-177-group-weekday-touch-targets.plan.md).
- Браузерная проверка подтвердила оба дефекта, ожидавших воспроизведения по записи от 20.11. На обеих темах временный стиль дал 4,530:1 и 4,730:1. В проверке дней недели все семь флажков проходят проверку области 44×44, в том числе в Chromium с сенсорным вводом. Для проверки использовались временные стили в браузере.
- Оба плана независимы, рабочая реализация предстоит.
- Проверки планирования прошли: индивидуальный preflight до и после переноса, четыре проверки harness относительно локальной HEAD, проверка ссылок и совпадения веток в карточках и планах.

# 2026-11-21 — завершены TASK-174 и TASK-177

- TASK-174 — `6db97d0a`, ветка `fix/TASK-174-secondary-text-contrast`. Обе темы, две подписи и повторное использование EmptyState в «Посещениях». [Приёмка](../done/2026-11-21/TASK-174-evidence/acceptance.md).
- TASK-177 — `ace8c018`, ветка `fix/TASK-177-group-weekday-hit-area`. Мышь, сенсорный Chromium и два целевых профиля WebKit. [Приёмка](../done/2026-11-21/TASK-177-evidence/acceptance.md).
- Локальная main приняла обе задачи в указанном порядке. Коммит `db3f22e6`, дерево `73ab57fb694b90e1c4fd6baa7c7517b525c467ad` совпадает с проверенным кандидатом. Общая проверка прошла 820 модульных и 73 браузерных теста. В WebKit два пропуска специфичного для Chromium теста. Карточки, планы, контракты и доказательства перенесены из implementation и implementation-plans в done/2026-11-21.

## 21.11.2026 — согласование TASK-208

Владелец утвердил текущий прототип строки журнала и окна «Детали» для телефона и компьютера. [Карточка](../tasks-ready/TASK-208-audit-list-technical-metadata.md) переведена в `tasks-ready`, [план](../implementation-plans/TASK-208-audit-list-technical-metadata.plan.md) готов к исполнению.

## 21.11.2026 — завершена TASK-208

Коммит `13b5d59` интегрирован в локальную main. Обновлены строки журнала, детали и подписи сотрудников при выборе фильтра. [Закрытая задача](../done/2026-11-21/TASK-208-audit-list-technical-metadata.md) · [Протокол приёмки](../done/2026-11-21/TASK-208-evidence/acceptance.md).

## 21.11.2026 — план TASK-019

[План](../implementation-plans/TASK-019-client-card-tabs.plan.md) подготовлен. Владелец подтвердил сохранение минимум одной группы при изменении назначений и независимую запись профиля клиента без групп. По просьбе владельца [карточка](../tasks-ready/TASK-019-client-card-tabs.md) остаётся в tasks-ready до начала реализации.

# 2026-11-21 22:56
- moved: TASK-021
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-021-client-detail-responsive-regression.plan.md
- [Карточка TASK-021](../implementation/TASK-021-client-detail-responsive-regression.md) подготовлена к исполнению. План переиспользует поиск и возврат из TASK-019/204 и уточняет браузерные проверки действий и перекрытий.

## 21.11.2026 — завершение TASK-021

Коммит `d9e5868f` прошёл полный контракт и интегрирован в локальную main. Исправлены подписи действий изменённого профиля. [Задача](../done/2026-11-21/TASK-021-client-detail-responsive-regression.md) · [Приёмка](../done/2026-11-21/TASK-021-evidence/acceptance.md).

# 2026-11-21 23:53
- moved: TASK-219, TASK-221
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-219-lesson-mixed-roster.plan.md, /backlog/implementation-plans/TASK-221-attention-one-row-per-client.plan.md

## 2026-11-22 — завершение TASK-219 и TASK-221

Обе задачи интегрированы в локальную main. Карточки, планы, контракты, сравнительные макеты и доказательства перенесены из рабочих каталогов в [архив 2026-11-22](../done/2026-11-22/).

# 2026-11-22 01:14
- moved: TASK-225
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-225-renewal-selected-membership-end.plan.md

# 2026-11-22 11:38
- moved: TASK-223
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-223-hall-schedule-archive-guard.plan.md

# 2026-11-22 11:39
- moved: TASK-220
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-220-attendance-historical-time.plan.md

## 2026-11-22 — завершение TASK-225

Коммит `3ffc0bf6` интегрирован в локальную main. Карточка и план перенесены из рабочих каталогов в [архив задачи](../done/2026-11-22/TASK-225-renewal-selected-membership-end.md).

# 2026-11-22 11:47
- moved: none
- planned_in_place: TASK-217
- skipped: none
- plans: /backlog/implementation-plans/TASK-217-substitute-group-period-access.plan.md

## 2026-11-22 — завершение TASK-223

Защита используемого зала интегрирована в локальную main. Проверены архивация, удаление, ожидание конкурентной записи расписания на PostgreSQL и показ причины отказа сотруднику. [Карточка и результаты проверок](../done/2026-11-22/TASK-223-hall-schedule-archive-guard.md).

# 2026-11-22 11:57
- moved: TASK-217
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-217-substitute-group-period-access.plan.md

## 2026-11-22 — завершение TASK-220

Версия `a765d392` прошла контракт TASK-220 и интегрирована в локальную main. Карточка, план и контракт перенесены из рабочих каталогов в [архив задачи](../done/2026-11-22/TASK-220-attendance-historical-time.md).

## 2026-11-22 — завершение TASK-217

Коммит `b1cd7950` прошёл полный контракт и интегрирован в локальную main. Карточка, план, контракт и отчёты перенесены в [архив задачи](../done/2026-11-22/TASK-217-substitute-group-period-access.md).

# 2026-11-22 17:27
- moved: none
- planned_in_place: TASK-173
- skipped: none
- plans: /backlog/implementation-plans/TASK-173-administrator-password-reset.plan.md

# 2026-11-22 17:29
- moved: TASK-173
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-173-administrator-password-reset.plan.md
- После согласования владельцем ADR-0011 и прототипа карточка перенесена из needs-clarification через tasks-ready в [implementation](../implementation/TASK-173-administrator-password-reset.md).

# 2026-11-22 17:50
- moved: TASK-172
- planned_in_place: none
- skipped: none
- plans: /backlog/implementation-plans/TASK-172-password-policy.plan.md
- Уточнён алфавит личного пароля. После проверки исключений при входе, создании и сбросе и сравнения обоих режимов формы карточка прошла из risky через tasks-ready в [implementation](../implementation/TASK-172-password-policy.md).

## 2026-11-22 — завершение TASK-173

Коммит `5e09f061` прошёл полный контракт и интегрирован в локальную main. [Карточка и результаты проверки](../done/2026-11-22/TASK-173-administrator-password-reset.md).

## 2026-11-22 — завершена TASK-172

Коммит `4af049f4` интегрирован в локальную main. [Карточка](../done/2026-11-22/TASK-172-password-policy.md) · [Приёмка и отчёт harness](../done/2026-11-22/TASK-172-evidence/acceptance.md).

# 2026-11-29 15:23
- moved: TASK-234
- planned_in_place: TASK-228, TASK-229, TASK-232, TASK-235, TASK-236 — черновики, карточки перенесены в needs-clarification для выбора владельца.
- skipped: none
- plans: [228](../implementation-plans/TASK-228-attention-open-specific-sale.plan.md), [229](../implementation-plans/TASK-229-membership-payment-summary.plan.md), [232](../implementation-plans/TASK-232-attendance-named-save-feedback.plan.md), [234](../implementation-plans/TASK-234-attendance-text-warning-contrast.plan.md), [235](../implementation-plans/TASK-235-attendance-roster-compact-marking.plan.md), [236](../implementation-plans/TASK-236-attendance-membership-warning-meaning.plan.md)
- Порядок тренерского сценария: TASK-234 → TASK-232 → TASK-236 → TASK-235. Административный сценарий может идти параллельно: TASK-229 → TASK-228. TASK-227 нужна только для ссылки из продления. [Проверенный прототип и сравнение контраста](../mockups/2026-11-29-sales-attendance/README.md).

# 2026-11-29 15:48
- moved: TASK-228, TASK-229, TASK-232, TASK-235, TASK-236
- planned_in_place: TASK-234 — готовый план уточняет повторный замер контраста на итоговой строке.
- skipped: none
- plans: [228](../implementation-plans/TASK-228-attention-open-specific-sale.plan.md), [229](../implementation-plans/TASK-229-membership-payment-summary.plan.md), [232](../implementation-plans/TASK-232-attendance-named-save-feedback.plan.md), [234](../implementation-plans/TASK-234-attendance-text-warning-contrast.plan.md), [235](../implementation-plans/TASK-235-attendance-roster-compact-marking.plan.md), [236](../implementation-plans/TASK-236-attendance-membership-warning-meaning.plan.md).
- Приняты сценарии продаж и посещений, обновлены четыре требования. Переход из существующей абонементной причины принимается в TASK-228. Ссылка «Продлено» проверяется в TASK-227 после решения о покрытии. [Решение владельца](../mockups/2026-11-29-sales-attendance/README.md#решение-владельца).

## 2026-11-29 — локальная интеграция продаж и посещений

- [TASK-228](../done/2026-11-29/TASK-228-attention-open-specific-sale.md), проверенный кандидат `786b322f`. Карточка, план и контракт перенесены в `done/2026-11-29`.
- [TASK-229](../done/2026-11-29/TASK-229-membership-payment-summary.md), проверенный кандидат `c00702c5`. Карточка, план и контракт перенесены в `done/2026-11-29`.
- [TASK-232](../done/2026-11-29/TASK-232-attendance-named-save-feedback.md), проверенный кандидат `3a37d421`. Карточка, план и контракт перенесены в `done/2026-11-29`.
- [TASK-234](../done/2026-11-29/TASK-234-attendance-text-warning-contrast.md), проверенный кандидат `4d1ffed4`. Карточка, план и контракт перенесены в `done/2026-11-29`.
- [TASK-235](../done/2026-11-29/TASK-235-attendance-roster-compact-marking.md), проверенный кандидат `969fedcd`. Карточка, план и контракт перенесены в `done/2026-11-29`.
- [TASK-236](../done/2026-11-29/TASK-236-attendance-membership-warning-meaning.md), проверенный кандидат `34348f43`. Карточка, план и контракт перенесены в `done/2026-11-29`.

На интегрированной версии прошли сборка, 866 модульных и 137 браузерных проверок. В Chromium и двух профилях iPhone/WebKit проверены продажи, возврат из профиля, контраст, состав и отметки. В Safari 26.4 на симуляторе iPhone 17 Pro Max тренерский сценарий выполнил одну запись и восстановил фокус после «Изменить». Очная проверка с тренером и речевой вывод VoiceOver остаются открытыми. npm audit сообщил о семи уязвимостях умеренного уровня. [Проверка посещений](../done/2026-11-29/TASK-235-evidence/README.md) · [Проверка продаж](../done/2026-11-29/TASK-228-evidence/README.md).

## 2026-12-27 — TASK-240

Владелец согласовал обновление зависимостей в рамках выпуска. Карточка TASK-240 из `backlog/tasks-ready/` и план из `backlog/implementation-plans/` после реализации перенесены в [архив за 27 декабря](../done/2026-12-27/TASK-240-frontend-dev-dependencies.md). Код интегрирован в локальную main коммитом `8a393447`. Повторный полный npm-аудит чистый.
