#!/usr/bin/env bash
# Deploy the given image tags: deploy.sh <frontend commit sha> <backend commit sha>
set -Eeuo pipefail
ROOT=/opt/nickkellyfitness
TAGS=$ROOT/compose/image-tags.env
NEW=$ROOT/compose/image-tags.next.env

[[ $# -eq 2 && $1 =~ ^[0-9a-f]{40}$ && $2 =~ ^[0-9a-f]{40}$ ]] || { echo "usage: deploy.sh <frontend-sha> <backend-sha>" >&2; exit 2; }
exec 9>"$ROOT/deploy.lock"
flock -w 600 9 || { echo "another deployment is still running" >&2; exit 1; }

NS=$(sed -n 's/^DOCKERHUB_NAMESPACE=//p' "$ROOT/env/deploy.env")
[[ -n $NS ]] || { echo "DOCKERHUB_NAMESPACE is not set" >&2; exit 1; }
for f in backend.env frontend.env postgres.env; do [[ -s $ROOT/env/$f ]] || { echo "missing env/$f" >&2; exit 1; }; done
(( $(df --output=avail -k "$ROOT" | tail -1) > 3000000 )) || { echo "less than 3 GB of disk free" >&2; exit 1; }

printf 'FRONTEND_IMAGE=%s/nickkellyfitness-frontend:%s\nBACKEND_IMAGE=%s/nickkellyfitness-backend:%s\n' "$NS" "$1" "$NS" "$2" > "$NEW"
dc() { docker compose -p nickkellyfitness --env-file "$ENVFILE" -f "$ROOT/compose/docker-compose.prod.yml" "$@"; }
ENVFILE=$NEW
dc config -q
while IFS='=' read -r _ image; do
  docker image inspect "$image" >/dev/null 2>&1 || docker pull -q "$image"
done < "$NEW"

healthy() {
  curl -fsS -m 10 -o /dev/null http://127.0.0.1:8040/health/ready/ &&
  curl -fsS -m 10 -o /dev/null http://127.0.0.1:3040/ &&
  curl -fsS -m 10 -o /dev/null http://127.0.0.1:3041/
}
rollback() {
  trap - ERR
  echo "deployment failed" >&2
  dc logs --tail 40 backend frontend frontend-uk >&2 || true
  if [[ -s $TAGS ]]; then
    ENVFILE=$TAGS
    # Application only. The database is never restored automatically.
    if dc up -d --wait --wait-timeout 120 backend frontend frontend-uk tracking-worker ai-worker && healthy; then
      echo "rolled back to the previous images" >&2
    else
      echo "ROLLBACK FAILED, manual recovery needed" >&2
    fi
  fi
  exit 1
}
trap rollback ERR

dc up -d --wait --wait-timeout 120 db
# Back up before migrations once there is a release to protect.
[[ ! -s $TAGS ]] || "$ROOT/scripts/backup.sh"
dc run --rm --no-deps -T backend python manage.py migrate --noinput </dev/null
# The CMS's shared cache (throttle counts, resolver caches) lives in the database. Safe to repeat.
dc run --rm --no-deps -T backend python manage.py createcachetable </dev/null
dc up -d --wait --wait-timeout 180 backend frontend frontend-uk
dc up -d tracking-worker ai-worker
healthy

[[ ! -s $TAGS ]] || cmp -s "$TAGS" "$NEW" || cp "$TAGS" "$ROOT/compose/image-tags.prev.env"
mv "$NEW" "$TAGS"
echo "$(date -u +%FT%TZ) frontend=$1 backend=$2 healthy" >> "$ROOT/logs/releases.log"
echo "deployed and healthy"
