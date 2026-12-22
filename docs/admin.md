# Админ-панель

## Вход

Открой `/admin`. Сначала введи пароль. Сервер отправит одноразовый шестизначный код на настроенную почту. Введи код до истечения TTL; после успешной проверки создаётся session cookie.

Защита выполняется в нескольких местах:

- `src/proxy.ts` перенаправляет запросы `/admin` без действительной session cookie на страницу входа.
- `src/app/admin/(panel)/layout.tsx` и `AdminMedia` вызывают `requireAdmin()`.
- Защищённые actions проверяют сессию самостоятельно.

Пароль должен содержать не менее 8 символов. Session secret — не менее 32 символов. Код по умолчанию действует 10 минут; session — 8 часов. Cookie имеет `httpOnly`, `sameSite: strict`, `secure` в production, путь и срок жизни.

## Переменные окружения

Добавь значения в локальный `.env.local`, скопировав `.env.example`. Не коммить `.env.local` и не помещай реальные значения в документацию.

| Переменная                | Назначение                           | Требование                                              |
| ------------------------- | ------------------------------------ | ------------------------------------------------------- |
| `ADMIN_PASSWORD`          | Пароль перед отправкой кода          | Обязательна; минимум 8 символов                         |
| `ADMIN_EMAIL`             | Получатель кода входа                | Обязательна; должна быть корректным email               |
| `ADMIN_SESSION_SECRET`    | Подпись session и challenge токенов  | Обязательна; минимум 32 символа                         |
| `ADMIN_CODE_TTL_MINUTES`  | Срок жизни login code                | Необязательна; default `10`, допустимо `1`–`60`         |
| `ADMIN_SESSION_TTL_HOURS` | Срок жизни session                   | Необязательна; default `8`, допустимо `1`–`168`         |
| `SMTP_HOST`               | SMTP hostname                        | Обязательна                                             |
| `SMTP_PORT`               | SMTP port                            | Необязательна; default `465`, допустимо `1`–`65535`     |
| `SMTP_SECURE`             | Использовать SMTP TLS                | Необязательна; default `true`, допустимы `true`/`false` |
| `SMTP_USER`               | SMTP login                           | Обязательна                                             |
| `SMTP_PASSWORD`           | SMTP credential                      | Обязательна                                             |
| `SMTP_FROM`               | Отправитель письма                   | Обязательна                                             |
| `S3_ENDPOINT`             | S3-compatible endpoint               | Обязательна; URL                                        |
| `S3_REGION`               | Регион хранилища                     | Обязательна                                             |
| `S3_BUCKET`               | Имя bucket                           | Обязательна                                             |
| `S3_ACCESS_KEY_ID`        | S3 access key id                     | Обязательна                                             |
| `S3_SECRET_ACCESS_KEY`    | S3 secret key                        | Обязательна                                             |
| `MEDIA_TMP_DIR`           | Каталог временных результатов ffmpeg | Необязательна; default `/var/tmp`                       |

Admin env проверяется Valibot при чтении `getAdminEnv()`. S3 env проверяется `getS3Env()`. Значения для `ADMIN_CODE_TTL_MINUTES` и `ADMIN_SESSION_TTL_HOURS` валидируются отдельно от optional defaults.

## Лимиты входа

- Пароль: до 5 попыток на client address и общий предел 30 за 15 минут.
- Код: до 10 попыток на client address за 15 минут.
- Отправка писем: до 10 за час.
- Login code блокируется после пяти неверных проверок challenge.

Счётчики хранятся в памяти Node процесса. Они очищаются при перезапуске и не синхронизируются между несколькими инстансами. `getClientIp()` использует `X-Real-IP`, иначе последний элемент `X-Forwarded-For`; работа зависит от доверенной настройки reverse proxy.

## Медиа

Admin Media читает фото и видео из S3. Фото загружаются multipart upload. Видео сначала попадает в `incoming/`, затем `ffmpeg` конвертирует его в WebM и кладёт в `videos/`. Очередь и статусы конвертации находятся в памяти процесса. Для работы конвертации на сервере нужны `nice` и `ffmpeg`; deploy script их не устанавливает.

Браузер загружает части напрямую в S3 по presigned URLs. Конфигурации CORS bucket в репозитории нет; проверь её в инфраструктуре, если browser upload сообщает о CORS error.

Дополнительные детали о security boundary и cache invalidation — в [docs/ai/security.md](ai/security.md) и [docs/ai/architecture.md](ai/architecture.md).
