# Proff Paint

Сайт компании по покраске и огнезащите с галереей, прайсом и админ-панелью для медиа. Основной код находится в `src/`; админ-панель использует email-код для входа и S3 для загрузки изображений и видео.

## Требования

- Node.js 26 — версия, используемая в CI и на сервере.
- pnpm 12.6.0 — указан в `package.json`.

## Локальный запуск

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Открой `http://localhost:3000`. Публичные страницы запускаются без настроек production сервисов. Для админ-входа и медиа заполни локальный `.env.local` на основе `.env.example`.

## Команды

| Команда                  | Действие                   |
| ------------------------ | -------------------------- |
| `pnpm dev`               | Запустить dev server       |
| `pnpm lint`              | Запустить ESLint           |
| `pnpm exec next typegen` | Сгенерировать route types  |
| `pnpm exec tsc --noEmit` | Проверить TypeScript       |
| `pnpm build`             | Собрать production build   |
| `pnpm start`             | Запустить production build |
| `pnpm format:check`      | Проверить форматирование   |
| `pnpm format`            | Переформатировать файлы    |

Тестов и отдельного test script в проекте нет.

## Настройки окружения

Скопируй `.env.example` в `.env.local`. Для входа нужны `ADMIN_PASSWORD`, `ADMIN_EMAIL`, `ADMIN_SESSION_SECRET` и SMTP-переменные. Для медиа дополнительно нужны S3-переменные. Подробный перечень — в [docs/admin.md](docs/admin.md).

Не добавляй реальные секреты, адреса или значения production окружения в git.

## Где менять

- Страницы и layouts: `src/app/`.
- Секции и компоненты: `src/components/`.
- Тексты и статические наборы данных: `src/data/site.ts`, `src/config/site.ts`.
- Маршруты: `src/config/routes.ts`.
- Общие стили и токены: `src/styles/`.
- Авторизация и media services: `src/lib/`.

Дополнительные инструкции:

- [Структура проекта](docs/structure.md)
- [Разработка](docs/development.md)
- [Админ-панель](docs/admin.md)
- [Деплой](docs/deploy.md)
- [Документация для AI-агентов](docs/ai/architecture.md)
