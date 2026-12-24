#!/usr/bin/env bash
# Forced command for the CI SSH key: the only thing that key can do is deploy two commit SHAs.
set -Eeuo pipefail
[[ ${SSH_ORIGINAL_COMMAND:-} =~ ^deploy\ ([0-9a-f]{40})\ ([0-9a-f]{40})$ ]] || { echo "command not allowed" >&2; exit 1; }
exec /opt/nickkellyfitness/scripts/deploy.sh "${BASH_REMATCH[1]}" "${BASH_REMATCH[2]}"
