# Инвентаризация и анализ соглашений

Этап 1–2. Источник проверки — отслеживаемые файлы из `git ls-files`. Каждый текстовый файл ниже прочитан; lock-файл, сгенерированные файлы и бинарные медиа пропущены. `.env.example` прочитан, остальные `.env*` не открывались. `public/favicon/favicon.svg` просмотрен как статический ресурс: он содержит встроенный PNG в base64.

## Инвентаризация

### Корневые документы и конфигурация

- [x] `AGENTS.md`
- [x] `.env.example`
- [x] `.github/copilot-instructions.md`
- [x] `.github/workflows/ci-cd.yml`
- [x] `.gitignore`
- [x] `eslint.config.mjs`
- [x] `LICENSE`
- [x] `next.config.ts`
- [x] `package.json`
- [x] `pnpm-workspace.yaml`
- [x] `.prettierignore`
- [x] `.prettierrc.json`
- [x] `README.md`
- [x] `README copy.md` (прочитан до удаления как устаревший шаблон)
- [x] `scripts/deploy-remote.sh`
- [x] `tsconfig.json`

### Маршруты и server actions

- [x] `src/app/layout.tsx`
- [x] `src/app/(site)/layout.tsx`
- [x] `src/app/(site)/page.tsx`
- [x] `src/app/(site)/gallery/page.tsx`
- [x] `src/app/(site)/price/page.tsx`
- [x] `src/app/(site)/typography/page.tsx`
- [x] `src/app/(site)/typography/page.module.scss`
- [x] `src/app/admin/layout.tsx`
- [x] `src/app/admin/error.tsx`
- [x] `src/app/admin/login/page.tsx`
- [x] `src/app/admin/(panel)/layout.tsx`
- [x] `src/app/admin/(panel)/page.tsx`
- [x] `src/app/admin/_actions/cancel-login.ts`
- [x] `src/app/admin/_actions/convert.ts`
- [x] `src/app/admin/_actions/logout.ts`
- [x] `src/app/admin/_actions/request-code.ts`
- [x] `src/app/admin/_actions/upload.ts`
- [x] `src/app/admin/_actions/verify-code.ts`
- [x] `src/proxy.ts`

### Компоненты: админка

- [x] `src/components/admin/AdminError/AdminError.tsx`
- [x] `src/components/admin/AdminError/AdminError.module.scss`
- [x] `src/components/admin/AdminHeader/AdminHeader.tsx`
- [x] `src/components/admin/AdminHeader/AdminHeader.module.scss`
- [x] `src/components/admin/AdminLogin/AdminLogin.tsx`
- [x] `src/components/admin/AdminLogin/AdminLogin.module.scss`
- [x] `src/components/admin/AdminLogin/CodeStep/CodeStep.tsx`
- [x] `src/components/admin/AdminLogin/LoginStep/LoginStep.tsx`
- [x] `src/components/admin/AdminLogin/LoginStep/LoginStep.module.scss`
- [x] `src/components/admin/AdminLogin/PasswordStep/PasswordStep.tsx`
- [x] `src/components/admin/AdminMedia/AdminMedia.tsx`
- [x] `src/components/admin/AdminMedia/AdminMedia.module.scss`
- [x] `src/components/admin/AdminShell/AdminShell.tsx`
- [x] `src/components/admin/AdminShell/AdminShell.module.scss`
- [x] `src/components/admin/DropOverlay/DropOverlay.tsx`
- [x] `src/components/admin/DropOverlay/DropOverlay.module.scss`
- [x] `src/components/admin/MediaCard/MediaCard.tsx`
- [x] `src/components/admin/MediaCard/MediaCard.module.scss`
- [x] `src/components/admin/MediaGrid/MediaGrid.tsx`
- [x] `src/components/admin/MediaGrid/MediaGrid.module.scss`
- [x] `src/components/admin/MediaUploader/MediaUploader.tsx`
- [x] `src/components/admin/MediaUploader/MediaUploader.module.scss`
- [x] `src/components/admin/MediaUploader/lib/put-part.ts`
- [x] `src/components/admin/MediaUploader/lib/upload-file.ts`
- [x] `src/components/admin/MediaUploader/lib/useFileDrop.ts`
- [x] `src/components/admin/MediaUploader/lib/useMediaUpload.ts`
- [x] `src/components/admin/PendingVideos/AutoRefresh.tsx`
- [x] `src/components/admin/PendingVideos/PendingVideos.tsx`
- [x] `src/components/admin/PendingVideos/PendingVideos.module.scss`
- [x] `src/components/admin/UploadList/UploadList.tsx`
- [x] `src/components/admin/UploadList/UploadList.module.scss`

