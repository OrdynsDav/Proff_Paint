# Рецепты изменений

## Добавить публичную страницу

1. Создай `src/app/(site)/<route>/page.tsx`. Сохрани Server Component, если странице не нужны браузерные hooks или обработчики.
2. Собери страницу из компонентов `src/components/sections/`. Ближайшие примеры — `src/app/(site)/gallery/page.tsx` и `src/app/(site)/price/page.tsx`.
3. Для metadata экспортируй `Metadata` из серверного page/layout по примеру `src/app/admin/login/page.tsx`.
4. Если путь становится общей константой, добавь его в `src/config/routes.ts`; используй существующий маршрут в навигации и ссылках.
5. Добавляй данные в `src/data/site.ts`, а композицию в `src/config/site.ts`, если страница использует общий статический контент.
6. Проверь route, production behavior, `pnpm lint`, `pnpm exec next typegen`, `pnpm exec tsc --noEmit` и `pnpm build`.

Не делай копию админской route group. Публичный layout находится в `src/app/(site)/layout.tsx`.

## Добавить секцию сайта

1. Создай `src/components/sections/<Name>/<Name>.tsx`.
2. Создай рядом `<Name>.module.scss`, если секции нужны локальные стили. Токены Sass уже приходят через `next.config.ts`.
3. Скомпонуй секцию через `Section`, `SectionHeading` и `shared` компоненты. Пример — `src/components/sections/PriceFactors/PriceFactors.tsx`.
4. Перенеси интерактивный блок в `src/components/blocks/`, если нужен state, browser API или client-only library. Например, `PhotoGallery` остаётся серверным, а `GalleryBrowser` — клиентским.
5. Если секции нужен контент, добавь его в `src/data/site.ts`, экспорт/тип — рядом с набором данных, а группировку в `src/config/site.ts`.
6. Подключи секцию в соответствующем `src/app/(site)/*/page.tsx` и проверь responsive styles.

## Добавить компонент

1. Определи область: `shared`, `layout`, `sections`, `blocks`, `admin` или `icons`.
2. Сверься с [каталогом компонентов](./components.md) и выбери ближайшую структуру. Обычно это `src/components/<область>/<Name>/<Name>.tsx`.
3. Оформи props через существующий локальный формат; единый `type`/`interface` стандарт не найден.
4. Добавь CSS Module рядом, если компонент имеет собственные стили. Повторно используемые варианты связывай с `data-*` по примерам `Button`, `Section`, `Text`, `Skeleton`.
5. Оставь компонент серверным, если ему не нужны client-only APIs. Не передавай секреты на client boundary.
6. Добавь реальный пример использования в ближайшую секцию или страницу.

## Добавить Server Action

1. Добавь файл в `src/app/admin/_actions/` и начни с `"use server"`.
2. Экспортируй только async-функции.
3. Для защищённой операции вызови `requireAdmin()` внутри action. Не полагайся только на Proxy/layout.
4. Проверь каждый `FormData`/object через Valibot до побочного эффекта. Для form state используй `parseForm()` и `AdminActionState`; для иных контрактов согласуй результат с call site.
5. Возвращай понятное безопасное сообщение. Общие auth тексты находятся в `src/lib/admin/auth/messages.ts`; не логируй входные данные или Valibot issues.
6. Оставь `redirect()` вне `try/catch`. При изменении кэшируемых данных проверь, нужен ли `updateTag()` и/или `refresh()`.
7. Вызови action из существующего client component или `<form action>`, сохрани типы и pending/error state. Пример auth flow — `src/app/admin/_actions/request-code.ts`; media flow — `src/app/admin/_actions/upload.ts`.

## Добавить переменную окружения

1. Выбери server-side schema по назначению: `src/lib/admin/env.ts` для admin/SMTP, `src/lib/media/env.ts` для S3.
2. Добавь Valibot правило с требуемостью, форматом, диапазоном и безопасным default, если он предусмотрен кодом.
3. Добавь только имя и пустое/безопасное значение в `.env.example`. Не записывай секрет в git, docs или клиентский модуль.
4. Читай значение через существующий `getAdminEnv()`/`getS3Env()`, а не через повторный прямой разбор `process.env`.
5. Если переменная относится к временным видеофайлам, проверь `MEDIA_TMP_DIR` в `src/lib/media/convert-video.ts`: это optional setting с default `/var/tmp`.
6. Обнови `README.md` или `docs/admin.md` только назначением, required/default status и именем переменной. Не копируй значения из окружения.

Полный перечень текущих переменных дан в [admin.md](../admin.md).

## Добавить раздел админки

1. Создай route внутри `src/app/admin/(panel)/`; его layout уже вызывает `requireAdmin()`.
2. Для UI размести компоненты в `src/components/admin/<Name>/`. Повторяй структуру ближайших admin-компонентов, включая CSS Module при необходимости.
3. Если раздел выполняет защищённые mutations, создай async server action в `src/app/admin/_actions/` и добавь собственный `requireAdmin()`.
4. Валидируй все action arguments. Не считай скрытую кнопку или `proxy.ts` authorization.
5. Для формы используй `Field`, `SubmitButton` и понятное состояние ошибки; сверяйся с [components.md](./components.md).
6. Для media изменений проверь `src/lib/media/` и cache tag `MEDIA_CACHE_TAG`; не добавляй второй вариант S3 access.
7. Проверь редиректы, доступ без cookie, ошибку env/service и client/server imports.

## Проверить перед завершением

- Запусти `pnpm lint`.
- Запусти `pnpm exec next typegen`, затем `pnpm exec tsc --noEmit`.
- Запусти `pnpm build`, если доступна среда сборки без production secrets.
- Отдельных unit/e2e tests в текущем репозитории нет; не заявляй, что они пройдены.
