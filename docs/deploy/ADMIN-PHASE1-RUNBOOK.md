# Admin phase 1: server runbook, first deploy and cutover

Addresses: site `https://hiveecommerce.com`, API `https://api.hiveecommerce.com`, admin `https://admin.hiveecommerce.com`.

Steps marked **(owner)** need the owner in hPanel, GitHub, DNS or a mailbox. Nobody else should handle the owner's passwords, tokens or private keys. Never paste a secret into the repository, a chat or an issue.

Placeholders used below: `USER` (SSH user), `HOST` (SSH host), `PORT` (SSH port). Replace them with the values from hPanel.

---

## 1. (owner) hPanel setup

1. Create the subdomains `api` and `admin` (hPanel > Domains > Subdomains). Note the document root folder hPanel creates for each.
2. Create a MySQL database and user (hPanel > Databases > MySQL). Write down the database name, user, password and host (usually `localhost`).
3. Set PHP to 8.3 or newer for the domain and both subdomains (hPanel > Advanced > PHP Configuration). Confirm the `pdo_mysql`, `mbstring`, `openssl`, `curl` and `bcmath` extensions are enabled.
4. Enable SSH (hPanel > Advanced > SSH Access). Add the deploy **public** key there. The matching private key goes only into the GitHub secret `SSH_KEY` (section 5). Note the SSH host, port and user.
5. Make sure SSL is active for the domain and both subdomains.
6. Write down three absolute paths (SSH in and run `pwd` inside each folder):
   - `SITE_PATH`: the site's `public_html`, for example `/home/USER/domains/hiveecommerce.com/public_html`
   - `API_PATH`: the Laravel folder, for example `/home/USER/domains/api.hiveecommerce.com/laravel`
   - `ADMIN_PATH`: the admin subdomain's `public_html`, for example `/home/USER/domains/admin.hiveecommerce.com/public_html`

## 2. Server layout

Over SSH:

```bash
ssh -p PORT USER@HOST
cd ~/domains/api.hiveecommerce.com
mkdir -p laravel
# Replace the subdomain's public_html with a symlink to laravel/public.
mv public_html public_html.bak
ln -s laravel/public public_html
```

Laravel's `public/` does not exist until the first deploy has uploaded it. The symlink may dangle until then, which is fine.

After the first backend deploy (section 6), run once:

```bash
cd ~/domains/api.hiveecommerce.com/laravel
mkdir -p storage/framework/{cache,sessions,views} storage/logs storage/app bootstrap/cache
chmod -R u+rwX storage bootstrap/cache
php artisan storage:link
```

`storage/` and `.env` are never touched by deploys (the rsync excludes them).

Checks on the server:

- `which mysqldump` prints a path. Database backups (daily 02:00 UTC) need it. If it is missing or not on the cron PATH, ask Hostinger support, or add `'dump' => ['dump_binary_path' => '/path/to/folder']` to the `mysql` connection in `backend/config/database.php` (the folder that contains `mysqldump`, not the file) and deploy. This key is not set in the repo today, so it is a code change for the developer.
- The admin subdomain serves the headers from its `.htaccess`: run `curl -sI https://admin.hiveecommerce.com/ | grep -i -E "x-frame|x-robots|nosniff"`. All three must show. If none show, `mod_headers` is off for that subdomain; ask Hostinger to enable it. (First possible after the first admin deploy.)
- `www` redirects to the apex: `curl -sI https://www.hiveecommerce.com/ | grep -i location` must show `https://hiveecommerce.com/`. The API's CORS allows exactly one site origin (`HIVE_SITE_URL`), so a visitor on `www` would have the form blocked.

## 3. (owner) Server `.env`

Create `~/domains/api.hiveecommerce.com/laravel/.env` by hand (File Manager or SSH). Start from `backend/.env.example` in the repo (copy its content, then change the values below). Generate the key on the server after the first deploy with `php artisan key:generate --force`.

Required production values:

