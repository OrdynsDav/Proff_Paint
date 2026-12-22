---
applyTo: "src/app/admin/**"
---

# Админ-маршруты

- Сохраняй `requireAdmin()` в `src/app/admin/(panel)/layout.tsx`; не ослабляй серверную проверку ради client-side редиректа.
- Проверяй авторизацию внутри каждого защищённого server action. Поток `request-code`, `verify-code`, `cancel-login` и `logout` имеет отдельную логику входа/выхода.
- Валидируй все значения из `FormData` и аргументы action Valibot до использования.
- Не возвращай ошибки SMTP, env, AWS или stack trace в UI. Не логируй полные данные формы.
- Не меняй лимиты, срок кода/сессии, поля payload или параметры cookies без проверки связанного кода в `src/lib/admin/`.
- Админ-медиа использует S3 multipart upload и локальную очередь `ffmpeg`; подробности — в [security.md](../../docs/ai/security.md) и [pitfalls.md](../../docs/ai/pitfalls.md).
