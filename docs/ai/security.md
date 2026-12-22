# Безопасность и границы доступа

Документ описывает текущий код, а не утверждает, что вся инфраструктура описана в репозитории. Для изменений admin и media не удаляй проверку только потому, что UI уже скрывает действие.

## Защищённые пути и actions

| Точка входа                                                           | Проверка                                                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/admin` и `/admin/:path*`                                            | `src/proxy.ts` проверяет session cookie и перенаправляет на фиксированный `/admin/login` |
| `src/app/admin/(panel)/layout.tsx`                                    | `AdminGate` вызывает `requireAdmin()` внутри `Suspense`                                  |
| `src/components/admin/AdminMedia/AdminMedia.tsx`                      | Повторно вызывает `requireAdmin()` перед чтением S3                                      |
| `upload.ts`, `convert.ts`, `delete-media.ts`, `save-section-media.ts` | Каждое защищённое действие вызывает `requireAdmin()`                                     |
| `request-code.ts`, `verify-code.ts`                                   | Публичные шаги входа; отдельная валидация, rate limits и challenge flow                  |
| `cancel-login.ts`, `logout.ts`                                        | Очищают challenge/session cookie; предназначены для отказа от входа и выхода             |

`proxy.ts` — ранняя проверка signed cookie, не единственная защита. Не убирай server-side check из panel layout или из защищённого action. Следуй [рецепту admin-раздела](./recipes.md#раздел-админки).

## Пароль, код и session

- `safeEqual()` в `src/lib/admin/crypto.ts` хэширует обе строки SHA-256 и сравнивает digest через `timingSafeEqual`.
- Код состоит из шести цифр. `hashCode(id, code, secret)` создаёт HMAC; открытый код используется для письма и не записывается в challenge payload.
- Challenge и session подписываются HMAC. `decodeToken()` проверяет подпись и `exp`.
- Payload типов различается: session требует `sub: "admin"`; challenge содержит `id` и `hash`. Не объединяй cookie names или payload.
- Challenge становится использованным после успешной проверки; допустимо не более пяти неудачных вводов на состояние challenge. Просроченные состояния удаляются при проверке кода.
- Значения TTL по умолчанию — 10 минут для кода и 8 часов для session; диапазоны заданы Valibot schema. См. `src/lib/admin/env.ts`.

## Cookies

`src/lib/admin/cookie-options.ts` задаёт `httpOnly`, `secure` в production, `sameSite: "strict"`, `path` и `maxAge`.

- Session cookie — `admin_session`, path `/`.
- Challenge cookie — `admin_challenge`, path `/admin`.
- Не снимай `httpOnly`, `secure`, `sameSite` или путь cookie при изменениях UI.

## Rate limits и client address

- Пароль: 5 попыток на ключ с client address и общий bucket 30 за окно в 15 минут.
- Код: 10 попыток на client address за окно в 15 минут.
- Письма: 10 отправок за час на общий bucket.
- Неверный код ограничивается отдельно на challenge.
- Счётчики и challenge state находятся в `globalThis`-картах процесса и очищаются при последующих запросах/проверках. Это не распределённое хранилище.
- `getClientIp()` предпочитает `X-Real-IP`, иначе использует последний элемент `X-Forwarded-For`. Комментарий ожидает, что nginx перезаписывает первый заголовок и добавляет последний элемент второго. Конфигурации reverse proxy в репозитории нет.

Из кода и deploy script следует один процесс pm2 для очереди; не считай in-memory limits, challenge или media queue общими между несколькими инстансами.

## Валидация и сообщения

- Login `FormData` разбирается через `parseForm()` и `PasswordSchema`/`CodeSchema`.
- Upload, conversion, deletion и media-placement actions проверяют входные аргументы Valibot schema до работы с S3 или очередью.
- Размещение и gallery metadata хранятся в тегах S3; bucket должен разрешать `GetObjectTagging` и `PutObjectTagging`. Action принимает только сгенерированные ключи фото и видео (видео — только для галереи), известные section IDs и категории галереи.
- `ADMIN_MESSAGES` и обёртки `fail`/`failField` формируют auth state. Не передавай клиенту `ValiError`, входную форму, env values или exception objects.
- `loadEnv()` записывает только сообщение ошибки с именами env-переменных. Mailer пишет выбранные поля mail error, а UI показывает безопасное сообщение.
- `src/app/admin/_actions/upload.ts` и `src/lib/media/queue.ts` логируют исходный `error`. Состав ошибки зависит от источника и здесь не проверяется; не копируй этот способ в новые действия.
- В `src/app/admin/_actions/verify-code.ts` `redirect()` стоит после `try/catch`. Сохраняй это поведение.

## Server/client boundary

- Секреты admin читаются в server-side модулях; модули с credential/session/crypto/mail logic помечены `import "server-only"`.
- Не все `src/lib/admin/*.ts` содержат секреты: статические сообщения, типы и чистые helpers не обязаны быть server-only только из-за пути.
- `src/lib/media/env.ts` и `src/lib/media/s3.ts` работают с S3 credentials, но сейчас не содержат `import "server-only"`. В текущем коде их вызывают server actions и server components; не импортируй их из client module. Это ограничение стоит учитывать при переносе кода.
- Client components могут импортировать server actions и type-only imports. Для остальных client boundary деталей см. [architecture.md](./architecture.md).

## Известные ограничения

- Rate limits/challenge state теряются при перезапуске процесса и не разделяются между инстансами.
- Проверка client address корректна только при ожидаемой конфигурации доверенного reverse proxy; конфигурация не tracked.
- В текущем репозитории нет тестов, которые проверяют auth, token replay, rate limits или права на загрузку.
- S3 CORS, SMTP аккаунт и реальные production env задаются вне репозитория; фактическое состояние инфраструктуры отсюда не подтверждается.