### Компоненты: блоки, layout, sections, shared и icons

- [x] `src/components/blocks/AboutGallery/AboutGallery.tsx`
- [x] `src/components/blocks/AboutGallery/AboutGallery.module.scss`
- [x] `src/components/blocks/FooterForm/FieldError.tsx`
- [x] `src/components/blocks/FooterForm/FooterForm.tsx`
- [x] `src/components/blocks/FooterForm/FooterForm.module.scss`
- [x] `src/components/blocks/FooterForm/FooterForm.schema.ts`
- [x] `src/components/blocks/FooterForm/FooterForm.types.ts`
- [x] `src/components/blocks/FooterForm/FooterForm.utils.ts`
- [x] `src/components/blocks/FooterForm/useFooterForm.ts`
- [x] `src/components/blocks/GalleryBrowser/GalleryBrowser.tsx`
- [x] `src/components/blocks/GalleryBrowser/GalleryBrowser.module.scss`
- [x] `src/components/blocks/GalleryBrowser/types.ts`
- [x] `src/components/blocks/GalleryLightbox/GalleryLightbox.tsx`
- [x] `src/components/blocks/GalleryLightbox/GalleryLightbox.module.scss`
- [x] `src/components/blocks/HWSteps/HWSteps.tsx`
- [x] `src/components/blocks/HWSteps/HWSteps.module.scss`
- [x] `src/components/blocks/PartnersSlider/PartnersSlider.tsx`
- [x] `src/components/blocks/PartnersSlider/PartnersSlider.module.scss`
- [x] `src/components/blocks/PriceTable/PriceTable.tsx`
- [x] `src/components/blocks/PriceTable/PriceTable.module.scss`
- [x] `src/components/blocks/ProjectsSlider/ProjectsSlider.tsx`
- [x] `src/components/blocks/ProjectsSlider/Projects.module.scss`
- [x] `src/components/icons/ArrowLeft.tsx`
- [x] `src/components/icons/ArrowRight.tsx`
- [x] `src/components/icons/BurgerMenu.tsx`
- [x] `src/components/icons/CloseIcon.tsx`
- [x] `src/components/icons/Laptop.tsx`
- [x] `src/components/icons/Roller.tsx`
- [x] `src/components/icons/Tape.tsx`
- [x] `src/components/icons/types.ts`
- [x] `src/components/layout/Footer/Footer.tsx`
- [x] `src/components/layout/Footer/Footer.module.scss`
- [x] `src/components/layout/Header/Header.tsx`
- [x] `src/components/layout/Header/Header.module.scss`
- [x] `src/components/layout/MobileMenu/MobileMenu.tsx`
- [x] `src/components/layout/MobileMenu/MobileMenu.module.scss`
- [x] `src/components/sections/About/About.tsx`
- [x] `src/components/sections/About/About.module.scss`
- [x] `src/components/sections/Amenities/Amenities.tsx`
- [x] `src/components/sections/Amenities/Amenities.module.scss`
- [x] `src/components/sections/Faq/Faq.tsx`
- [x] `src/components/sections/Faq/Faq.module.scss`
- [x] `src/components/sections/GalleryHero/GalleryHero.tsx`
- [x] `src/components/sections/GalleryHero/GalleryHero.module.scss`
- [x] `src/components/sections/Hero/Hero.tsx`
- [x] `src/components/sections/Hero/Hero.module.scss`
- [x] `src/components/sections/HowWeWork/HowWeWork.tsx`
- [x] `src/components/sections/HowWeWork/HowWeWork.module.scss`
- [x] `src/components/sections/Partners/Partners.tsx`
- [x] `src/components/sections/PhotoGallery/PhotoGallery.tsx`
- [x] `src/components/sections/PriceFactors/PriceFactors.tsx`
- [x] `src/components/sections/PriceFactors/PriceFactors.module.scss`
- [x] `src/components/sections/PriceHero/PriceHero.tsx`
- [x] `src/components/sections/PriceHero/PriceHero.module.scss`
- [x] `src/components/sections/PriceList/PriceList.tsx`
- [x] `src/components/sections/PriceList/PriceList.module.scss`
- [x] `src/components/sections/Projects/Projects.tsx`
- [x] `src/components/sections/Projects/Projects.module.scss`
- [x] `src/components/shared/Banner/Banner.tsx`
- [x] `src/components/shared/Banner/Banner.module.scss`
- [x] `src/components/shared/Button/Button.tsx`
- [x] `src/components/shared/Button/Button.module.scss`
- [x] `src/components/shared/Container/Container.tsx`
- [x] `src/components/shared/Container/Container.module.scss`
- [x] `src/components/shared/Field/Field.tsx`
- [x] `src/components/shared/Field/Field.module.scss`
- [x] `src/components/shared/Section/Section.tsx`
- [x] `src/components/shared/Section/Section.module.scss`
- [x] `src/components/shared/SectionHeading/SectionHeading.tsx`
- [x] `src/components/shared/SectionHeading/SectionHeading.module.scss`
- [x] `src/components/shared/Skeleton/Skeleton.tsx`
- [x] `src/components/shared/Skeleton/Skeleton.module.scss`
- [x] `src/components/shared/SkeletonImage/SkeletonImage.tsx`
- [x] `src/components/shared/SkeletonImage/SkeletonImage.module.scss`
- [x] `src/components/shared/SubmitButton/SubmitButton.tsx`
- [x] `src/components/shared/Text/Text.tsx`
- [x] `src/components/shared/Text/Text.module.scss`
- [x] `src/components/shared/VideoPlayer/VideoPlayer.tsx`
- [x] `src/components/shared/VideoPlayer/VideoPlayer.module.scss`