| Variable | Value |
|---|---|
| `APP_NAME` | `Hive Ecommerce` |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_URL` | `https://api.hiveecommerce.com` |
| `APP_KEY` | from `php artisan key:generate --force` (do not change it later: it decrypts stored channel secrets) |
| `LOG_LEVEL` | `warning` |
| `DB_CONNECTION` | `mysql` |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | from step 1.2 (`DB_HOST=localhost` or `127.0.0.1`, port `3306`) |
| `CACHE_STORE` | `database` (the publish lock and rate limits need a shared store; `array` breaks them) |
| `QUEUE_CONNECTION` | `database` |
| `SESSION_DRIVER` | `database` |
| `SESSION_DOMAIN` | `.hiveecommerce.com` (leading dot: the admin on a sibling subdomain must read the XSRF cookie) |
| `SANCTUM_STATEFUL_DOMAINS` | `admin.hiveecommerce.com` (the example file also lists `localhost:3100`; harmless in production but you may remove it) |
| `HIVE_SITE_URL` | `https://hiveecommerce.com` |
| `HIVE_ADMIN_URL` | `https://admin.hiveecommerce.com` |
| `MAIL_MAILER` | `smtp` |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_SCHEME` | `smtp.hostinger.com`, `465`, `smtps` |
| `MAIL_USERNAME`, `MAIL_PASSWORD` | a system mailbox (for example `no-reply@hiveecommerce.com`, created in hPanel > Emails). Used for password resets |
| `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME` | that mailbox, `Hive Ecommerce` |
| `HIVE_EXPORT_TOKEN` | 64 random characters (see below). Same value goes in GitHub secret `HIVE_EXPORT_TOKEN` |
| `HIVE_DEPLOY_CALLBACK_SECRET` | 64 random characters. Same value goes in GitHub secret `DEPLOY_CALLBACK_SECRET` (note the different name) |
| `HIVE_GITHUB_TOKEN` | fine-grained personal access token, repository `ftayebee/hive-ecommerce` only, permission Actions: Read and write, nothing else |
| `HIVE_GITHUB_REPO` / `_WORKFLOW` / `_REF` | `ftayebee/hive-ecommerce` / `site-publish.yml` / `main` (the defaults) |
| `HIVE_TURNSTILE_SITE_KEY`, `HIVE_TURNSTILE_SECRET` | only if Cloudflare Turnstile is used (the site build also needs `NUXT_PUBLIC_TURNSTILE_SITE_KEY`) |
| `HIVE_SUBMISSION_RETENTION_MONTHS` | `24` (default) |

Generate a 64-character random string: `openssl rand -hex 32` (on the server or any machine). Make two different ones.

Time zone: the app runs in UTC. The scheduler's database backup at 02:00 UTC is 08:00 in Dhaka, and pruning at 03:00 UTC is 09:00. Dates in the admin are shown from UTC data.

### Client IP (rate limits and spam checks use it)

The per-IP limit (5 valid submissions per 900 seconds) is only as good as the IP the API sees. Choose exactly one:

- **api.hiveecommerce.com is proxied by Cloudflare** (orange cloud): set `HIVE_TRUST_CF_IP=true`. Leave `HIVE_TRUSTED_PROXIES` empty.
- **Not proxied** (grey cloud or plain Hostinger DNS): keep `HIVE_TRUST_CF_IP=false`. If another CDN or proxy sits in front, set `HIVE_TRUSTED_PROXIES` to that proxy's IPs (comma separated). Leave it empty when nothing sits in front.

Never set `HIVE_TRUST_CF_IP=true` without Cloudflare: anyone could then spoof the header and dodge the rate limit.

How to check: in Cloudflare DNS, the `api` record shows an orange cloud when proxied. Or run `curl -sI https://api.hiveecommerce.com/v1/health | grep -i -E "^(server|cf-ray)"`: `server: cloudflare` and a `cf-ray` header mean it is proxied. After setting it, submit a test form and check the `ip_hash` differs from another visitor's (or ask the developer to confirm it is not the proxy's address).

After editing `.env` run `php artisan config:cache` (deploys do this automatically).

## 4. (owner) Cron

hPanel > Advanced > Cron Jobs, custom, every minute (`* * * * *`):

```
cd ~/domains/api.hiveecommerce.com/laravel && php artisan schedule:run >> /dev/null 2>&1
```

Use the PHP 8.3 binary if `php` on the cron PATH is older (hPanel shows the path, for example `/opt/alt/php83/usr/bin/php`).

Everything background rides on this one entry: the queue worker (notifications), database backups (02:00 UTC) and their cleanup (02:30), submission pruning (03:00), and deployment expiry (every 5 minutes). If the cron does not run, notifications are never sent and stuck deployments never expire.

## 5. (owner) GitHub repository secrets

GitHub > ftayebee/hive-ecommerce > Settings > Secrets and variables > Actions > New repository secret. **No secret may be empty.** An empty `SITE_PATH`, `API_PATH` or `ADMIN_PATH` makes rsync target the SSH user's home folder (and `deploy-admin` runs with `--delete`). Check each value before saving.

