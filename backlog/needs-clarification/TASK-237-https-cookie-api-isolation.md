# TASK-237: Защитить вход в CRM по HTTPS и изолировать внутренний API

## Status
needs-clarification

## Requirements
- REQ-NFR-003 — constrains
- REQ-USR-003 — constrains
- REQ-NFR-004 — changes
- REQ-BOT-001 — constrains

## Goal
Сотрудник входит и работает в CRM по HTTPS. Снаружи доступны интерфейс и необходимые ему операции Staff API. Внутренний API бота доступен только через служебную сеть с проверкой токена.

## Context
В REQ-NFR-003 и REQ-USR-003 уже требуется Secure в production. [Серверный Compose](../../deploy/docker-compose.server.yml) публикует порт backend и задаёт `SameAsRequest`, переопределяя [настройку API](../../backend/src/GymCrm.Api/Auth/AuthSessionDefaults.cs). [Nginx](../../frontend/nginx.conf) передаёт свою схему и проксирует весь префикс API. [Фильтр токена](../../backend/src/GymCrm.Api/Auth/BotInternalEndpoints.cs) действует и на внутренних маршрутах.

Локальная проверка 13.12.2026 на `39632fdc` показала, что при HTTP со стороны API обе cookie выдаются без Secure, а с `Always` выдача CSRF-токена завершается ошибкой. При HTTPS и `Always` обе получают Secure. Фактическая сеть рабочего сервера не проверена.

## Scope
- Согласовать границу TLS, доверенные прокси, публикацию портов и доступ к диагностике. Зафиксировать решение в ADR и требования к развёртыванию в REQ-NFR-004 с записью в журнале изменений.
- Согласовать [обработку запроса API](../../backend/src/GymCrm.Api/Program.cs), Nginx, оба варианта Compose, [пример настроек](../../deploy/.env.example) и [инструкцию установки](../../deploy/SERVER_INSTALL.md). Учесть [локальные проверки](../../scripts/harness/runtime_stack.py), которые выделяют порт backend.

## Acceptance criteria
- [ ] Через штатный HTTPS-вход работают получение CSRF-токена, вход, изменение данных и выход. Сессионная cookie имеет HttpOnly и Secure, cookie защиты от CSRF имеет Secure. Запрос без действительной CSRF-защиты отклоняется по действующему контракту.
- [ ] Снаружи нет прямого доступа к backend и маршрутам внутреннего API через публичный прокси. [Бот](../../bot/src/gym_crm_bot/crm/client.py) получает штатный ответ внутри сети с действительным токеном, без него получает отказ.
- [ ] Документированы локальный запуск, обновление, проверка доступности и безопасный откат.

## Test checklist
- [ ] Проверить обе конфигурации Compose, старт и остановку, недоступность backend и восстановление. Пройти вход через реальный HTTPS-прокси на изолированном стенде.
- [ ] Проверить внешнюю и внутреннюю доступность отдельно, включая обработку заголовков от недоверенного источника и сохранение локальных проверок.

## AI safety
- Safe for autonomous implementation: no
- Risk level: high
- Reason: Ошибка доверия к прокси оставит служебные маршруты доступными снаружи или сорвёт вход всех сотрудников. Нужны ревью безопасности и эксплуатации. Остановиться при неопределённой границе доверия, отказе CSRF или потере доступа бота.

## Clarification questions
- [ ] Где завершается TLS на целевой установке, кто обслуживает сертификаты и каким прокси доверяет API?
- [ ] Какие проверки и средства администрирования требуют прямого доступа к backend локально и на сервере? Из какой сети?

## Source notes
- Source file: [13.12.2026, строка 1](../processed/2026-12-13.md)
- Original note: «Настроить HTTPS, защищённые cookie и сетевую изоляцию API.»

## Processing notes
- Created at: 2026-12-13 22:24
- Created by skill: codex-backlog-skill
- Duplicate check: Проверены активные задачи, планы и архив. [TASK-013](../risky/TASK-013-bot-production-webhook.md) касается доставки обновлений Telegram. Для TASK-239 важна согласованная передача адреса клиента.
- Справка для планирования — [прокси в ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-10.0) и [публикация портов Docker](https://docs.docker.com/engine/network/port-publishing/).
