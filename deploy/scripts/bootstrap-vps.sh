#!/usr/bin/env bash
# Run from your computer: deploy/scripts/bootstrap-vps.sh <ssh host> <docker hub namespace>
# Creates /opt/nickkellyfitness and copies the operational files. Safe to rerun:
# existing secrets and data are never overwritten.
set -Eeuo pipefail
[[ $# -eq 2 && $2 =~ ^[a-z0-9]+$ ]] || { echo "usage: bootstrap-vps.sh <ssh-host> <namespace>" >&2; exit 2; }
HOST=$1 NS=$2
cd "$(dirname "$0")/.."
ssh "$HOST" 'set -e
  [ -d /opt/nickkellyfitness ] || sudo install -d -o "$(id -un)" -g "$(id -gn)" -m 755 /opt/nickkellyfitness
  cd /opt/nickkellyfitness && mkdir -p compose env data nginx scripts backups logs acme && chmod 700 env backups
  [ -d data/media ] || { mkdir -p data/media && sudo chown 10001:10001 data/media; }'
# Streamed over SSH: not every server offers the SFTP subsystem that scp needs.
COPYFILE_DISABLE=1 tar --no-xattrs -cf - compose/docker-compose.{prod,ai}.yml nginx/{http,tls}.conf nginx/mcp.conf.example \
    scripts/{deploy,rollback,ci-entry,backup,restore-test,install-nginx}.sh |
  ssh "$HOST" 'tar -xf - --no-same-owner -C /opt/nickkellyfitness'
ssh "$HOST" "NS=$NS bash -s" <<'REMOTE'
set -euo pipefail
cd /opt/nickkellyfitness
chmod 755 scripts/*.sh
umask 077
secret() { openssl rand -hex 32; }
[ -s env/deploy.env ] || printf 'DOCKERHUB_NAMESPACE=%s\n' "$NS" > env/deploy.env
[ -s env/postgres.env ] || printf 'POSTGRES_HOST=db\nPOSTGRES_DB=nickkellyfitness\nPOSTGRES_USER=nickkellyfitness\nPOSTGRES_PASSWORD=%s\n' "$(secret)" > env/postgres.env
if [ ! -s env/backend.env ] && [ ! -s env/frontend.env ]; then
  token=$(secret)
  printf 'DJANGO_SECRET_KEY=%s\nDJANGO_ALLOWED_HOSTS=api.nickkellyfitness.com,backend,localhost,127.0.0.1\nDJANGO_CSRF_TRUSTED_ORIGINS=https://api.nickkellyfitness.com\nLEAD_API_TOKEN=%s\n' "$(secret)" "$token" > env/backend.env
  printf 'LEAD_API_URL=http://backend:8000\nLEAD_API_TOKEN=%s\n' "$token" > env/frontend.env
fi
# dynamic-cms, added to servers set up before it (never overwrites a value that exists).
if ! grep -q '^REVALIDATE_SECRET=' env/backend.env; then
  rs=$(secret)
  printf 'REVALIDATE_SECRET=%s\nFRONTEND_REVALIDATE_URL=http://frontend:3000/api/revalidate,http://frontend-uk:3000/api/revalidate\nFRONTEND_URL=https://nickkellyfitness.com\nCMS_SITE_ORIGINS=https://nickkellyfitness.com,https://www.nickkellyfitness.com,https://nickkellyfitness.co.uk,https://www.nickkellyfitness.co.uk\nMCP_ENABLED=0\n' "$rs" >> env/backend.env
  grep -q '^REVALIDATE_SECRET=' env/frontend.env || printf 'REVALIDATE_SECRET=%s\n' "$rs" >> env/frontend.env
fi
line='17 3 * * * /opt/nickkellyfitness/scripts/backup.sh >> /opt/nickkellyfitness/logs/backup.log 2>&1'
current=$(crontab -l 2>/dev/null || true)
grep -qF "$line" <<<"$current" || printf '%s\n%s\n' "$current" "$line" | sed '/./,$!d' | crontab -
echo "bootstrap complete"
REMOTE
