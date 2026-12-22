# SCSS и design tokens

## Подключение

`next.config.ts` задаёт Sass `loadPaths: ["src/styles"]` и добавляет в каждый SCSS файл:

```scss
@use "variables" as *;
@use "sizes" as *;
@use "mixins" as *;
```

Для нового Module не повторяй эти три импорта. В репозитории есть явные импорты в `src/styles/globals.scss`, `src/app/(site)/typography/page.module.scss`, `src/components/shared/Container/Container.module.scss` и `src/components/shared/Text/Text.module.scss`; причина исключений неизвестна.

Глобальные правила лежат в `src/styles/globals.scss`. Компонентные правила размещай в `Имя.module.scss`, импортируй рядом с компонентом как `styles` и задавай классы из этого модуля.

## Цвета из `_variables.scss`

| Токен                    | Значение             |
| ------------------------ | -------------------- |
| `$color-primary`         | `#f2a531`            |
| `$color-primary-hover`   | `#dd9220`            |
| `$color-dark`            | `#1a1f25`            |
| `$color-white`           | `#ffffff`            |
| `$color-text-on-light`   | `#1a1f25`            |
| `$color-text-muted`      | `#515256`            |
| `$color-text-on-dark`    | `#ffffff`            |
| `$color-text-on-primary` | `#1a1f25`            |
| `$color-border`          | `#e6e8eb`            |
| `$color-overlay`         | `rgba(0, 0, 0, 0.7)` |
| `$color-error`           | `#d93025`            |
| `$color-success`         | `#1e8e3e`            |

## Размеры из `_sizes.scss`

### Fluid typography

Функция имеет сигнатуру `fluid($min, $max, $from: 22.5, $to: 90, $unit: vw)`. Аргументы размера — `rem`; диапазон по умолчанию соответствует viewport `22.5rem`–`90rem`. Для container units в проекте заданы отдельные `$text-*-cq`.

| Размер | Viewport: token и границы     | Container: token и границы       |
| ------ | ----------------------------- | -------------------------------- |
| xs     | `$text-xs`: `0.75`–`0.875rem` | `$text-xs-cq`: `0.75`–`0.875rem` |
| sm     | `$text-sm`: `0.875`–`1rem`    | `$text-sm-cq`: `0.875`–`1rem`    |
| base   | `$text-base`: `1`–`1.125rem`  | `$text-base-cq`: `1`–`1.125rem`  |
| lg     | `$text-lg`: `1.25`–`1.75rem`  | `$text-lg-cq`: `1.25`–`1.75rem`  |
| xl     | `$text-xl`: `1.5`–`2.5rem`    | `$text-xl-cq`: `1.5`–`2.5rem`    |
| 2xl    | `$text-2xl`: `2`–`3.5rem`     | `$text-2xl-cq`: `2`–`3.5rem`     |
| 3xl    | `$text-3xl`: `2.5`–`5rem`     | `$text-3xl-cq`: `2.5`–`4.5rem`   |

Viewport tokens используют `vw`; `-cq` tokens используют `cqi`, диапазон контейнера `20rem`–`75rem`.

### Межстрочный интервал и насыщенность

- `$leading-tight: 1.2`, `$leading-normal: 1.5`, `$leading-relaxed: 1.75`.
- `$font-weight-normal: 400`, `$font-weight-medium: 500`, `$font-weight-semibold: 600`, `$font-weight-bold: 700`.

### Gap tokens

Viewport значения:

| Токен      | Значение                                        |
| ---------- | ----------------------------------------------- |
| `$gap-3xs` | `clamp(0.25rem, 0.229rem + 0.104vw, 0.3125rem)` |
| `$gap-2xs` | `clamp(0.5rem, 0.479rem + 0.104vw, 0.5625rem)`  |
| `$gap-xs`  | `clamp(0.75rem, 0.708rem + 0.208vw, 0.875rem)`  |
| `$gap-sm`  | `clamp(1rem, 0.917rem + 0.417vw, 1.25rem)`      |
| `$gap-md`  | `clamp(1.5rem, 1.375rem + 0.625vw, 1.875rem)`   |
| `$gap-lg`  | `clamp(2rem, 1.75rem + 1.25vw, 2.75rem)`        |
| `$gap-xl`  | `clamp(3rem, 2.5rem + 2.5vw, 4.5rem)`           |
| `$gap-2xl` | `clamp(4rem, 3.25rem + 3.75vw, 6.25rem)`        |

