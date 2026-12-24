#!/usr/bin/env bash
# Redeploy the release before the current one. Does not touch the database.
set -Eeuo pipefail
ROOT=/opt/nickkellyfitness
PREV=$ROOT/compose/image-tags.prev.env
[[ -s $PREV ]] || { echo "there is no previous release" >&2; exit 1; }
exec "$ROOT/scripts/deploy.sh" \
  "$(sed -n 's/^FRONTEND_IMAGE=.*://p' "$PREV")" \
  "$(sed -n 's/^BACKEND_IMAGE=.*://p' "$PREV")"
