---
applyTo: "src/lib/media/**/*.ts"
---

# Media и S3 credentials

- Держи `S3_ACCESS_KEY_ID` и `S3_SECRET_ACCESS_KEY` только в серверном графе. `src/lib/media/env.ts` и `src/lib/media/s3.ts` сейчас не имеют `import "server-only"`; не копируй эту недостающую защиту при создании новых secret-bearing modules.
- Проверяй media keys через схемы из `src/lib/media/schemas.ts`. Не принимай произвольные S3 keys или upload references.
- Не возвращай S3 credentials клиенту. Для browser upload используй существующий server action flow с presigned part URLs.
- Перед доступом к S3 в admin action вызывай `requireAdmin()`.
- Не помещай исходный код/видео или временные пути в публичные логи. Ошибки S3/ffmpeg не возвращай пользователю как есть.
- Очередь конвертации — in-memory очередь одного процесса. Смотри `src/lib/media/queue.ts` и [security.md](../../docs/ai/security.md).
