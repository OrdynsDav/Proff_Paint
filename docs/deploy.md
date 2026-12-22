# Деплой

## Как проходит выкладка

`.github/workflows/ci-cd.yml` запускается на Pull Request в `main` и push в `main`.

- Check job выполняет `pnpm lint`, `pnpm exec next typegen`, `pnpm exec tsc --noEmit`.
- Build job выполняет `pnpm build`. На Pull Request он использует статические медиа из репозитория без доступа к S3; на push в `main` читает production-медиа из S3, упаковывает release archive и сохраняет artifact на 7 дней.
- Deploy job запускается только после успешных check/build на push в `main`.
- Workflow передаёт архив серверу через SSH и запускает `scripts/deploy-remote.sh`.
- После переключения workflow проверяет production HTTP response.
- Отдельных тестовых jobs нет.

GitHub environment использует secrets с именами `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_HOST`, `DEPLOY_USER`. В документацию добавляй только имена, не значения.

## Серверный deploy script

`scripts/deploy-remote.sh` выполняет эти шаги:

1. Проверяет release id и блокирует параллельный deploy.
2. Распаковывает новый release в отдельный каталог.
3. Подключает shared `.env*` файлы к release.
4. Запускает `pnpm install --frozen-lockfile`.
5. Поднимает новый build на smoke port и проверяет его до остановки текущего приложения.
6. Переключает symlink и запускает Next через pm2 на локальном loopback interface и production port.
7. Проверяет production port. При неудаче возвращает symlink и pm2 к предыдущему release.
8. После успеха чистит старые release directories, оставляя текущий и предыдущий.

В workflow Node.js задан как `26`; пакетный менеджер — pnpm `12.6.0`. Runtime script ожидает доступные на сервере `pnpm`, `pm2`, `curl`, `flock`, `nice` и `ffmpeg`. Скрипт не устанавливает системные бинарники.

## Откат и диагностика

- Если smoke test нового release не проходит, активный release не переключается.
- Если health check после переключения не проходит, script пытается вернуть предыдущий release и перезапускает pm2.
- Код содержит только автоматический rollback во время deploy. Отдельной команды ручного rollback в репозитории нет; не копируй команду переключения symlink наугад.
- Посмотри статус процесса: `pm2 status`.
- Посмотри последние логи: `pm2 logs proff-paint --lines 30`.
- Проверь доступность локального Next process на production port и результаты GitHub Actions.
- Проверь наличие runtime env и зависимости `ffmpeg`/`nice`, если падает только обработка видео.

Workflow не содержит nginx-конфигурации. Next process привязан к localhost; состояние nginx и проксирования нужно проверять в конфигурации сервера, которой в репозитории нет.

## Ограничения

- Очередь видео и login rate limits хранятся в памяти одного процесса.
- Release package создаётся на CI; deploy script устанавливает зависимости, но не запускает production build на сервере.
- Автоматический rollback не помогает, если предыдущего release нет или серверная среда недоступна.