| Secret | Used by | Value |
|---|---|---|
| `SSH_HOST` | all deploy workflows | host from hPanel |
| `SSH_PORT` | all deploy workflows | port from hPanel (not blank) |
| `SSH_USER` | all deploy workflows | SSH user |
| `SSH_KEY` | all deploy workflows | the deploy **private** key (full text including the BEGIN and END lines) |
| `SSH_KNOWN_HOSTS` | all deploy workflows | the server's host key line(s), see below |
| `SITE_PATH` | `site-publish` | absolute path, step 1.6 |
| `API_PATH` | `deploy-backend` | absolute path, step 1.6 |
| `ADMIN_PATH` | `deploy-admin` | absolute path, step 1.6 |
| `HIVE_API_URL` | `site-publish` | `https://api.hiveecommerce.com` (no trailing slash) |
| `HIVE_EXPORT_TOKEN` | `site-publish` | the same value as `HIVE_EXPORT_TOKEN` in the server `.env` |
| `DEPLOY_CALLBACK_SECRET` | `site-publish` | the same value as `HIVE_DEPLOY_CALLBACK_SECRET` in the server `.env` |

`ci` needs no secrets.

### Getting SSH_KNOWN_HOSTS safely

The workflows pin the host key (no trust on first use), so the value must be the real server key, not whatever the network returns.

1. In hPanel > SSH Access, find the server fingerprint hPanel shows (if it does not show one, ask Hostinger support for the host key fingerprint, or read it over a connection you already trust: `ssh -p PORT USER@HOST "ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub"`, if permitted).
2. From your own machine run `ssh-keyscan -p PORT -t ed25519 HOST > known_hosts.txt`, then `ssh-keygen -lf known_hosts.txt`.
3. Compare the fingerprint printed in step 2 with the one from hPanel. They must match exactly. If they differ, stop and do not save anything.
4. If they match, paste the contents of `known_hosts.txt` (the `[HOST]:PORT ssh-ed25519 AAAA...` line) into the `SSH_KNOWN_HOSTS` secret. The `[HOST]:PORT` form is correct for a non-default port, and the entry must name the same host the workflow uses (`SSH_HOST`).

Re-do this only if Hostinger moves the account to a new server (the deploy will then fail with a host key error, which is the pin working).

## 6. First deploys

1. Merge `admin-phase-1` into `main` (via the PR) and push. `ci` runs for every push. The path filters start `deploy-backend` (changes under `backend/`), `deploy-admin` (changes under `admin/`) and `site-publish` (any change outside `backend/`, `admin/` and `docs/`). Check each run is green in the Actions tab. Fix any red run before going on.
2. If `deploy-backend` failed at "Migrate and cache" because `.env` was missing, finish section 3, then re-run the workflow.
3. Over SSH, in `~/domains/api.hiveecommerce.com/laravel`:

```bash
php artisan key:generate --force      # only if APP_KEY is still empty
php artisan migrate --force
php artisan db:seed --class=FormSeeder --force
php artisan storage:link
php artisan config:cache
```

4. `curl https://api.hiveecommerce.com/v1/health` must return `{"ok":true}`.
5. `https://admin.hiveecommerce.com` shows the login screen.

The first `site-publish` run before the forms are seeded may build from the committed seed export; that is fine.

## 7. First admin and 2FA

On the server:

```bash
php artisan hive:create-admin you@example.com "Your Name"
```

It prompts for a password (at least 12 characters). Type it yourself; do not put it in a command line or script.

**(owner)** Open `https://admin.hiveecommerce.com`, sign in, and follow the two-factor setup screen: scan the QR code with an authenticator app, enter the 6-digit code, then **save the recovery codes** somewhere safe (a password manager). An admin cannot reach any other screen until 2FA is enrolled. Other users are created on the Users page; editors are not forced into 2FA.

## 8. Import existing leads

The old endpoint stores leads in `hive-form-data/leads.jsonl` above `public_html`. Import them into the inbox (safe to repeat; rows already imported are skipped):

```bash
cd ~/domains/api.hiveecommerce.com/laravel
php artisan hive:import-leads ~/domains/hiveecommerce.com/hive-form-data/leads.jsonl
```

Check the submissions list in the admin shows the old leads, then do not delete the original file.

## 9. (owner) Notifications

In the admin, Notifications > add an SMTP channel using the same mailbox `hive-config.php` uses today, subscribe it to `submission.created`, and send a test. Also add a channel for `deploy.failed` (and `login.new_device` if wanted).

## 10. Cutover

Do these in order. Nothing here removes the old endpoint.

1. **One real-browser check before switching.** On the freshly built site (staging copy or a local `npm run generate` preview pointed at the live API, with the API reachable), in a real browser with the network tab open:
   - submit each of the three forms once: `/contact/`, the service inquiry form (on a service page), and `/growth-audit/`;
   - submit the contact form once with a message shorter than the minimum: the server error text must appear under that field and nothing is sent;
   - the growth audit success must redirect to `/growth-audit/thank-you/`;
   - each request goes to `https://api.hiveecommerce.com/v1/forms/<key>/submit` (not `/api/submit.php`), and each submission shows in the inbox and in the SMTP channel mailbox.
