# Карта файлов

Пути относительно корня. Для UI точные props, defaults, client status и ограничения смотри [components.md](./components.md). Для стилей — [styling.md](./styling.md).

## Корневые файлы

| Файл                                           | Назначение, exports и зависимости                                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `package.json`                                 | Версии, зависимости и scripts `dev`, `build`, `start`, `lint`, `format`, `format:check`; pnpm `12.6.0`             |
| `pnpm-lock.yaml`                               | Lockfile; не редактируй вручную                                                                                    |
| `pnpm-workspace.yaml`                          | Настройки allowBuilds pnpm                                                                                         |
| `next.config.ts`                               | `nextConfig`: Cache Components, partial prefetching, React Compiler, Sass injection, `next/image` allowlist/limits |
| `tsconfig.json`                                | Strict TypeScript; `@/*` → `src/*`; Next plugin                                                                    |
| `eslint.config.mjs`                            | Next vitals/TypeScript, consistent type imports, Prettier compatibility                                            |
| `.prettierrc.json`, `.prettierignore`          | Форматирование и исключения                                                                                        |
| `.gitignore`                                   | Игнорирует build/cache, dependencies и `.env*`; tracked `.env.example` остаётся шаблоном                           |
| `.env.example`                                 | Только шаблон env names/defaults; реальные значения не коммить                                                     |
| `.github/workflows/ci-cd.yml`                  | CI lint/typegen/tsc/build и deploy при push в `main`                                                               |
| `scripts/deploy-remote.sh`                     | Распаковка release, pnpm install, smoke check, pm2 switch, rollback при fail                                       |
| `README.md`                                    | Краткий старт и ссылки для разработчика                                                                            |
| `AGENTS.md`, `.github/copilot-instructions.md` | Точка входа для проектных AI инструкций                                                                            |
| `.github/instructions/*.instructions.md`       | Правила по типам изменяемых файлов                                                                                 |
| `docs/ai/`                                     | Архитектура, карта файлов, компоненты, стили, правила, рецепты и безопасность                                      |
| `docs/`                                        | Документация для разработчиков                                                                                     |

## Routes и actions