### Данные, helpers, библиотеки и стили

- [x] `src/config/routes.ts`
- [x] `src/config/site.ts`
- [x] `src/data/site.ts`
- [x] `src/helpers/cn.ts`
- [x] `src/helpers/formatPhone.ts`
- [x] `src/lib/typograf.ts`
- [x] `src/lib/admin/auth/action-result.ts`
- [x] `src/lib/admin/auth/constants.ts`
- [x] `src/lib/admin/auth/guards.ts`
- [x] `src/lib/admin/auth/mail-error.ts`
- [x] `src/lib/admin/auth/messages.ts`
- [x] `src/lib/admin/challenge.ts`
- [x] `src/lib/admin/cookie-options.ts`
- [x] `src/lib/admin/crypto.ts`
- [x] `src/lib/admin/env.ts`
- [x] `src/lib/admin/mailer.ts`
- [x] `src/lib/admin/mask-email.ts`
- [x] `src/lib/admin/rate-limit.ts`
- [x] `src/lib/admin/request.ts`
- [x] `src/lib/admin/schemas.ts`
- [x] `src/lib/admin/session-token.ts`
- [x] `src/lib/admin/session.ts`
- [x] `src/lib/admin/types.ts`
- [x] `src/lib/media/constants.ts`
- [x] `src/lib/media/convert-video.ts`
- [x] `src/lib/media/env.ts`
- [x] `src/lib/media/get-media.ts`
- [x] `src/lib/media/list-media.ts`
- [x] `src/lib/media/multipart.ts`
- [x] `src/lib/media/queue.ts`
- [x] `src/lib/media/s3.ts`
- [x] `src/lib/media/schemas.ts`
- [x] `src/lib/media/types.ts`
- [x] `src/styles/_mixins.scss`
- [x] `src/styles/_sizes.scss`
- [x] `src/styles/_variables.scss`
- [x] `src/styles/globals.scss`

### Остальные отслеживаемые текстовые ресурсы

- [x] `public/favicon/favicon.svg` — просмотрен как ресурс; встроенный base64 payload не анализировался как исходный код.

### Исключено из чтения по правилам инвентаризации

- `pnpm-lock.yaml` — lock-файл.
- `tsconfig.tsbuildinfo`, `next-env.d.ts` и иные сгенерированные артефакты, если присутствуют в рабочей копии.
- Растровые изображения, видео и favicon в бинарных форматах из `public/`.
- Файлы `.env*`, кроме `.env.example`.

## Заметки по областям

### Структура и маршруты