Container значения используют `cqi`:

| Токен         | Значение                                       |
| ------------- | ---------------------------------------------- |
| `$gap-3xs-cq` | `clamp(0.25rem, 0.229rem + 0.4cqi, 0.3125rem)` |
| `$gap-2xs-cq` | `clamp(0.5rem, 0.479rem + 0.4cqi, 0.5625rem)`  |
| `$gap-xs-cq`  | `clamp(0.75rem, 0.708rem + 0.5cqi, 0.875rem)`  |
| `$gap-sm-cq`  | `clamp(1rem, 0.917rem + 0.6cqi, 1.25rem)`      |
| `$gap-md-cq`  | `clamp(1.5rem, 1.375rem + 0.7cqi, 1.875rem)`   |
| `$gap-lg-cq`  | `clamp(2rem, 1.75rem + 1.25cqi, 2.75rem)`      |
| `$gap-xl-cq`  | `clamp(3rem, 2.5rem + 2.5cqi, 4.5rem)`         |
| `$gap-2xl-cq` | `clamp(4rem, 3.25rem + 3.75cqi, 6.25rem)`      |

Другие токены: `$radius-sm: 0.25rem`, `$radius-md: 0.5rem`, `$radius-lg: 1rem`, `$container-padding-inline: clamp(0.75rem, 1rem + 1.25cqi, 4rem)`.

## Breakpoints и миксины

`src/styles/_mixins.scss` объявляет `$breakpoints`: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `xxl: 1536px`. Числовые значения также принимаются.

Всегда сначала используй подходящий миксин из `src/styles/_mixins.scss` для viewport, container, reduced-motion, hover или focus. Прямой медиазапрос `@media` допускается только тогда, когда в `_mixins.scss` нет нужного миксина для требуемого условия.

- `@include up($bp)` — viewport от breakpoint включительно.
- `@include down($bp)` — viewport строго меньше breakpoint.
- `@include between($from, $to)` — от нижней границы включительно до верхней не включая.
- `@include cq-up($bp)` — container от breakpoint включительно.
- `@include cq-down($bp)` — container ниже breakpoint.
- `@include reduced-motion` — `prefers-reduced-motion: reduce`.
- `@include hover` — только устройство с hover и точным указателем.
- `@include no-hover` — устройства без hover.
- `@include hover-focus` — hover и `:focus-visible`.
- `@include focus` — `:focus` и `:focus-visible`.

У `cq-*` родитель должен иметь `container-type: inline-size`. Реальный пример — `src/components/blocks/GalleryBrowser/GalleryBrowser.module.scss`; viewport пример — `src/components/layout/MobileMenu/MobileMenu.module.scss`.

## Варианты через `data-*`

Используй этот подход для похожих состояний общего компонента, как в существующих файлах:

- `Button`: `data-variant`, `data-size`, `data-rounded`, `data-full`.
- `Text`: `data-size`, `data-fluid`, `data-weight`, `data-variant`, `data-leading`, `data-lines` for line clamping.
- `Section`: `data-variant`, `data-spacing`.
- `Skeleton`: `data-variant`, `data-animation`, `data-tone`, `data-rounded`.
- `SkeletonImage`: `data-status`.

Селекторы и точные доступные значения смотри в парах `*.tsx`/`*.module.scss`. Не вводи значения вне TypeScript union-компонента.

## Шрифты и глобальный стиль

`src/app/layout.tsx` подключает `Syncopate` и `Montserrat` через `next/font/google` и задаёт CSS variables. `src/styles/globals.scss` задаёт базовый reset, `font-family`, view transitions и reduced-motion overrides.