| Файл                                           | Назначение, exports и основные зависимости                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/app/layout.tsx`                           | Root layout и `metadata`; `next/font/google`, `globals.scss`                                                  |
| `src/app/(site)/layout.tsx`                    | `SiteLayout`; `Header`, `Footer`, `hasSession`, `Suspense`                                                    |
| `src/app/(site)/page.tsx`                      | `Home`; собирает главные sections, `ViewTransition`                                                           |
| `src/app/(site)/gallery/page.tsx`              | `Gallery`; `GalleryHero`, `PhotoGallery`, `ViewTransition`                                                    |
| `src/app/(site)/price/page.tsx`                | `Price`; price sections, `Faq`, `ViewTransition`                                                              |
| `src/app/(site)/typography/page.tsx`           | `TypographyPage`; dev-only `Text` showcase, `notFound()` в production                                         |
| `src/app/(site)/typography/page.module.scss`   | Стиль typography showcase                                                                                     |
| `src/app/admin/layout.tsx`                     | Admin metadata robots и `AdminLayout`; не требует сессию для login route                                      |
| `src/app/admin/error.tsx`                      | Client error boundary; рендерит `AdminError`                                                                  |
| `src/app/admin/login/page.tsx`                 | Metadata и `AdminLogin`                                                                                       |
| `src/app/admin/(panel)/layout.tsx`             | `AdminPanelLayout`; `AdminGate` вызывает `requireAdmin()` и рендерит `AdminShell` внутри Suspense             |
| `src/app/admin/(panel)/page.tsx`               | Admin landing page; `AdminMedia` внутри Suspense                                                              |
| `src/app/admin/_actions/cancel-login.ts`       | `cancelLoginAction`; очищает challenge cookie                                                                 |
| `src/app/admin/_actions/convert.ts`            | `retryConversion`; проверяет admin, Valibot key, enqueue, refresh                                             |
| `src/app/admin/_actions/delete-media.ts`       | `deleteMedia`; проверяет admin и Valibot, удаляет фото из S3 и инвалидирует кэш                               |
| `src/app/admin/_actions/save-section-media.ts` | `saveSectionMedia`; проверяет admin и Valibot, обновляет назначения и данные галереи в S3                     |
| `src/app/admin/_actions/logout.ts`             | `logoutAction`; очищает session и redirect login                                                              |
| `src/app/admin/_actions/request-code.ts`       | `requestCodeAction`; rate limit, password schema, mailer, challenge, masked email                             |
| `src/app/admin/_actions/upload.ts`             | `startUpload`, `signUploadPart`, `completeUpload`, `abortUpload`; admin check, S3 actions, cache invalidation |
| `src/app/admin/_actions/verify-code.ts`        | `verifyCodeAction`; rate limit, schema, challenge, set session, redirect                                      |
| `src/proxy.ts`                                 | Named `proxy` и `config`; ранняя проверка session cookie для `/admin`                                         |
| `src/app/api/**`                               | Отслеживаемых route handlers нет                                                                              |

## Config, data и helpers

| Файл                         | Назначение, exports и зависимости                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `src/config/routes.ts`       | `ROUTES`, `AppRoute`                                                                                                        |
| `src/config/site.ts`         | `siteConfig`; собирает контент из `src/data/site.ts`, ссылается на `ROUTES`                                                 |
| `src/data/site.ts`           | Навигация, контент секций, статические gallery/price items; exports типы `HeroLink`, `Partner`, `PriceRow`, `PriceCategory` |
| `src/helpers/cn.ts`          | `cn(...classes)`: соединяет строки и пропускает false/null/undefined                                                        |
| `src/helpers/formatPhone.ts` | `formatPhone(input, prev?)`; форматирует российский телефон                                                                 |
| `src/lib/typograf.ts`        | `t(text)` над экземпляром Typograf для `ru` и `en-US`                                                                       |

## Shared, layout и icons

| Файлы                                                                                                                             | Exports, назначение и зависимости                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/components/shared/Banner/Banner.tsx`, `Banner.module.scss`                                                                   | Default `Banner`, `BannerProps`; `Text`, `SkeletonImage`                                                                   |
| `src/components/shared/Button/Button.tsx`, `Button.module.scss`                                                                   | Default `Button`, exports `ButtonVariant`, `ButtonProps`; Next `Link`, `cn`; варианты и размеры стилизованы через `data-*` |
| `src/components/shared/Container/Container.tsx`, `Container.module.scss`                                                          | Default `Container`; native div props, `cn`; общая ширина/inline padding                                                   |
| `src/components/shared/Field/Field.tsx`, `Field.module.scss`, `FormControl.module.scss`                                           | Default `Field`; native input props, `useId`, `Text`; shared control styles and label/hint/error semantics                 |
| `src/components/shared/Section/Section.tsx`, `Section.module.scss`                                                                | Default `Section`; `Container`, `SectionHeading`; variant/spacing                                                          |
| `src/components/shared/SectionHeading/SectionHeading.tsx`, `SectionHeading.module.scss`                                           | Default `SectionHeading`; `Text`, `TextSize`                                                                               |
| `src/components/shared/Skeleton/Skeleton.tsx`, `Skeleton.module.scss`                                                             | Default `Skeleton`; style variables для размеров/тона/animation                                                            |
| `src/components/shared/SkeletonImage/SkeletonImage.tsx`, `SkeletonImage.module.scss`                                              | Client default `SkeletonImage`; Next `Image`, `Skeleton`, `cn`, loading/error state                                        |
| `src/components/shared/SubmitButton/SubmitButton.tsx`                                                                             | Client default `SubmitButton`; `useFormStatus`, `Button`, `ButtonVariant`; отдельного SCSS файла нет                       |
| `src/components/shared/Text/Text.tsx`, `Text.module.scss`                                                                         | Default `Text`; exports `TextSize`, generic `TextProps`; `cn`, `t`; size/weight/variant/leading                            |
| `src/components/shared/VideoPlayer/VideoPlayer.tsx`, `VideoPlayer.module.scss`                                                    | Client default `VideoPlayer`; HTML video, effect pause behavior                                                            |
| `src/components/layout/Header/Header.tsx`, `Header.module.scss`                                                                   | Client default `Header`; `siteConfig`, `ROUTES`, `MobileMenu`, `usePathname`, `Image`, `Text`                              |
| `src/components/layout/Footer/Footer.tsx`, `Footer.module.scss`                                                                   | Default `Footer`; `siteConfig.footer`, Next `Image`, `FooterForm`                                                          |
| `src/components/layout/MobileMenu/MobileMenu.tsx`, `MobileMenu.module.scss`                                                       | Client default `MobileMenu`; site nav, icons, focus/escape/scroll effects                                                  |
| `src/components/icons/ArrowLeft.tsx`, `ArrowRight.tsx`, `BurgerMenu.tsx`, `CloseIcon.tsx`, `Laptop.tsx`, `Roller.tsx`, `Tape.tsx` | Default SVG components; props из `src/components/icons/types.ts`                                                           |
| `src/components/icons/types.ts`                                                                                                   | `IconProps`: optional numeric `width` и `height`                                                                           |

## Sections и blocks

| Файлы                                                                                      | Exports, назначение и зависимости                                                                                  |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `src/components/sections/About/About.tsx`, `About.module.scss`                             | Default `About`; `siteConfig.about`, `AboutGallery`, `SectionHeading`, `Button`, `Text`                            |
| `src/components/sections/Amenities/Amenities.tsx`, `Amenities.module.scss`                 | Default `Amenities`; `siteConfig.amenities`, `Banner`, `Section`, route price CTA                                  |
| `src/components/sections/Faq/Faq.tsx`, `Faq.module.scss`                                   | Default `Faq`; `siteConfig.faq`, `<details>`, `Section`, `SectionHeading`, `Text`                                  |
| `src/components/sections/GalleryHero/GalleryHero.tsx`, `GalleryHero.module.scss`           | Default `GalleryHero`; config data, `AboutGallery`, CTA buttons                                                    |
| `src/components/sections/Hero/Hero.tsx`, `Hero.module.scss`                                | Default `Hero`; `siteConfig.hero`, Next `Image`, `Button`, `Text`                                                  |
| `src/components/sections/HowWeWork/HowWeWork.tsx`, `HowWeWork.module.scss`                 | Default `HowWeWork`; config heading и `HWSteps`                                                                    |
| `src/components/sections/Partners/Partners.tsx`                                            | Default `Partners`; `partners` из `src/data/site.ts`, `PartnersSlider`; собственного SCSS нет                      |
| `src/components/sections/PhotoGallery/PhotoGallery.tsx`                                    | Default `PhotoGallery`; `siteConfig.gallery`, `GalleryBrowser`; собственного SCSS нет                              |
| `src/components/sections/PriceFactors/PriceFactors.tsx`, `PriceFactors.module.scss`        | Default `PriceFactors`; `siteConfig.priceFactors`, `Section`, `Text`                                               |
| `src/components/sections/PriceHero/PriceHero.tsx`, `PriceHero.module.scss`                 | Default `PriceHero`; `siteConfig.priceHero`, `SkeletonImage`, CTA buttons                                          |
| `src/components/sections/PriceList/PriceList.tsx`, `PriceList.module.scss`                 | Default `PriceList`; `siteConfig.priceList`, `PriceTable`                                                          |
| `src/components/sections/Projects/Projects.tsx`, `Projects.module.scss`                    | Default `Projects`; `siteConfig.projects`, `ProjectsSlider`, gallery CTA                                           |
| `src/components/blocks/AboutGallery/AboutGallery.tsx`, `AboutGallery.module.scss`          | Client default `AboutGallery`; Swiper, coverflow, `SkeletonImage`, `cn`; loops slides and handles horizontal wheel |
| `src/components/blocks/FooterForm/FooterForm.tsx`, `FooterForm.module.scss`                | Client default `FooterForm`, re-export `FooterFormValues`; `useFooterForm`, schema, `FieldError`, `Button`         |
| `src/components/blocks/FooterForm/FooterForm.schema.ts`                                    | `MESSAGE_MAX`, `countChars`, `footerFormSchema`, `FooterFormValues`; Valibot                                       |
| `src/components/blocks/FooterForm/FooterForm.types.ts`                                     | `Field`, `Errors`, `Status`, `Formatter`                                                                           |
| `src/components/blocks/FooterForm/FooterForm.utils.ts`                                     | `EMPTY_VALUES`, `getErrors`, `validateField`, `getErrorId`, `focusField`; schema/helpers                           |
| `src/components/blocks/FooterForm/useFooterForm.ts`                                        | `useFooterForm`; validation, form values/status and optional callback                                              |
| `src/components/blocks/FooterForm/FieldError.tsx`                                          | Default `FieldError`; error text for footer form; reuses FooterForm SCSS                                           |
| `src/components/blocks/GalleryBrowser/GalleryBrowser.tsx`, `GalleryBrowser.module.scss`    | Client default `GalleryBrowser`; `GalleryCategory`/`GalleryItem`, filter state, `GalleryLightbox`, `Button`        |
| `src/components/blocks/GalleryBrowser/types.ts`                                            | `GalleryCategory`, `GalleryItem`; image/video discriminated shape                                                  |
| `src/components/blocks/GalleryLightbox/GalleryLightbox.tsx`, `GalleryLightbox.module.scss` | Client default `GalleryLightbox`; dialog, Swiper, keyboard, media and `VideoPlayer`                                |
| `src/components/blocks/HWSteps/HWSteps.tsx`, `HWSteps.module.scss`                         | Default `HWSteps`; local `Step`, icon list, `Text`                                                                 |
| `src/components/blocks/PartnersSlider/PartnersSlider.tsx`, `PartnersSlider.module.scss`    | Client default `PartnersSlider`; `Partner`, `SkeletonImage`, marquee                                               |
| `src/components/blocks/PriceTable/PriceTable.tsx`, `PriceTable.module.scss`                | Client default `PriceTable`; `PriceCategory`/`priceCategories`, keyboard tabs, table                               |
| `src/components/blocks/ProjectsSlider/ProjectsSlider.tsx`, `Projects.module.scss`          | Client default `ProjectsSlider`; local `Item`, Swiper, `SkeletonImage`, arrow controls                             |

## Admin components

| Файлы                                                                                                      | Exports, назначение и зависимости                                                                      |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/components/admin/AdminError/AdminError.tsx`, `AdminError.module.scss`                                 | Default `AdminError`; digest and retry UI; imported by client `src/app/admin/error.tsx`                |
| `src/components/admin/AdminHeader/AdminHeader.tsx`, `AdminHeader.module.scss`                              | Default `AdminHeader`; `logoutAction`, home link, `Container`, `Button`                                |
| `src/components/admin/AdminLogin/AdminLogin.tsx`, `AdminLogin.module.scss`                                 | Client default `AdminLogin`; manages password/code steps                                               |
| `src/components/admin/AdminLogin/CodeStep/CodeStep.tsx`                                                    | Client default `CodeStep`; `verifyCodeAction`, `cancelLoginAction`, `Field`, `SubmitButton`            |
| `src/components/admin/AdminLogin/LoginStep/LoginStep.tsx`, `LoginStep.module.scss`                         | Default `LoginStep`; shared title/description/action/body/error layout; imported by client steps       |
| `src/components/admin/AdminLogin/PasswordStep/PasswordStep.tsx`                                            | Client default `PasswordStep`; `requestCodeAction`, `useActionState`, `Field`, `SubmitButton`          |
| `src/components/admin/AdminMedia/AdminMedia.tsx`, `AdminMedia.module.scss`                                 | Async default `AdminMedia`; `requireAdmin`, `listMedia`, `listPending`, media widgets                  |
| `src/components/admin/AdminShell/AdminShell.tsx`, `AdminShell.module.scss`                                 | Default `AdminShell`; `AdminHeader`, children                                                          |
| `src/components/admin/DropOverlay/DropOverlay.tsx`, `DropOverlay.module.scss`                              | Default `DropOverlay`; `busy` overlay; imported by client uploader                                     |
| `src/components/admin/MediaCard/MediaCard.tsx`, `MediaCard.module.scss`                                    | Default `MediaCard`; `MediaItem`, `SkeletonImage` for images, `<video>` for video                      |
| `src/components/admin/MediaGrid/MediaGrid.tsx`, `MediaGrid.module.scss`                                    | Default `MediaGrid`; `MediaItem[]`, `MediaCard`                                                        |
| `src/components/admin/MediaSectionManager/MediaSectionManager.tsx`, `MediaSectionManager.module.scss`      | Client section-based media picker; gallery title, description and category fields                      |
| `src/components/admin/MediaSectionManager/MediaSectionPanel/MediaSectionPanel.tsx`, `.module.scss`         | Current section assignments, empty state, on-demand picker and save feedback                           |
| `src/components/admin/MediaSectionManager/MediaPicker/MediaPicker.tsx`, `.module.scss`                     | Lists photos or gallery videos only after the user requests adding media                               |
| `src/components/admin/MediaSectionManager/SectionPhoto/SectionPhoto.tsx`, `.module.scss`                   | Selected media with remove action and gallery metadata fields                                          |
| `src/components/admin/MediaSectionManager/GalleryMetadataFields/GalleryMetadataFields.tsx`, `.module.scss` | Gallery title, description and category controls styled to match shared `Field`                        |
| `src/components/admin/MediaSectionManager/MediaThumbnail/MediaThumbnail.tsx`, `.module.scss`               | Aspect-ratio thumbnail using `SkeletonImage` for photos and native video controls for video            |
| `src/components/admin/MediaUploader/MediaUploader.tsx`, `MediaUploader.module.scss`                        | Client default `MediaUploader`; `ACCEPT`, `useFileDrop`, `useMediaUpload`, `DropOverlay`, `UploadList` |
| `src/components/admin/MediaUploader/lib/put-part.ts`                                                       | `putPart`; XHR PUT with upload progress and retries                                                    |
| `src/components/admin/MediaUploader/lib/upload-file.ts`                                                    | `uploadFile`; start/sign/complete/abort server actions and `putPart`                                   |
| `src/components/admin/MediaUploader/lib/useFileDrop.ts`                                                    | `useFileDrop`; window drag events with abortable listeners                                             |
| `src/components/admin/MediaUploader/lib/useMediaUpload.ts`                                                 | `useMediaUpload`, `Upload`; sequential queue and progress/error state                                  |
| `src/components/admin/PendingVideos/AutoRefresh.tsx`                                                       | Client default `AutoRefresh`; `router.refresh()` timer                                                 |
| `src/components/admin/PendingVideos/PendingVideos.tsx`, `PendingVideos.module.scss`                        | Default `PendingVideos`; `PendingVideo`, retry action, `AutoRefresh`                                   |
| `src/components/admin/UploadList/UploadList.tsx`, `UploadList.module.scss`                                 | Default `UploadList`; `Upload[]`; client graph via `MediaUploader`                                     |

## Server libraries

### Admin auth

| Файл                                  | Exports и зависимости                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `src/lib/admin/auth/action-result.ts` | `fail`, `failField`, `parseForm`; Valibot flattening, `AdminActionState`; `server-only`                                              |
| `src/lib/admin/auth/constants.ts`     | `RATE_LIMIT_WINDOW_MS`, `HOUR_MS`                                                                                                    |
| `src/lib/admin/auth/guards.ts`        | `checkLimits`, `loadEnv`; `hit`, `getAdminEnv`, auth messages; `server-only`                                                         |
| `src/lib/admin/auth/mail-error.ts`    | `mailErrorMessage`, `describeMailError`; safe UI message and selected logged fields; `server-only`                                   |
| `src/lib/admin/auth/messages.ts`      | `ADMIN_MESSAGES`; shared auth copy                                                                                                   |
| `src/lib/admin/challenge.ts`          | Challenge cookie/state, `createChallenge`, `storeChallenge`, `clearChallenge`, `checkChallenge`; crypto, env, cookies; `server-only` |
| `src/lib/admin/cookie-options.ts`     | `cookieOptions(maxAge, path?)`; cookie security attributes                                                                           |
| `src/lib/admin/crypto.ts`             | `safeEqual`, `hashCode`, `encodeToken`, `decodeToken`; Node crypto; `server-only`                                                    |
| `src/lib/admin/env.ts`                | `AdminEnvError`, `AdminEnv`, `getAdminEnv`; Valibot schema, lazy env cache; `server-only`                                            |
| `src/lib/admin/mailer.ts`             | `sendLoginCode`; Nodemailer transport cached in `globalThis`; `server-only`                                                          |
| `src/lib/admin/mask-email.ts`         | `maskEmail`; pure masking helper                                                                                                     |
| `src/lib/admin/rate-limit.ts`         | `hit`; process-local bucket map and pruning; `server-only`                                                                           |
| `src/lib/admin/request.ts`            | `getClientIp`; `headers()`; `server-only`                                                                                            |
| `src/lib/admin/schemas.ts`            | `PasswordSchema`, `CodeSchema`; Valibot                                                                                              |
| `src/lib/admin/session-token.ts`      | `SESSION_COOKIE`, `createSessionToken`, `verifySessionToken`; HMAC helpers and env; `server-only`                                    |
| `src/lib/admin/session.ts`            | `setSession`, `clearSession`, `hasSession`, `requireAdmin`; cookies, `io()`, redirect; `server-only`                                 |
| `src/lib/admin/types.ts`              | `AdminActionState`                                                                                                                   |

### Media

| Файл                             | Exports и зависимости                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------- |
| `src/lib/media/constants.ts`     | Cache tag, media section IDs/labels/capacities, image/video extensions, prefixes, `ACCEPT`  |
| `src/lib/media/convert-video.ts` | `convertVideo`; child process `nice`/`ffmpeg`, S3 download/upload/delete, temp directory    |
| `src/lib/media/env.ts`           | `getS3Env`; Valibot validation for S3 env names                                             |
| `src/lib/media/get-media.ts`     | `getMedia`, `getMediaForSection`; `use cache`, `cacheTag`, `cacheLife("hours")`             |
| `src/lib/media/list-media.ts`    | `listObjects`, `listMedia`; S3 pagination, placement tags and object URLs                   |
| `src/lib/media/multipart.ts`     | `startMultipart`, `signPart`, `completeMultipart`, `abortMultipart`; S3 multipart APIs      |
| `src/lib/media/placement.ts`     | `getMediaPlacement`, `updateMediaSections`; reads/writes section and gallery S3 tags        |
| `src/lib/media/queue.ts`         | `enqueueConversion`, `listPending`; process-local serialized queue and status map           |
| `src/lib/media/s3.ts`            | `getS3`; lazily cached `S3Client` and `getS3Env`                                            |
| `src/lib/media/schemas.ts`       | `fileSchema`, `uploadRefSchema`, `partSchema`, `incomingKeySchema`; Valibot key constraints |
| `src/lib/media/types.ts`         | `MediaKind`, `MediaItem`, `MediaSection`, `ConvertStatus`, `PendingVideo`, `StartResult`    |

## Styles, public assets и прочее

- `src/styles/_variables.scss` — color tokens; `src/styles/_sizes.scss` — fluid sizes/gaps/type weights/radii; `src/styles/_mixins.scss` — breakpoints, media/container/hover/focus/reduced-motion; `src/styles/globals.scss` — reset and global effects.
- У каждой пары component stylesheet из таблиц выше — локальные стили соответствующего компонента. Имена исключений перечислены в [patterns.md](./patterns.md).
- `public/hero.png`, `public/footer.jpg`, `public/logo-removebg.png` — главные изображения сайта.
- `public/about/about-1.png`–`about-3.png`, `public/amenity/amenity-1.png`–`amenity-5.png`, `public/projects/project-1.png`–`project-5.png`, `public/brands/brand-*.png` — изображения данных из `src/data/site.ts`.
- `public/gallery/video/video-1.mp4` и `video-1.webm` — статические видео для примера в gallery data.
- `public/favicon/` содержит favicon PNG/ICO/SVG; `site.webmanifest` в каталоге не найден, хотя он указан в metadata.
- `next-env.d.ts` и `*.tsbuildinfo` — сгенерированные артефакты, не редактируй вручную.
