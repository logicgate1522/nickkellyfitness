#!/usr/bin/env bash
# Install this site's Nginx config: install-nginx.sh http | tls. Other sites are not touched.
set -Eeuo pipefail
ROOT=/opt/nickkellyfitness
case ${1:-} in http) SRC=$ROOT/nginx/http.conf ;; tls) SRC=$ROOT/nginx/tls.conf ;; *) echo "usage: install-nginx.sh http|tls" >&2; exit 2 ;; esac
DEST=/etc/nginx/sites-available/nickkellyfitness
LINK=/etc/nginx/sites-enabled/nickkellyfitness
sudo nginx -t -q || { echo "nginx config is already broken; not changing anything" >&2; exit 1; }
[[ ! -e $DEST ]] || sudo cp "$DEST" "$ROOT/nginx/previous.conf"
sudo install -m 644 "$SRC" "$DEST"
sudo ln -sfn "$DEST" "$LINK"
if ! sudo nginx -t; then
  if [[ -s $ROOT/nginx/previous.conf ]]; then sudo install -m 644 "$ROOT/nginx/previous.conf" "$DEST"; else sudo rm -f "$LINK" "$DEST"; fi
  echo "new config rejected; restored" >&2
  exit 1
fi
sudo systemctl reload nginx
echo "installed $1 config"
