#!/usr/bin/env bash
# Выполняется НА СЕРВЕРЕ: ssh deploy@host 'bash -s -- <sha>' < scripts/deploy-remote.sh
# Схема: распаковать новый релиз рядом -> поднять его на :3001 и проверить ->
# атомарно переключить симлинк и перезапустить pm2 -> проверить -> иначе откат на прошлый релиз.

# nvm подключаем ДО set -u (nvm.sh не дружит с nounset)
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

set -Eeuo pipefail

SHA="${1:?usage: deploy-remote.sh <sha: 40 или 64 hex>}"
[[ "$SHA" =~ ^([0-9a-f]{40}|[0-9a-f]{64})$ ]] || { echo "bad sha"; exit 2; }

APP="$HOME/proff-paint"                 # симлинк на текущий релиз
BASE="$HOME/proff-paint-releases"       # все релизы
SHARED="$HOME/proff-paint-shared"       # .env* и прочее, что не лежит в git
ARCHIVE="$HOME/incoming/$SHA.tgz"
REL="$BASE/$SHA"
PM2_NAME="proff-paint"
PORT=3000
SMOKE_PORT=3001
KEEP=5

log() { echo "[deploy $(date +%H:%M:%S)] $*"; }

# только один деплой одновременно
exec 9>"$HOME/.deploy.lock"
flock -n 9 || { log "другой деплой уже идёт"; exit 1; }

wait_http() { # wait_http <port> [seconds]
  local port="$1" n="${2:-40}"
  for ((i = 0; i < n; i++)); do
    curl -fsS -o /dev/null --max-time 3 "http://127.0.0.1:$port/" && return 0
    sleep 1
  done
  return 1
}

start_pm2() { # start_pm2 <release dir>
  pm2 delete "$PM2_NAME" >/dev/null 2>&1 || true
  pm2 start "$1/node_modules/next/dist/bin/next" --name "$PM2_NAME" --cwd "$1" \
    -- start -H 127.0.0.1 -p "$PORT"
}

PREV="$(readlink -f "$APP" 2>/dev/null || true)"
SMOKE_PID=""
trap '[ -n "$SMOKE_PID" ] && kill "$SMOKE_PID" 2>/dev/null || true' EXIT

# 1. Распаковка
[ -f "$ARCHIVE" ] || { log "нет архива $ARCHIVE"; exit 1; }
rm -rf "$REL"; mkdir -p "$REL"
tar xzf "$ARCHIVE" -C "$REL"
rm -f "$ARCHIVE"

# 2. Общие env-файлы
if [ -d "$SHARED" ]; then
  for f in "$SHARED"/.env*; do
    [ -e "$f" ] && ln -sf "$f" "$REL/$(basename "$f")"
  done
fi

# 3. Зависимости (как и раньше: devDependencies нужны для next.config.ts и т.п.)
cd "$REL"
log "pnpm install"
pnpm install --frozen-lockfile

# 4. Smoke-тест: новый билд должен подняться на :3001, пока прод работает на старом
log "smoke-тест на :$SMOKE_PORT"
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p "$SMOKE_PORT" >"$REL/smoke.log" 2>&1 &
SMOKE_PID=$!
if ! wait_http "$SMOKE_PORT" 40; then
  log "новый релиз не стартовал, прод не тронут. Лог:"
  tail -n 30 "$REL/smoke.log" || true
  kill "$SMOKE_PID" 2>/dev/null || true
  SMOKE_PID=""
  rm -rf "$REL"
  exit 1
fi
kill "$SMOKE_PID"; wait "$SMOKE_PID" 2>/dev/null || true; SMOKE_PID=""

# 5. Переключение
log "переключаю на $SHA"
ln -sfn "$REL" "$APP.new"
mv -Tf "$APP.new" "$APP"
start_pm2 "$REL"

# 6. Проверка боевого порта, при провале откат
if wait_http "$PORT" 40; then
  pm2 save >/dev/null
  log "OK: $SHA"
else
  log "ПРОВАЛ после переключения, откатываюсь на ${PREV:-<нет предыдущего>}"
  pm2 logs "$PM2_NAME" --lines 30 --nostream || true
  if [ -n "$PREV" ] && [ -d "$PREV" ]; then
    ln -sfn "$PREV" "$APP.new"
    mv -Tf "$APP.new" "$APP"
    start_pm2 "$PREV"
    wait_http "$PORT" 40 && log "откат выполнен, прод работает на $PREV" || log "ОТКАТ НЕ ПОМОГ, нужна ручная проверка"
    pm2 save >/dev/null || true
  fi
  exit 1
fi

# 7. Чистка старых релизов (текущий, предыдущий и legacy не трогаем)
CUR="$(readlink -f "$APP")"
ls -1dt "$BASE"/*/ 2>/dev/null | sed 's:/$::' | tail -n +$((KEEP + 1)) | while read -r d; do
  [ "$d" = "$CUR" ] || [ "$d" = "$PREV" ] || [ "$(basename "$d")" = "legacy" ] || rm -rf "$d"
done
log "готово"