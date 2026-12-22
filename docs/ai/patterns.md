# Соглашения и анти-примеры

Документ фиксирует повторяющиеся практики и явные различия. При расхождении копируй ближайший рабочий аналог; не стандартизируй соседние файлы без задачи на рефакторинг.

## Компонент и экспорт

Обычно размещай компонент в PascalCase-папке и экспортируй его default function. Типы и helpers экспортируй отдельно только когда они нужны другому модулю. Примеры: `src/components/shared/Field/Field.tsx`, `src/components/shared/Section/Section.tsx`, `src/components/admin/MediaGrid/MediaGrid.tsx`.

```tsx
export default function MediaGrid({ title, items }: Props) {
  // ...
}
```

Не добавляй barrel export только ради единого стиля: `src/components` использует прямые импорты файлов.

Именование пары SCSS не абсолютно единообразно: `src/components/blocks/ProjectsSlider/ProjectsSlider.tsx` подключает `Projects.module.scss`; `src/components/shared/SubmitButton/SubmitButton.tsx` не имеет локального stylesheet. Сверяйся с [components.md](./components.md).

## Импорты, типы props и defaults

Общего порядка импортов, единого способа объявить props или одну стратегию defaults в исходниках нет. Встречаются `type`, `interface`, inline type; default значения в параметрах, `??` и отсутствие defaults. Смотри `src/components/shared/Button/Button.tsx`, `src/components/blocks/FooterForm/FooterForm.tsx`, `src/components/layout/Header/Header.tsx` и копируй ближайший аналог. Не переписывай существующие компоненты ради выбранного формата.

Не делай так: не утверждай, что импортный порядок или `type` против `interface` — правило проекта, и не меняй API компонента ради унификации.

## Объединение классов

`src/helpers/cn.ts` существует и используется, например, в `src/components/shared/Button/Button.tsx`, `src/components/shared/Field/Field.tsx` и `src/components/shared/SkeletonImage/SkeletonImage.tsx`. Рядом встречаются шаблонные строки и условные классы (`src/components/layout/MobileMenu/MobileMenu.tsx`, `src/components/layout/Header/Header.tsx`). Следуй паттерну целевого компонента.

```tsx
className={cn(styles.container, className)}
```

Не так: не вводи новый helper для объединения классов и не переписывай не связанные компоненты на один стиль.

## Варианты и состояния

Для общих компонентных вариантов используй `data-*` там, где компонент уже имеет union вариантов и SCSS selectors. Смотри `Button`, `Section`, `Text`, `Skeleton` в `src/components/shared/`.

```tsx
<section data-variant={variant} data-spacing={spacing} />
```

Не так: не создавай отдельный ручной класс для каждого общего варианта, если компонент уже строит варианты из `data-*`. Для локального состояния CSS Modules-класс уместен: пример — `data-status` у wrapper в `SkeletonImage`.

## Стили

Клади stylesheet рядом с компонентом и используй Sass tokens из `src/styles/_variables.scss`, `src/styles/_sizes.scss`, `src/styles/_mixins.scss`. `next.config.ts` уже добавляет эти модули через `additionalData`.

Для адаптивности и других media conditions сначала применяй существующий миксин. Прямой `@media` используй только при отсутствии подходящего миксина.

```scss
.root {
  display: grid;
  gap: $gap-sm;
}
```

Не так: не добавляй второй `@use "variables" as *`/`sizes`/`mixins` в новый stylesheet без конкретной необходимости. Текущие явные импорты — факт существующего кода, а не объяснённое исключение.

## Client boundary

Оставляй компонент серверным по умолчанию. Добавляй `"use client"` при state/effects, browser API или client-only hooks. Примеры: серверная секция `src/components/sections/PhotoGallery/PhotoGallery.tsx` передаёт props в клиентский `src/components/blocks/GalleryBrowser/GalleryBrowser.tsx`; `src/components/shared/VideoPlayer/VideoPlayer.tsx` нужен `useEffect`.

```tsx
"use client";

import { useState } from "react";
```

Не так: не помечай всю страницу/секцию client-компонентом, если интерактивен только один дочерний блок.

## Формы и валидация

Валидируй недоверенные данные до побочных эффектов. Для login actions используй `parseForm()` и schema; для upload/conversion actions — `v.safeParse()`/`v.parse()`. Примеры: `src/app/admin/_actions/request-code.ts`, `src/app/admin/_actions/verify-code.ts`, `src/app/admin/_actions/upload.ts`.

```ts
const form = parseForm(PasswordSchema, formData);
if (!form.success) return form.state;
```

Не так: не читай `formData.get()` как проверенное значение и не логируй `ValiError` целиком — issue может содержать input.

У формы с полями свяжи label и ошибку с input. `src/components/shared/Field/Field.tsx` создаёт id через `useId`, задаёт `aria-invalid`, `aria-describedby` и `role="alert"`. Смотри также `src/components/blocks/FooterForm/FooterForm.tsx`.

## Server actions и результат

Каждый action file начинается с `"use server"` и экспортирует async-функции. Внутри защищённого действия повторно вызывай `requireAdmin()`. Примеры: `src/app/admin/_actions/upload.ts`, `src/app/admin/_actions/convert.ts`.

Единого result envelope нет: auth actions используют `AdminActionState`, `startUpload` использует `StartResult`, другие actions могут возвращать `void`. Выбирай по call site, не переписывай существующий контракт.

Не так: не полагайся только на `proxy.ts` или layout для защиты action; клиент может вызвать action напрямую. Не помещай `redirect()` внутрь `try/catch`; пример — `src/app/admin/_actions/verify-code.ts`.

## Ошибки

Auth UI messages размещай в `src/lib/admin/auth/messages.ts`; транспортные SMTP hints — в `src/lib/admin/auth/mail-error.ts`. Для остальных ошибок сначала проверь существующий result type и call site: строки в upload flow пока не централизованы.

Не возвращай секреты, env values, provider response или stack trace. Не утверждай, что все ошибки уже обрабатываются одинаково: `src/app/admin/_actions/upload.ts` и `src/lib/media/queue.ts` логируют исходный `error`.

## Контент, маршруты и данные

Меняй статический текст/цены/списки в `src/data/site.ts`, конфигурацию композиции — в `src/config/site.ts`, именованные маршруты — в `src/config/routes.ts`. Примеры использования — `src/components/sections/PriceList/PriceList.tsx` и `src/components/sections/Projects/Projects.tsx`.

Не так: не записывай контент в клиентский state или компонент, если он относится к существующим статическим массивам. Для секционных медиа используй `getMediaForSection()` и существующие placements; не создавай параллельный способ чтения назначений из S3.

## Комментарии

Комментарии в текущем коде в основном русские и объясняют нетривиальное поведение (`src/helpers/formatPhone.ts`, `src/lib/media/multipart.ts`, `src/lib/admin/challenge.ts`). Добавляй комментарий только для причины/ограничения, которое не очевидно из кода; язык отдельной конфигурацией не enforced.
