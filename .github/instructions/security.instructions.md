---
applyTo: "src/lib/admin/**/*.ts"
---

# Admin security

- Оставляй `import "server-only"` в модулях `src/lib/admin/`, которые работают с credential/session tokens, криптографией или почтой.
- Сравнивай секреты через `safeEqual`; не заменяй timing-safe сравнение обычным `===`.
- Сохраняй подпись HMAC, проверку `exp`, раздельные cookies/payload для session и login challenge, одноразовость кода и лимит неверных попыток.
- Не читай значения env в лог. При ошибке сообщай только имена переменных и безопасное сообщение.
- Сохраняй `httpOnly`, production `secure`, `sameSite`, `path` и `maxAge` в cookie options.
- Учитывай, что rate limits и challenge state находятся в памяти одного процесса. Не объявляй их общими между инстансами.
- Перед изменением доверия к `X-Real-IP` или `X-Forwarded-For` проверь прокси-конфигурацию: её в репозитории нет.
- Сверяйся с [security.md](../../docs/ai/security.md); документ фиксирует текущее устройство и известные ограничения.
