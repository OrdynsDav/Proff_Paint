---
applyTo: "src/app/**/_actions/**/*.ts"
---

# Server actions

- Начинай файл с `"use server"` и экспортируй только async-функции.
- Считай каждый аргумент недоверенным. Валидируй `FormData` или объект Valibot до чтения его полей и до побочных эффектов.
- Для защищённого действия вызывай `requireAdmin()` внутри action, а не только в layout или `proxy.ts`.
- Возвращай только данные, нужные клиенту. Форматы сейчас различаются: `AdminActionState`, `StartResult` и `void`; не меняй смежные call sites.
- Храни повторно используемые auth-сообщения в `src/lib/admin/auth/messages.ts`; не логируй Valibot issues и входные данные.
- Держи `redirect()` вне `try/catch`: Next.js использует исключение для управления переходом. Пример — `src/app/admin/_actions/verify-code.ts`.
- Изменения кэша согласуй с текущим `updateTag()`/`refresh()` в `src/app/admin/_actions/upload.ts`.
- См. [рецепт server action](../../docs/ai/recipes.md#server-action).