2. In the admin, press **Rebuild site** (admin only). Wait for status **Live** on the Deployments page and open its GitHub run link.
3. On the live site, repeat one submission and confirm it arrives in the inbox and by email.
4. Leave `public/api/submit.php` and `hive-config.php` untouched. They are the rollback path for 7 days.
5. **After 7 days without errors:** delete `public/api/submit.php` in the repository (commit to `main`) and also delete `public_html/api/submit.php` on the server by hand (pipeline deploys never remove files that the pipeline did not write). Then move `hive-config.php` and `hive-form-data/` to an archive outside the web root.

## 11. Rollback

- **Site:** the site is static. Re-upload the previous site zip from `deploy/package/` (see `deploy/PUBLISH.md`, manual fallback) into `public_html/`, then delete the stale `_nuxt/` folder first as described there. Because `submit.php` and `hive-config.php` are untouched for the first 7 days, forms on the old build still work without the API. Note that the next Rebuild or push to `main` replaces the site again.
- **Backend:** re-run `deploy-backend` on the last good commit (Actions > Run workflow on a good ref, or revert and push). Migrations only add tables and columns; do not run `migrate:rollback` in production unless the developer says so. To restore data, use the latest backup zip in `storage/app/backups`: unzip and import the `.sql` with `mysql`.
- **Admin:** revert the commit and push; `deploy-admin` re-uploads the previous build.
- **Emergency stop of the pipeline:** disable the workflow in GitHub (Actions > the workflow > Disable) or remove the `HIVE_GITHUB_TOKEN` line from `.env` (then run `php artisan config:cache`). Publishing in the admin will then fail visibly instead of building.

## 12. Local development

```bash
# API (from backend/)
composer install
cp .env.example .env && php artisan key:generate
php artisan migrate --seed --seeder=FormSeeder    # sqlite by default
php artisan hive:create-admin you@example.com "You"
php artisan serve                                 # http://localhost:8000

# Admin (from admin/)
npm install
npm run dev                                       # http://localhost:3100

# Site (from the repo root)
npm install
npm run dev                                       # http://localhost:3000
```

To run the admin at `localhost:3100` against the local API, set in `backend/.env`:

```
SESSION_DOMAIN=
HIVE_ADMIN_URL=http://localhost:3100
SANCTUM_STATEFUL_DOMAINS=localhost:3100
```

`SESSION_DOMAIN` must be empty locally (a `.hiveecommerce.com` cookie domain is rejected on localhost, so login would silently fail). Restore the production values on the server only; never copy the local `.env` up. `admin/.env.example` already points `NUXT_PUBLIC_API_BASE` at `http://localhost:8000`. For the site to read the local API, set `NUXT_PUBLIC_API_BASE=http://localhost:8000` and `HIVE_API_URL=http://localhost:8000` plus the export token in the root `.env` (`tools/fetch-export.mjs` reads `HIVE_API_URL` and `HIVE_EXPORT_TOKEN` from the environment; without them it keeps the committed seed export).

Checks before pushing: `php artisan test` (in `backend/`), `npm run test` (in `admin/`), `npm run typecheck` and `npm run test:tools` (root).

## 13. Known limitations

- **Queued API publish can be cancelled.** A publish request that waits in the queue (a build is already running) is dispatched as a GitHub run; a push to `main` while it waits can cancel or supersede it. The scheduler marks a deployment that stays `running` for more than 30 minutes as `failed` and re-dispatches the queued one, so it self-heals within about 35 minutes. Press "Rebuild site" to force it sooner.
- **Files from earlier manual deploys are never auto-removed.** The pipeline removes only files that its own previous deploy wrote (tracked in `.deploy-manifest.json`). Old files from manual zip uploads (for example stale `_nuxt/` chunks or `api/submit.php`) stay until deleted by hand.
- **`ADMIN_PATH` must contain only build output.** `deploy-admin` runs rsync with `--delete`: anything else in that folder is erased on every admin deploy. Never point it at a shared folder or leave it blank.
- **`SITE_PATH` is additive.** Site deploys never delete other files in `public_html` beyond the manifest's stale list.
- **Hostinger has no long-running processes.** Notifications can lag up to a minute (queue worker runs from cron), and a failed notification is retried 3 times then logged.
- **Forms published, site not rebuilt:** for 2 to 4 minutes visitors see the old form; the API validates against the version the page was built with (last 10 published versions).