- Приложение находится в `src/app`; публичные страницы сгруппированы в `(site)`, панель — в `admin/(panel)`.
- Публичные маршруты — `/`, `/gallery`, `/price`. `/typography` скрыт через `notFound()` при `NODE_ENV === "production"`.
- `src/proxy.ts` матчится на `/admin` и `/admin/:path*`. В проекте не найдено отслеживаемых route handlers в `src/app/api`.
- Вход и выход реализованы server actions в `src/app/admin/_actions`; страница панели собирает медиа через `AdminMedia`.

### Server/client, кеш и Suspense

- Server Components используются по умолчанию. `"use client"` есть у компонентов с React state/effects, браузерными событиями или `useFormStatus`/`useActionState`.
- В `src/app/(site)/layout.tsx` `SessionAwareHeader` читает сессию под `Suspense`; в admin panel `AdminGate` вызывает `requireAdmin()` под `Suspense`.
- `src/lib/media/get-media.ts` использует `"use cache"`, `cacheTag("media")` и `cacheLife("hours")`. Загрузки обновляют тег и вызывают `refresh()`.
- `src/lib/admin/session.ts` использует `io()` до чтения/проверки сессии; вызовов `connection()` в отслеживаемом `src/` не найдено.
- `cacheComponents`, `partialPrefetching` и `reactCompiler` включены в `next.config.ts`.

### Компоненты и стили

- Компоненты разделены на `shared`, `layout`, `sections`, `blocks`, `admin`, `icons`.
- SCSS Modules привязаны к компонентам через `*.module.scss`; есть исключения и несовпадения в именовании файлов, см. таблицу.
- `sassOptions.additionalData` в `next.config.ts` добавляет `variables`, `sizes`, `mixins` во все SCSS. При этом несколько SCSS вручную импортируют эти модули; см. таблицу.
- Токены цветов, текста, размеров, отступов и радиусов находятся в `src/styles/_variables.scss` и `src/styles/_sizes.scss`; миксины и брейкпоинты — в `src/styles/_mixins.scss`.
- `Button`, `Section`, `Text` и `Skeleton` используют `data-*` атрибуты для вариантов. Локальные состояния и модификаторы также задаются CSS Modules-классами.

### Данные, формы и ошибки

- Контент сайта статически задан в `src/data/site.ts` и собран в `src/config/site.ts`; маршруты перечислены в `src/config/routes.ts`.
- Footer form — клиентская форма с Valibot-валидацией, маской телефона, состояниями и необязательным `onSubmit`. У `Footer` callback не передан, server action для заявки в отслеживаемом коде не найден.
- Формы админки используют `useActionState`, Valibot-схемы и `AdminActionState`; upload actions используют другой результат (`StartResult` или `void`).
- Сообщения ошибок авторизации сосредоточены в `src/lib/admin/auth/messages.ts`; ошибки загрузки и конвертации частично заданы непосредственно в actions/клиентском коде.

### Авторизация и медиа

- Пароль проверяется через `safeEqual`; login code хэшируется HMAC, challenge и session используют подписанные токены и разные cookie names.
- Cookies устанавливаются с `httpOnly`, `sameSite: "strict"`, `path`, `maxAge` и `secure` в production.
- Rate limit и состояние challenge хранятся в `globalThis`/`Map` процесса; комментарий `src/lib/media/queue.ts` указывает на один процесс pm2.
- S3 multipart upload и получение списка реализованы в `src/lib/media`; видео проходит через `nice ffmpeg`, результат сохраняется в WebM. Переменная `MEDIA_TMP_DIR` необязательна, дефолт — `/var/tmp`.
- SMTP используется только для отправки кода входа.

### Ресурсы, конфигурация, сборка и деплой

- `src/app/layout.tsx` задаёт `lang="ru"`, metadata, favicon и Google fonts `Syncopate`/`Montserrat`; изображения лежат в `public/`.
- В metadata указан `/favicon/site.webmanifest`, но такого файла среди отслеживаемых файлов нет.
- Алиас `@/*` задан в `tsconfig.json` на `./src/*`; TypeScript включён в strict mode.
- `package.json` содержит `dev`, `build`, `start`, `lint`, `format`, `format:check`; test script и тестовые файлы не найдены.
- CI в `.github/workflows/ci-cd.yml` выполняет lint, Next typegen, `tsc --noEmit`, build и deployment для push в `main`. Отдельного тестового job нет.
- Deployment использует release archive, SSH, `scripts/deploy-remote.sh`, pnpm и pm2; скрипт делает smoke-check и при неудаче переключает symlink обратно на предыдущий релиз.

