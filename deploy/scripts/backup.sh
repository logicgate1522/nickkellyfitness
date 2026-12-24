#!/usr/bin/env bash
# Dump the enquiries database, check the dump is readable, keep 30 days.
set -Eeuo pipefail
ROOT=/opt/nickkellyfitness
umask 077
OUT=$ROOT/backups/db-$(date -u +%Y%m%dT%H%M%SZ).dump
C=$(docker ps -q -f label=com.docker.compose.project=nickkellyfitness -f label=com.docker.compose.service=db)
[[ -n $C ]] || { echo "database container is not running" >&2; exit 1; }
docker exec "$C" sh -c 'pg_dump -Fc -U "$POSTGRES_USER" "$POSTGRES_DB"' > "$OUT.tmp"
docker exec -i "$C" pg_restore --list < "$OUT.tmp" >/dev/null
mv "$OUT.tmp" "$OUT"
find "$ROOT/backups" -name 'db-*.dump' -mtime +30 -delete
echo "backup written: $OUT"
