# Архитектура

## Слои

| Слой                  | Путь                            | Назначение                                                   |
| --------------------- | ------------------------------- | ------------------------------------------------------------ |
| Маршруты и layouts    | `src/app/`                      | App Router, группировка сайта и панели                       |
| Секции страниц        | `src/components/sections/`      | Сборка участков страниц из блоков и shared-компонентов       |
| Блоки                 | `src/components/blocks/`        | Слайдеры, галерея, прайс и формы                             |
| Общие UI-компоненты   | `src/components/shared/`        | `Button`, `Text`, `Section`, `Field`, изображения и skeleton |
| Админ UI              | `src/components/admin/`         | Вход, media upload, список и конвертация                     |
| Данные и конфигурация | `src/data/`, `src/config/`      | Контент сайта, маршруты и конфиг секций                      |
| Серверная логика      | `src/lib/`                      | Авторизация, почта, S3, media cache и ffmpeg                 |
| Стиль                 | `src/styles/` и `*.module.scss` | Токены, миксины, глобальные сбросы и локальные стили         |

Подробное назначение файлов смотри в [file-map.md](./file-map.md), интерфейсы UI — в [components.md](./components.md).

## Роутинг

- `src/app/layout.tsx` — корневой layout: `lang="ru"`, глобальные стили, шрифты и metadata.
- `src/app/(site)/layout.tsx` — общий публичный `Header` и `Footer`.
- `src/app/(site)/page.tsx` — главная; `/gallery` и `/price` имеют собственные page files.
- `src/app/(site)/typography/page.tsx` — отладочная типографическая страница; в production вызывает `notFound()`.
- `src/app/admin/layout.tsx` — общий admin layout и `robots: noindex,nofollow`.
- `src/app/admin/login/page.tsx` — вход; `src/app/admin/(panel)/layout.tsx` защищает panel subtree.
- В отслеживаемом `src/app/api/` route handlers нет. Изменения данных выполняются через server actions.

## Передача данных

### Сайт

1. `src/data/site.ts` содержит статический контент, маршруты навигации и типы отдельных наборов данных.
2. `src/config/site.ts` собирает значения в `siteConfig`.
3. Route page собирает `sections`; секции читают нужные части `siteConfig` и передают их в `blocks`/`shared`.
4. Большинство блоков — синхронные Server Components. Интерактивность вынесена в клиентские компоненты.

Текущий `FooterForm` валидирует и управляет состояниями в браузере, но `Footer` не передаёт `onSubmit`; отправка заявки на сервер в репозитории не реализована.

### Админ-медиа

1. `/admin` проходит matcher в `src/proxy.ts`; session cookie проверяется для раннего редиректа.
2. `src/app/admin/(panel)/layout.tsx` вызывает `requireAdmin()` внутри `Suspense`.
3. `AdminMedia` повторно проверяет доступ и загружает медиа из S3 через `listMedia()`/`listPending()`.
4. Клиентский uploader вызывает server actions из `src/app/admin/_actions/upload.ts`.
5. Action проверяет session и входные данные. Для каждой части создаётся presigned URL; браузер отправляет часть в S3 через XHR.
6. После завершения multipart upload invalidates `MEDIA_CACHE_TAG` через `updateTag()` и обновляет маршрут через `refresh()`.
7. Исходные видео попадают в `incoming/`; in-memory очередь запускает один `ffmpeg` процесс за раз и пишет WebM в `videos/`.
8. `MediaSectionManager` позволяет сначала выбрать секцию, затем набор фото; для списка работ галереи доступны фото и видео. Защищённый `save-section-media.ts` проверяет администратора и Valibot-схему, затем сохраняет назначения и данные галереи в S3-тегах.
9. Публичные секции используют `getMediaForSection()` и заменяют подходящие статические изображения назначенными файлами. Текстовые данные остаются из `siteConfig`; для списка работ заголовок, описание и категория берутся из S3-тегов. Назначенные фото и видео списка работ отображаются вместе, отсортированные по времени загрузки. Незанятые слоты используют исходные статические медиа.
10. Чтение списка медиа и назначений кэшируется под `MEDIA_CACHE_TAG`; upload, delete и изменение назначений инвалидируют этот тег.

## Server и client

- App Router страницы, layouts и компоненты без `"use client"` остаются Server Components.
- Добавляй client boundary там, где компонент использует React state/effects, обработчики событий, `window`, `XMLHttpRequest`, `useFormStatus` или `useActionState`.
- В текущем коде клиентскими являются, например, `GalleryBrowser`, `GalleryLightbox`, `AboutGallery`, `PriceTable`, `Header`, `MobileMenu`, `FooterForm`, `AdminLogin` и `MediaUploader`.
- Передавай между server/client только сериализуемые props. Server actions импортируй клиентом напрямую; серверные env, почту и токены не импортируй.
- Защищённые admin actions сами повторяют проверку доступа. Рендер-защита страницы не защищает action endpoint.

## Runtime data, Suspense и Cache Components

- `cacheComponents: true` и `partialPrefetching: true` включены в `next.config.ts`.
- В публичном layout `SessionAwareHeader` вызывает `hasSession()` и отрисовывается внутри `<Suspense fallback={<Header />}>`.
- Admin `AdminGate` вызывает `requireAdmin()` внутри `<Suspense fallback={null}>`.
- `AdminPage` ставит `AdminMedia` в отдельную границу `Suspense` с текстовым fallback.
- В `src/lib/admin/session.ts` `hasSession()` сначала читает cookie, затем вызывает `io()` перед проверкой токена. `connection()` в проектном коде не найден; не заменяй один API другим без проверки установленной документации.
- `src/lib/media/get-media.ts` содержит `getMedia()` и `getMediaForSection()` с `"use cache"`, `cacheTag(MEDIA_CACHE_TAG)` и `cacheLife("hours")`.
- Upload, delete и изменение placement вызывают `updateTag(MEDIA_CACHE_TAG)`; `refresh()` обновляет текущий route после административной мутации.
- Помещай чтение request-time данных за существующей границей `Suspense`. См. локальную документацию Next.js 16 в `node_modules/next/dist/docs/app/getting-started/caching.md` и `app/guides/authentication-with-cache-components.md`.

## Поток входа

1. `requestCodeAction` получает клиентский адрес, проверяет rate limits, валидирует пароль и сравнивает его с `ADMIN_PASSWORD` через `safeEqual`.
2. Сервер генерирует шестизначный код и challenge token, отправляет код через Nodemailer и только после успеха записывает challenge cookie.
3. `verifyCodeAction` проверяет лимит и Valibot schema, сверяет хэш кода и отмечает challenge использованным.
4. При успехе action очищает challenge cookie, создаёт session cookie и делает фиксированный redirect на `/admin`.
5. `src/proxy.ts` проверяет session token и направляет неавторизованный запрос на `/admin/login`; panel layout и защищённые actions вызывают `requireAdmin()`.

Механизм и ограничения описаны в [security.md](./security.md) и [admin.md](../admin.md).
