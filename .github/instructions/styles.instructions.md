---
applyTo: "src/**/*.scss"
---

# SCSS

- Используй SCSS Modules рядом с компонентом. Глобальный файл приложения — `src/styles/globals.scss`.
- `next.config.ts` внедряет `variables`, `sizes` и `mixins` через `sassOptions.additionalData`. Не добавляй повторный `@use` для них в новые стили.
- Перед добавлением значения проверь токены в `src/styles/_variables.scss` и `src/styles/_sizes.scss`, а брейкпоинт или миксин — в `src/styles/_mixins.scss`.
- Всегда предпочитай существующий миксин медиазапросу. Добавляй прямой `@media` только если для нужного условия в `src/styles/_mixins.scss` нет подходящего миксина. Не дублируй существующий миксин под другим названием.
- Явные Sass imports встречаются в существующих файлах; их причину не предполагают и не размножают без необходимости.
- Для вариантов переиспользуемого компонента смотри `data-*` селекторы в `src/components/shared/Button/Button.module.scss` и `src/components/shared/Text/Text.module.scss`.
- Используй `@include reduced-motion` для анимаций, `@include hover`/`@include no-hover` для hover-состояний и `@include hover-focus` для hover вместе с focus-visible, по примеру `src/components/blocks/PartnersSlider/PartnersSlider.module.scss`.
- Подробный перечень токенов, сигнатур и примеров находится в [styling.md](../../docs/ai/styling.md).
