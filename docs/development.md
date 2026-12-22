# Разработка

## Запуск и проверка

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Для проверки перед отправкой изменений выполни:

```bash
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm build
```

CI выполняет эти проверки на Pull Request и push в `main`. Тестового набора в проекте нет. `pnpm format:check` запускается локально; в CI он не указан.

## Где менять данные

Тексты, price rows, категории, partner logos и список работ находятся в `src/data/site.ts`. `src/config/site.ts` собирает значения, которые используют секции. Route constants находятся в `src/config/routes.ts`.

Цены в исходном массиве помечены комментарием как условные. Проверь их перед публикацией.

## Типовые изменения

- Новую страницу собирай из `sections`; начни с похожей страницы в `src/app/(site)/`.
- Новую секцию размещай в `src/components/sections/`; сложное интерактивное поведение оставь в `blocks/`.
- Новую общую кнопку, поле или текстовый примитив сначала сопоставь с `src/components/shared/`.
- Стиль компонента храни в соседнем `*.module.scss`. Общие Sass tokens добавляет `next.config.ts`.
- Добавляя клиентское поведение, помести `"use client"` только на компонент, которому нужны state/effects или browser APIs.
- Валидируй входные данные на границе формы/action через Valibot.

У некоторых компонентов расходятся import order, props declaration и способ объединения классов. Следуй ближайшему существующему примеру, не выравнивай проект попутно.

## Footer form

Форма в Footer валидирует поля и показывает статусы, но текущий `Footer` не передаёт `onSubmit`. Server action для заявки в репозитории отсутствует. Не считай успешный UI state фактической отправкой заявки.

## Стили

Основные tokens и mixins находятся в `src/styles/_variables.scss`, `_sizes.scss`, `_mixins.scss`. Детальные правила и примеры — в [docs/ai/styling.md](ai/styling.md).

## Продолжить

- [Структура проекта](structure.md)
- [Настройки админки](admin.md)
- [Деплой](deploy.md)
- [Архитектура для AI-агентов](ai/architecture.md)
