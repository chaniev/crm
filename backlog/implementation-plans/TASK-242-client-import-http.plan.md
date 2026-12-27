# TASK-242. Восстановить запуск импорта в браузере без randomUUID

## Metadata

- source_task: /backlog/implementation/TASK-242-client-import-http.md
- branch: fix/TASK-242-client-import-http
- readiness: yes
- requirements: REQ-CLI-010 (verifies), REQ-BRN-002 (constrains)
- product_decisions: none — сохраняются принятые форма, права, формат файла и результат операции.
- technical_decisions: none — локальная реализация существующего UUID без смены протокола и зависимостей.
- architecture_decisions: ADR-0005
- open_questions: none

## Decisions and contracts

При отсутствии randomUUID получить UUID v4 через getRandomValues.
Если номер не создан, показать ошибку до отправки, оставить поля и ручной повтор.
После отправки сохранить защиту от дублей и правила неподтверждённого результата.
Данные, схема и сервер не меняются. Для отката вернуть прежнюю сборку frontend.

## Decision evidence

- [Запрос владельца и границы исправления](/backlog/implementation/TASK-242-client-import-http.md)
- [Выбранный вариант A](/docs/requirements/01-клиенты/TASK-196/README.md)
- [Контракт операции](/docs/architecture/adr/0005-settings-xlsx-client-import.md)

## Выполнение

1. Сначала тестами воспроизвести отсутствие randomUUID и отказ генератора.
2. Исправить обработчик, проверить уникальность и формат номера, повтор и отсутствие автоповтора.
3. Запустить проверки frontend и сценарии импорта на компьютере и iPhone.
4. Обновить только локальный frontend и проверить его без записи клиентов.
