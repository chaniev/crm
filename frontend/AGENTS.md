# Frontend Agent Rules

## Scope

Applies to all tasks inside `frontend/` together with the root `AGENTS.md`.
Frontend owns UX and typed consumption of backend contracts.

For TypeScript and React implementation and review, follow `frontend/CODE_STYLE.md`.

---

## Main areas

- `src/features/` -> screens and feature-oriented workflow components
- `src/features/shared/` -> reusable CRM UX/UI patterns
- `src/lib/api/**` -> typed backend API client, DTO mirrors, and error mapping
- `src/lib/api.ts` -> public API-client facade exports
- `src/lib/appRoutes.ts` -> routing and access-aware navigation
- `src/theme/` and `src/theme.ts` -> Mantine/Onest theme contracts
- `e2e/` -> Playwright workflow regression tests

---

## UX priorities

Administrators and coaches can find the primary action, identify the affected
record, see the result and recover from errors without losing necessary context.
These checks apply on narrow screens as well as desktop.

---

## Процесс дизайна и реализации

Для нового экрана и существенных изменений действует `docs/DESIGN_PROCESS.md`.
До реализации есть бриф, проверенный прототип с состояниями и зафиксированный
выбор владельца. Существенный выбор сценария согласуется до прототипа.
Для однозначной локальной правки в принятых границах достаточно сравнения
отрисованного интерфейса до и после.

Реализация следует готовому плану с регрессионными тестами до изменения
поведения. Приёмка включает сравнение с прототипом и отдельную проверку
взаимодействия и доступности. Результаты обоих проходов нужны и при работе
одного исполнителя. Существенный конфликт возвращает план в подготовку
по `docs/HARNESS.md`.

При упрощении сравнение исходного и нового сценариев охватывает доступность
данных, идентификацию записи, возврат и восстановление. При выборе палитры неизменны
композиция, данные, смысл статусов и правила брендирования. Согласованное
изменение общей темы отражается в `frontend/DESIGN.md`.

## Выбор навыка по узкому запросу

- Сценарий и состав информации: `.agents/skills/crm-product-ux/SKILL.md`.
- Прототип, адаптивность, локальная визуальная правка или визуальная приёмка:
  `.agents/skills/crm-interface-design/SKILL.md`.
- Новый визуальный характер, палитра, концепции или запрос внешнему генератору:
  `.agents/skills/crm-visual-direction/SKILL.md`.
- React-код, состояние, эффекты, загрузка данных, композиция и производительность:
  `.agents/skills/crm-react-implementation/SKILL.md`.
- Самостоятельный аудит готового интерфейса или отдельный проход при приёмке:
  `.agents/skills/crm-interface-audit/SKILL.md`.

Применять только совместимые с React 19, TypeScript, Vite и Mantine рекомендации.
Сохранять API-клиент, маршруты, модель форм и тестовые подходы. Не добавлять
механизмы Next.js или параллельную дизайн-систему из внешних примеров.

---

## Contract rules

Frontend mirrors backend contracts without defining CRM semantics or inventing
permissions, validation, fields, states, or error meaning. Backend contract
changes update the affected `src/lib/api/**` module, public facade exports in
`src/lib/api.ts`, screens/components, and consumer tests.

---

## Structural rules

- A route component connects the feature view, state and data. CRM business
  decisions stay in the backend, including when routing through `src/App.tsx`.
- Components and hooks belong to their feature. Repeated interactions use
  existing shared CRM patterns and typed API boundaries.
- Shared state coordinates updates across multiple consumers. Global state
  requires a cross-feature need.
- Mantine and Onest are the project design system. A parallel system is out of scope.

---

## Required validation

Use the root verification harness. Its canonical frontend area must perform a
locked install, dependency audit, lint, type checking, raw color, spacing and
user-facing text checks, unit tests and production build. Commands are defined
in `scripts/harness/commands.py`.

If a flow or interface changed:

- run affected Playwright tests;
- include affected target-iPhone Playwright projects in the task verification contract;
- verify the primary task, one representative failure path, and one
  permission-restricted path;
- report Safari, browser-chrome, software-keyboard, safe-area, Simulator, and
  physical-device checks that remain unverified.

Follow the viewport and compact-height matrix from
`.agents/skills/crm-interface-design/references/mobile-acceptance.md` rather than maintaining a second
copy here.

---

## Code review rules

Flag:

- permissions, membership, attendance, or validation rules computed in frontend
- API types or error mapping that drift from backend responses
- new workflows missing loading, empty, error, disabled, restricted, or success states
- primary operations hidden in overflow or unreachable on the mobile baseline
- fixed/sticky controls that can collide with safe areas or keyboard-reduced viewports
- duplicated feature UI that should use an established shared pattern

Prefer behavior and accessibility findings over style preferences already
enforced by lint, raw-color checks, or the design system.

---

## Preferred capabilities

When available, prefer:

- react-specialist
- ui-designer
- ux-researcher
- refactoring-specialist
- test-automator

The required UX and implementation outcomes do not depend on a particular
agent topology.
