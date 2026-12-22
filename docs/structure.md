# Структура проекта

Код приложения хранится в `src/`. Новые файлы клади рядом с существующим кодом той же роли.

| Путь                       | Что здесь находится                               |
| -------------------------- | ------------------------------------------------- |
| `src/app/(site)/`          | Публичные страницы и общий layout                 |
| `src/app/admin/`           | Вход, панель и actions                            |
| `src/app/layout.tsx`       | Root layout, fonts, metadata и глобальные стили   |
| `src/components/shared/`   | Общие UI-компоненты                               |
| `src/components/layout/`   | Header, Footer и мобильное меню                   |
| `src/components/sections/` | Секции страниц                                    |
| `src/components/blocks/`   | Галерея, форма, таблицы и слайдеры                |
| `src/components/admin/`    | UI админ-панели и media upload                    |
| `src/components/icons/`    | SVG-компоненты                                    |
| `src/config/`              | Маршруты и конфигурация контента                  |
| `src/data/`                | Статические данные сайта                          |
| `src/helpers/`             | Небольшие общие функции                           |
| `src/lib/admin/`           | Авторизация, cookies, mailer и rate limits        |
| `src/lib/media/`           | S3, media list, кеш, multipart и video conversion |
| `src/styles/`              | Глобальный SCSS, Sass tokens и mixins             |
| `public/`                  | Статические изображения, видео и favicon          |
| `scripts/`                 | Скрипт удалённого деплоя                          |
| `.github/workflows/`       | CI и deployment workflow                          |
| `.github/instructions/`    | AI-инструкции для типов файлов                    |
| `docs/`                    | Документация                                      |

## Куда добавлять новое

- Новую публичную страницу добавляй в `src/app/(site)/<route>/page.tsx`.
- Новую секцию размещай в `src/components/sections/<Name>/`.
- Переиспользуемый блок размещай в `src/components/blocks/<Name>/`.
- Общий UI-примитив размещай в `src/components/shared/<Name>/`.
- Admin route добавляй под `src/app/admin/(panel)/`; его layout защищает panel subtree.
- Секреты и интеграции размещай в `src/lib/`, не в компонентах.
- Новые статические подписи и массивы добавляй в `src/data/site.ts`; связку с секциями — в `src/config/site.ts`.
- Статические файлы сайта клади в `public/` и используй публичный путь из кода.

В `src/app/api/` сейчас нет route handlers. Изменения админских данных идут через server actions. Полная карта компонентов и значимых файлов — в [docs/ai/file-map.md](ai/file-map.md).
