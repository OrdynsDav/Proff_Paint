---
applyTo: "src/proxy.ts"
---

# Proxy и защита маршрутов

- Сохраняй `config.matcher` для `/admin` и `/admin/:path*`, если не меняется весь контракт защиты.
- `proxy.ts` выполняет раннюю проверку session cookie; не считай её заменой `requireAdmin()` в защищённых Server Components и actions.
- Для редиректа используй фиксированный pathname и очищай query, как в текущей реализации. Не принимай redirect target из запроса.
- Не перемещай полноценную проверку авторизации, медленный I/O или чтение секретных данных в Proxy.
- Перед изменением Next.js Proxy API читай локальный guide в `node_modules/next/dist/docs/app/getting-started/proxy.md`.
- См. [security.md](../../docs/ai/security.md).
