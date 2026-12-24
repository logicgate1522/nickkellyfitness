#!/usr/bin/env bash
# Restore the newest backup into a throwaway database. The live database is not touched.
set -Eeuo pipefail
ROOT=/opt/nickkellyfitness
NAME=nickkellyfitness-restore-test
DUMP=$(ls -1t "$ROOT"/backups/db-*.dump | head -1)
trap 'docker rm -f "$NAME" >/dev/null 2>&1 || true' EXIT
docker run -d --name "$NAME" --network none --tmpfs /var/lib/postgresql/data -e POSTGRES_PASSWORD=restore-test postgres:16-alpine >/dev/null
# The image restarts the server once during initialisation; wait for the TCP listener.
for _ in $(seq 60); do docker exec "$NAME" pg_isready -q -h 127.0.0.1 -U postgres && break; sleep 1; done
docker exec -i "$NAME" pg_restore --no-owner -U postgres -d postgres --exit-on-error < "$DUMP"
echo "restored $(basename "$DUMP"): $(docker exec "$NAME" psql -U postgres -tAc 'select count(*) from enquiries_enquiry') enquiries"
