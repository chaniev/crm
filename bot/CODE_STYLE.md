# Кодстайл Python для Telegram-бота

## Форматирование и импорты

Ruff проверяет форматирование и сортировку импортов по
[`pyproject.toml`](pyproject.toml#L42). Целевая версия Python — 3.13.

## Имена и типы

- Модули, функции и переменные используют `snake_case`, классы — `PascalCase`.
  [Пример клиента CRM](src/gym_crm_bot/crm/client.py)
- У функций типизированы параметры и результат. Для пакета `src/gym_crm_bot`
  включён [строгий режим mypy](pyproject.toml#L55).

[Порядок автоматических проверок](../docs/HARNESS.md)
