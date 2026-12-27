# Deployment

One server runs four containers (Compose project `nickkellyfitness`): the Next.js frontend for
`.com` (loopback 3040) and for `.co.uk` (loopback 3041), the Django backend (loopback 8040) and PostgreSQL (no published port).
Nginx serves `nickkellyfitness.com` from the frontend and `api.nickkellyfitness.com` from the
backend. Enquiries: `https://api.nickkellyfitness.com/admin/`.

The server address is deliberately not written in this public repository.

## Releases
A push to `main` runs `.github/workflows/deploy-production.yml`: tests, images, deploy.
Each image is tagged with the last commit that changed its folder, so an unchanged service is
not rebuilt or restarted.

The CI SSH key can only run `deploy <sha> <sha>`. **Changes under `deploy/` are therefore not
applied by CI**; run `deploy/scripts/bootstrap-vps.sh <ssh host> <namespace>` after changing them.

## GitHub settings
| Name | Kind | Value |
|---|---|---|
| `DOCKER_HUB_USERNAME` | variable | Docker Hub namespace |
| `DOCKER_HUB_PAT` | secret | Read and write access token |
| `VPS_HOST`, `VPS_PORT`, `VPS_USER` | secret | SSH target |
| `VPS_SSH_KEY` | secret | Dedicated deploy key |
| `VPS_KNOWN_HOSTS` | secret | Pinned host key line |

Until `DOCKER_HUB_PAT` is set, the workflow builds the images but does not push or deploy.

## First-time HTTPS and DNS cutover
The old site sends HSTS, so the certificate must exist **before** the apex and `www` records move.

1. Add an `A` record `api` pointing at the server.
2. On the server, request the certificate with a DNS challenge and add the TXT records it prints:
   `sudo certbot certonly --manual --preferred-challenges dns -m info@nickkellyfitness.com --agree-tos --no-eff-email --cert-name nickkellyfitness.com -d nickkellyfitness.com -d www.nickkellyfitness.com -d api.nickkellyfitness.com`
3. `/opt/nickkellyfitness/scripts/install-nginx.sh tls`, then test with `curl --resolve`.
4. Note the old apex and `www` values (your rollback), then point both at the server.
   Leave the MX and TXT records alone.
5. Once DNS has moved, switch renewal to the automatic HTTP method:
   `sudo certbot certonly --webroot -w /opt/nickkellyfitness/acme --cert-name nickkellyfitness.com -d nickkellyfitness.com -d www.nickkellyfitness.com -d api.nickkellyfitness.com --force-renewal`
   then `sudo certbot renew --cert-name nickkellyfitness.com --dry-run`.

## The .co.uk domain
`nickkellyfitness.co.uk` is the same project as `.com`: the frontend image holds one build per domain,
so each site has its own canonical links, sitemap and structured data. Every release updates both.
Enquiries from both go to the same dashboard, where "website" shows which domain each came from.
Its DNS is at 123-reg: an `A` record for `@` pointing at the server, and `www` as a `CNAME` to it.
It has its own certificate, which must exist before `tls.conf` is installed on a new server:
`sudo certbot certonly --webroot -w /opt/nickkellyfitness/acme --cert-name nickkellyfitness.co.uk -d nickkellyfitness.co.uk -d www.nickkellyfitness.co.uk --deploy-hook "systemctl reload nginx"`

## Admin login
`docker exec -it nickkellyfitness-backend-1 python manage.py createsuperuser`

## Operations (on the server, in `/opt/nickkellyfitness`)
- Status: `docker compose -p nickkellyfitness ps`
- Logs: `docker compose -p nickkellyfitness logs --tail 100 backend`
- Previous release: `scripts/rollback.sh`
- Backup now: `scripts/backup.sh` (also nightly by cron, 30 days kept)
- Test the newest backup: `scripts/restore-test.sh`

Backups are on the same server only, so they do not survive losing it.
Rollback changes application images only. If a migration is not backward compatible, restoring
the database is a manual decision: `pg_restore --clean --if-exists` from the dump taken before
that release, which loses enquiries received since.