## Закономерности и расхождения

«Соглашение» означает повторяемый паттерн без значимых исключений. «Единичный случай» не является правилом. Для «Расхождения» перечислены оба фактически используемых варианта; победитель не выбран.

| Проверка                                                                                              | Классификация                          | Примеры                                                                                                                                                                                                                                                                                                                                                                                        | Исключения / второй вариант                                                                                                                                                                                                                             | Уверенность |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Компонент обычно размещён в отдельной папке с PascalCase-именем; TSX и SCSS Module обычно соседствуют | Соглашение                             | `src/components/shared/Button/Button.tsx`, `src/components/shared/Field/Field.tsx`, `src/components/sections/Hero/Hero.tsx`                                                                                                                                                                                                                                                                    | `src/components/shared/SubmitButton/SubmitButton.tsx` без соседнего SCSS; `src/components/blocks/ProjectsSlider/ProjectsSlider.tsx` использует `Projects.module.scss`; `src/components/blocks/FooterForm/FieldError.tsx` делит SCSS формы               | Высокая     |
| React-компоненты преимущественно default-export функции; типы/утилиты часто named-export              | Соглашение                             | `src/components/shared/Button/Button.tsx`, `src/components/shared/Section/Section.tsx`, `src/components/admin/AdminMedia/AdminMedia.tsx`; типы экспортируются в `src/components/shared/Button/Button.tsx`, `src/lib/media/types.ts`, `src/components/blocks/GalleryBrowser/types.ts`                                                                                                           | Не найдено значимых исключений среди компонентов; структура экспорта утилит неодинакова                                                                                                                                                                 | Высокая     |
| Порядок импортов не фиксирован                                                                        | Расхождение                            | `src/components/layout/Header/Header.tsx`, `src/components/layout/Footer/Footer.tsx`, `src/components/sections/Hero/Hero.tsx`                                                                                                                                                                                                                                                                  | В разных файлах чередуются пакеты, алиасные импорты, относительные импорты и stylesheet; общего порядка нет                                                                                                                                             | Высокая     |
| Объявление пропсов не унифицировано                                                                   | Расхождение                            | Именованные `type` в `src/components/shared/Button/Button.tsx`, `src/components/blocks/GalleryBrowser/GalleryBrowser.tsx`; `interface` в `src/components/blocks/FooterForm/FooterForm.tsx`                                                                                                                                                                                                     | Inline-типы встречаются в `src/components/admin/DropOverlay/DropOverlay.tsx`, `src/components/layout/Header/Header.tsx`, `src/components/admin/AdminShell/AdminShell.tsx`                                                                               | Высокая     |
| Значения по умолчанию задаются разными способами и не везде                                           | Расхождение                            | Значения в параметрах функции: `src/components/shared/Section/Section.tsx`, `src/components/shared/Text/Text.tsx`, `src/components/shared/Skeleton/Skeleton.tsx`                                                                                                                                                                                                                               | Другие пропсы обязательны либо дефолт задействован через `??`, например `src/components/blocks/PriceTable/PriceTable.tsx`; единого шаблона нет                                                                                                          | Высокая     |
| Для объединения CSS-классов используется `cn`, но он не применяется последовательно                   | Расхождение                            | `src/components/shared/Button/Button.tsx`, `src/components/shared/Field/Field.tsx`, `src/components/shared/SkeletonImage/SkeletonImage.tsx`                                                                                                                                                                                                                                                    | Шаблонная строка используется в `src/components/layout/MobileMenu/MobileMenu.tsx`; прямое условное присваивание — в `src/components/layout/Header/Header.tsx`                                                                                           | Высокая     |
| Варианты ряда общих компонентов передаются через `data-*`                                             | Соглашение в пределах этих компонентов | `src/components/shared/Button/Button.tsx` + `src/components/shared/Button/Button.module.scss`; `src/components/shared/Section/Section.tsx` + `src/components/shared/Section/Section.module.scss`; `src/components/shared/Text/Text.tsx` + `src/components/shared/Text/Text.module.scss`; `src/components/shared/Skeleton/Skeleton.tsx` + `src/components/shared/Skeleton/Skeleton.module.scss` | Для локальных состояний применяются классы CSS Modules, например `src/components/shared/SkeletonImage/SkeletonImage.module.scss`; паттерн не охватывает все компоненты                                                                                  | Высокая     |
| SCSS получает Sass-модули автоматически из `next.config.ts`                                           | Соглашение конфигурации                | `next.config.ts`, `src/components/shared/Field/Field.module.scss`, `src/components/admin/MediaUploader/MediaUploader.module.scss`                                                                                                                                                                                                                                                              | Ручные импорты также есть в `src/styles/globals.scss`, `src/app/(site)/typography/page.module.scss`, `src/components/shared/Container/Container.module.scss`, `src/components/shared/Text/Text.module.scss`; причина частичного дублирования не указана | Высокая     |
| Server action файлы начинаются с `"use server"` и экспортируют async-функции                          | Соглашение                             | `src/app/admin/_actions/request-code.ts`, `src/app/admin/_actions/verify-code.ts`, `src/app/admin/_actions/upload.ts`, `src/app/admin/_actions/logout.ts`                                                                                                                                                                                                                                      | В просмотренных action-файлах исключений не найдено                                                                                                                                                                                                     | Высокая     |
| Формат результата server actions различается                                                          | Расхождение                            | Авторизация возвращает `AdminActionState` в `src/app/admin/_actions/request-code.ts` и `src/app/admin/_actions/verify-code.ts`; `startUpload` возвращает `StartResult` в `src/app/admin/_actions/upload.ts`                                                                                                                                                                                    | `completeUpload`, `abortUpload`, `logoutAction` и `retryConversion` возвращают `void`/не задают result type; общего результата для actions нет                                                                                                          | Высокая     |
| Тексты ошибок не централизованы целиком                                                               | Расхождение                            | Общие auth-сообщения в `src/lib/admin/auth/messages.ts`, обработка почты в `src/lib/admin/auth/mail-error.ts`                                                                                                                                                                                                                                                                                  | Строки ошибок upload action находятся в `src/app/admin/_actions/upload.ts`; сообщения клиентской загрузки есть в `src/components/admin/MediaUploader/lib/put-part.ts`                                                                                   | Высокая     |
| Комментарии в основном написаны по-русски и объясняют ограничения/поведение                           | Соглашение по наблюдаемым комментариям | `src/helpers/formatPhone.ts`, `src/lib/admin/challenge.ts`, `src/lib/media/multipart.ts`, `src/components/shared/Button/Button.tsx`                                                                                                                                                                                                                                                            | Комментарии есть не везде; отдельная обязательная языковая или документирующая конвенция не объявлена                                                                                                                                                   | Средняя     |
| Имена файлов компонентов и имена CSS Module не всегда совпадают                                       | Единичные случаи                       | —                                                                                                                                                                                                                                                                                                                                                                                              | `src/components/blocks/ProjectsSlider/ProjectsSlider.tsx` ↔ `Projects.module.scss`; отдельной пары CSS нет у `SubmitButton`                                                                                                                             | Высокая     |

## Расхождения с исходными предположениями задачи

- Route handlers не обнаружены: в отслеживаемом дереве нет `src/app/api/**`.
- S3 multipart, конвертация видео через ffmpeg и deployment workflow присутствуют в коде.
- Тестового набора и тестовой команды в `package.json` не обнаружено.
- CSS токены добавляются к SCSS через `additionalData`, но утверждение «в SCSS ручные импорты не пишутся» не полностью совпадает с текущими файлами: явные импорты тоже встречаются.
- Адрес manifest задан в metadata, но сам файл не отслеживается в репозитории.

## Ответы и открытые вопросы

Ответы на вопросы этапа 2:

- `FooterForm` описывается как не подключённая к отправке заявки форма.
- `README copy.md` удалён как устаревший дубликат.
- `docs/_analysis.md` остаётся в итоговом наборе документов.
- Для явных Sass imports фиксируется только наличие; причину не предполагаем.

Открытый вопрос: почему несколько SCSS-файлов повторно импортируют Sass-модули, которые также добавляет `additionalData`. Код и конфигурация причину не объясняют.
