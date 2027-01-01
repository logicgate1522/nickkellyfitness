# Deployment

One server runs six containers (Compose project `nickkellyfitness`): the Next.js frontend for
`.com` (loopback 3040) and for `.co.uk` (loopback 3041), the Django backend (loopback 8040) with the CMS at `/cms/api/`,
the two CMS workers (`tracking-worker`, `ai-worker`, no port) and PostgreSQL (no published port).
Nginx serves `nickkellyfitness.com` from the frontend and `api.nickkellyfitness.com` from the
backend (the CMS, uploaded images under `/media/`, the Django admin). Earlier enquiries: `https://api.nickkellyfitness.com/admin/`;
new ones arrive in the CMS form inbox and Contacts (staff sign in on the website: footer → Staff login).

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

## The CMS (dynamic-cms): first release
A push to `main` works on a server set up before the CMS: the backend creates its cache table and, while the CMS is still
empty, loads the site's initial content (`backend/cms_initial.json`: settings, both form definitions, lead e-mails to
info@nickkellyfitness.com as before, per-page SEO, articles, online entries, the tracking plan) before it starts. Until the
bootstrap below has run, pages refresh on their own schedule instead of at once after an edit, uploads over 1 MB are refused
by nginx, uploaded images live in the container (lost on the next release) and the two workers don't run.

1. Run `deploy/scripts/bootstrap-vps.sh <ssh host> <namespace>` once (recommended straight after the first release): it adds `REVALIDATE_SECRET`, both webhooks,
   `CMS_SITE_ORIGINS` and `MCP_ENABLED=0` to servers set up before the CMS, creates `data/media` and copies the new
   compose and nginx files. Then `/opt/nickkellyfitness/scripts/install-nginx.sh tls`.
2. Push: CI builds and deploys. `deploy.sh` migrates, creates the cache table and starts both workers. The staff
   accounts that exist stay: the CMS uses the project's own Django users (CMS-060). Any staff user can sign in to the
   website's editor; give Nick `is_staff` in the Django admin.
3. The CMS fills itself on the first start (`manage.py cms_first_run`). To re-apply missing seed values later:
   `cd frontend && CMS_USER=… CMS_PASSWORD=… NEXT_PUBLIC_API_URL=https://api.nickkellyfitness.com/cms npm run cms:seed`
   (idempotent, never overwrites an edit).
4. Save Settings once in Site tools (or edit any text) so both sites refresh their caches (F8), then check the footer.
5. Owner steps: `LAUNCH_GUIDE.md` in dynamic-cms and the launch check on the CMS dashboard (Form notifications address
   and FormSubmit activation, Search Console, tracking IDs if wanted, cookie wording).
Staff edit on `nickkellyfitness.com`: the session cookie is `SameSite=Strict` for `api.nickkellyfitness.com`, so the
editor does not sign in from the `.co.uk` site (visitors are unaffected).

## AI access (Claude / ChatGPT) — off until switched on
1. DNS `mcp.nickkellyfitness.com` → this server; certificate with certbot (webroot); copy `nginx/mcp.conf.example`
   into `nginx/tls.conf` and reload.
2. `env/mcp.env` from `env/mcp.env.example`, `env/eyes.env` from `env/eyes.env.example`; one new `MCP_SERVICE_TOKEN` in
   both `mcp.env` and `backend.env`, with the `MCP_*` lines of `backend.env.example` filled in and `MCP_ENABLED=1`.
3. Add `MCP_IMAGE=<ns>/nickkellyfitness-mcp_server:<sha>` and `EYES_IMAGE=<ns>/nickkellyfitness-site_eyes:<sha>` to
   `compose/image-tags.env`, then `docker compose -p nickkellyfitness --env-file compose/image-tags.env -f compose/docker-compose.prod.yml -f compose/docker-compose.ai.yml up -d mcp eyes backend ai-worker`.
4. `docker compose … exec backend python manage.py mcp lock` (a release can then never open a tool by itself), then
   `mcp status` and `mcp apps`. Staff connect as in dynamic-cms `MCP_GUIDE.md`. Roll back: `MCP_ENABLED=0`.
