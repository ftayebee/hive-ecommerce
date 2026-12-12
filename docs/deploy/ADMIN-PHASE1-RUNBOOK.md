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

Create the writable folders **before the first backend deploy** (the deploy's rsync excludes `/storage/`, and the cache-clearing commands, `view:clear` in particular, fail without these folders):

```bash
cd ~/domains/api.hiveecommerce.com/laravel
mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs storage/app bootstrap/cache
chmod -R u+rwX storage bootstrap/cache
```

Laravel's `public/` does not exist until the first deploy has uploaded it, so the symlink may dangle until then. After the first deploy, run `php artisan storage:link` once (section 6).

`storage/` and `.env` are never touched by deploys (the rsync excludes them).

Checks on the server:

- `which mysqldump` prints a path. Database backups (daily 02:00 UTC) need it. If it is missing or not on the cron PATH, ask Hostinger support, or add `'dump' => ['dump_binary_path' => '/path/to/folder']` to the `mysql` connection in `backend/config/database.php` (the folder that contains `mysqldump`, not the file) and deploy. This key is not set in the repo today, so it is a code change for the developer.
- The admin subdomain serves the headers from its `.htaccess`: run `curl -sI https://admin.hiveecommerce.com/ | grep -i -E "x-frame|x-robots|nosniff"`. All three must show. If none show, `mod_headers` is off for that subdomain; ask Hostinger to enable it. (First possible after the first admin deploy.)
- `www` redirects to the apex: `curl -sI https://www.hiveecommerce.com/ | grep -i location` must show `https://hiveecommerce.com/`. The API's CORS allows only the site origin (`HIVE_SITE_URL`) and the admin origin (`HIVE_ADMIN_URL`), so a visitor on `www` would have the form blocked.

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
| `SESSION_SECURE_COOKIE` | `true` (session and XSRF cookies only over HTTPS) |
| `SANCTUM_STATEFUL_DOMAINS` | `admin.hiveecommerce.com` (the example file also lists `localhost:3100`; harmless in production but you may remove it). **Never add `hiveecommerce.com` or `www.hiveecommerce.com`**: requests from a stateful domain must carry a CSRF token, and the site's form posts do not, so every form on the site would fail with "CSRF token mismatch" (verified locally) |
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
| `HIVE_TURNSTILE_SITE_KEY`, `HIVE_TURNSTILE_SECRET` | leave both **empty** in phase 1. The site takes the widget's site key from the export (`turnstileSiteKey`, filled from `HIVE_TURNSTILE_SITE_KEY`), so the widget only appears after the next site rebuild, while a server secret takes effect immediately (after `config:cache`). In between, every submission would be rejected because the live site sends no Turnstile token. Enabling it later: set both, run `php artisan config:cache`, and rebuild the site at once, accepting a few minutes of rejected submissions, or plan it with the developer |
| `HIVE_SUBMISSION_RETENTION_MONTHS` | `24` (default) |

Generate a 64-character random string: `openssl rand -hex 32` (on the server or any machine). Make two different ones.

Time zone: the app runs in UTC. The scheduler's database backup at 02:00 UTC is 08:00 in Dhaka, and pruning at 03:00 UTC is 09:00. Dates in the admin are shown from UTC data.

### Client IP (rate limits and spam checks use it)

The per-IP limit (5 valid submissions per 900 seconds) is only as good as the IP the API sees. Choose exactly one:

- **api.hiveecommerce.com is proxied by Cloudflare** (orange cloud): set `HIVE_TRUST_CF_IP=true`. Leave `HIVE_TRUSTED_PROXIES` empty.
- **Not proxied** (grey cloud or plain Hostinger DNS): keep `HIVE_TRUST_CF_IP=false`. If another CDN or proxy sits in front, set `HIVE_TRUSTED_PROXIES` to that proxy's IPs (comma separated). Leave it empty when nothing sits in front.

Never set `HIVE_TRUST_CF_IP=true` without Cloudflare: anyone could then spoof the header and dodge the rate limit.

How to check: in Cloudflare DNS, the `api` record shows an orange cloud when proxied. Or run `curl -sI https://api.hiveecommerce.com/v1/health | grep -i -E "^(server|cf-ray)"`: `server: cloudflare` and a `cf-ray` header mean it is proxied. After setting it, submit test forms from two different networks (for example Wi-Fi and a phone) and ask the developer to check in the database that the `ip_hash` column of the `submissions` table differs between the two rows. Identical hashes mean the API is seeing the proxy's IP, so the setting is wrong.

After editing `.env` run `php artisan config:cache` (deploys do this automatically).

## 4. (owner) Cron

hPanel > Advanced > Cron Jobs, custom, every minute (`* * * * *`):

```
cd ~/domains/api.hiveecommerce.com/laravel && php artisan schedule:run >> /dev/null 2>&1
```

Use the PHP 8.3 binary if `php` on the cron PATH is older (hPanel shows the path, for example `/opt/alt/php83/usr/bin/php`).

Everything background rides on this one entry: the queue worker (notifications), database backups (02:00 UTC) and their cleanup (02:30), submission pruning (03:00), and deployment expiry (every 5 minutes). If the cron does not run, notifications are never sent and stuck deployments never expire.

## 5. (owner) GitHub repository secrets

GitHub > ftayebee/hive-ecommerce > Settings > Secrets and variables > Actions > New repository secret. **No secret may be empty.** An empty `SITE_PATH`, `API_PATH` or `ADMIN_PATH` would turn `deploy-target:$ADMIN_PATH/` into `deploy-target:/`, the server root (and `deploy-admin` runs with `--delete`). Every workflow step that uses one of these paths now stops first if the value is empty or not an absolute path at least two levels deep (for example `/home/u123456789/domains/...`), but check each value before saving anyway.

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
2. From your own machine run `ssh-keyscan -p PORT -t ed25519 HOST > known_hosts.txt`, then `ssh-keygen -lf known_hosts.txt`. If it prints nothing, the server has no ed25519 key: repeat with `-t ecdsa`, then `-t rsa`. Compare against the hPanel fingerprint of the **same key type** (hPanel may list several).
3. Compare the fingerprint printed in step 2 with the one from hPanel. They must match exactly. If they differ, stop and do not save anything.
4. If they match, paste the contents of `known_hosts.txt` (the `[HOST]:PORT ssh-ed25519 AAAA...` line) into the `SSH_KNOWN_HOSTS` secret. The `[HOST]:PORT` form is correct for a non-default port, and the entry must name the same host the workflow uses (`SSH_HOST`).

Re-do this only if Hostinger moves the account to a new server (the deploy will then fail with a host key error, which is the pin working).

## 6. Order of events (read this before merging)

Merging to `main` triggers `site-publish` for any change outside `backend/`, `admin/` and `docs/`. That would put the API-posting site live before the admin, 2FA, notification channel and lead import exist, so leads would arrive with nobody notified. Follow this order exactly:

1. **(owner)** Complete sections 1 to 5 (including the `mkdir` in section 2 and all secrets).
2. **(owner)** GitHub > Actions > "site-publish" > the "..." menu > **Disable workflow**. While disabled, pushes do not rebuild the site and the old site (with `submit.php`) keeps working.
3. Merge `admin-phase-1` into `main`. `ci` runs; `deploy-backend` (changes under `backend/`) and `deploy-admin` (changes under `admin/`) run. Check each run is green. If `deploy-backend` fails at "Migrate and cache", the usual causes are a missing `.env` (finish section 3) or missing `storage/` folders (section 2); fix it and use **Re-run jobs** (Re-run all jobs) on that run in Actions. A `.env` or `storage/` fix needs no code change, so re-running the same run works; these two workflows have no manual "Run workflow" button.
4. Over SSH, in `~/domains/api.hiveecommerce.com/laravel`:

```bash
php artisan key:generate --force      # only if APP_KEY is still empty (then php artisan config:cache)
php artisan migrate --force
php artisan db:seed --class=FormSeeder --force
php artisan storage:link
php artisan config:cache
```

5. `curl https://api.hiveecommerce.com/v1/health` must return `{"ok":true}`. `https://admin.hiveecommerce.com` shows the login screen.
6. Do sections 7 (first admin and 2FA), 9 (notification channel and test) and 8 (lead import).
7. Do section 10: re-enable `site-publish` and run it. That is the switch.

While `site-publish` is disabled (steps 2 to 7), **do not publish forms** in the admin. Publishing a form asks GitHub to run the disabled workflow, so it produces a failed deployment on the Deployments page and a `deploy.failed` alert. That is expected in this window and harmless (the published form version is saved), but avoid it so real alerts stay meaningful. "Rebuild site" behaves the same way.

## 7. First admin and 2FA

On the server:

```bash
php artisan hive:create-admin you@example.com "Your Name"
```

It prompts for a password (at least 12 characters). Type it yourself; do not put it in a command line or script.

**(owner)** Open `https://admin.hiveecommerce.com`, sign in, and follow the two-factor setup screen: scan the QR code with an authenticator app, enter the 6-digit code. There are **no recovery codes**: if possible, add the same QR code to a second authenticator (for example a password manager that stores TOTP) as a backup. An admin cannot reach any other screen until 2FA is enrolled. Other users are created on the Users page; editors are not forced into 2FA.

Five wrong codes in a row lock two-factor verification for that user for 15 minutes.

**Lost authenticator.** Over SSH, in `~/domains/api.hiveecommerce.com/laravel`:

```bash
php artisan hive:reset-two-factor you@example.com
```

This clears that user's two-factor setup, ends all of their sessions and API tokens, and writes an entry to the activity log. They sign in with their password and enroll a new authenticator (admins are sent to the setup screen). Use it only after confirming the request really comes from that person.

## 8. Import existing leads

The old endpoint stores leads in `hive-form-data/leads.jsonl` above `public_html`. Import them into the inbox (safe to repeat; rows already imported are skipped):

```bash
cd ~/domains/api.hiveecommerce.com/laravel
php artisan hive:import-leads ~/domains/hiveecommerce.com/hive-form-data/leads.jsonl
```

Check the submissions list in the admin shows the old leads. Do not delete the original file. If the old site collected more leads between this import and the switch in section 10, run the command again just before switching (already-imported rows are skipped).

## 9. (owner) Notifications

In the admin, Notifications > add an SMTP channel using the same mailbox `hive-config.php` uses today, subscribe it to `submission.created`, and **send a test** (it must arrive). Also add a channel for `deploy.failed` (and `login.new_device` if wanted). This must be done before the switch.

## 10. The switch (cutover)

Only after sections 7, 8 and 9 are done:

1. **(owner)** GitHub > Actions > "site-publish" > **Enable workflow**.
2. Run it: either Actions > site-publish > Run workflow (leave the deployment id empty), or press **Rebuild site** in the admin (admin only, shows status on the Deployments page). Wait for it to finish; on the admin path the status must read **Live** and link the GitHub run.
3. **Immediately do the live check** in a real browser on https://hiveecommerce.com with the network tab open (a local preview cannot be used: the API's CORS only allows the live site and admin origins):
   - submit each of the three forms once: `/contact/`, the service inquiry form (on a service page) and `/growth-audit/`;
   - submit the contact form once with a message shorter than the minimum: the server's error text must appear under that field;
   - the growth audit success must redirect to `/growth-audit/thank-you/`;
   - each request goes to `https://api.hiveecommerce.com/v1/forms/<key>/submit` (not `/api/submit.php`), and each submission shows in the admin inbox and arrives at the SMTP channel mailbox.
4. If any check fails, follow section 11 straight away.
5. Leave `public/api/submit.php` and `hive-config.php` untouched. They are the rollback path for 7 days.
6. **After 7 days without errors:** delete `public/api/submit.php` in the repository (commit to `main`) and also delete `public_html/api/submit.php` on the server by hand (pipeline deploys never remove files that the pipeline did not write). Then move `hive-config.php` and `hive-form-data/` to an archive outside the web root.

## 11. Rollback

- **Site (the switch went wrong):** first disable the "site-publish" workflow in GitHub so nothing rebuilds it. Then re-upload the last manual site zip from `deploy/package/` (it may be older than the latest site content, so recent edits will be missing until the pipeline is working again) (see `deploy/PUBLISH.md`, manual fallback) into `public_html/`, deleting the stale `_nuxt/` folder first as described there. That build posts to `/api/submit.php`, which still works for the first 7 days because `submit.php` and `hive-config.php` were not touched. Leads that reached the API in the meantime stay in the admin inbox.
- **Backend:** to roll back the API, either open the last good `deploy-backend` run in Actions and choose **Re-run all jobs** (this redeploys that run's commit), or `git revert` the bad commit and push to `main`. Migrations only add tables and columns; do not run `migrate:rollback` in production unless the developer says so. To restore data: first take a fresh dump of the current database (`mysqldump -u DBUSER -p DBNAME > before-restore.sql`), then take the latest backup zip in `storage/app/backups`, unzip it and import the `.sql` with `mysql`.
- **Admin:** either **Re-run all jobs** on the last good `deploy-admin` run in Actions (redeploys that run's commit), or `git revert` the bad commit and push to `main`.
- **Locked out of the admin (lost authenticator):** run `php artisan hive:reset-two-factor EMAIL` over SSH as described in section 7. Forgotten password: use "Forgot password" on the login screen (it signs the user out everywhere).
- **Emergency stop of the pipeline:** disable the workflow in GitHub (Actions > the workflow > Disable) or remove the `HIVE_GITHUB_TOKEN` line from `.env` (then run `php artisan config:cache`). Publishing in the admin will then fail visibly instead of building.

## 12. Local development

```bash
# API (from backend/)
composer install
cp .env.example .env
```

Now edit `backend/.env` **before going on** so the admin at `localhost:3100` can log in to the local API:

```
SESSION_DOMAIN=
HIVE_ADMIN_URL=http://localhost:3100
SANCTUM_STATEFUL_DOMAINS=localhost:3100
```

`SESSION_DOMAIN` must be empty locally (a `.hiveecommerce.com` cookie domain is rejected on localhost, so login would silently fail). Production values belong on the server only; never copy the local `.env` up.

```bash
php artisan key:generate
touch database/database.sqlite                    # sqlite is the default; the file must exist
php artisan migrate --seed --seeder=FormSeeder
php artisan hive:create-admin you@example.com "You"
php artisan serve                                 # http://localhost:8000

# Admin (from admin/)
npm install
npm run dev                                       # http://localhost:3100

# Site (from the repo root)
npm install
npm run dev                                       # http://localhost:3000
```

`admin/.env.example` already points `NUXT_PUBLIC_API_BASE` at `http://localhost:8000`. For the site to read the local API, set `NUXT_PUBLIC_API_BASE=http://localhost:8000` and `HIVE_API_URL=http://localhost:8000` plus `HIVE_EXPORT_TOKEN` in the root `.env` (`tools/fetch-export.mjs` reads `HIVE_API_URL` and `HIVE_EXPORT_TOKEN` from the environment; without them it keeps the committed seed export locally, while in GitHub Actions or a deployment run it fails the build).

Checks before pushing: `php artisan test` (in `backend/`), `npm run test` (in `admin/`), `npm run typecheck` and `npm run test:tools` (root).

## 13. Known limitations

- **Queued API publish can be cancelled.** A publish request that waits in the queue (a build is already running) is dispatched as a GitHub run; a push to `main` while it waits can cancel or supersede it. The scheduler marks a deployment that stays `running` for more than 30 minutes as `failed` and re-dispatches the queued one, so it self-heals within about 35 minutes. Press "Rebuild site" to force it sooner.
- **Files from earlier manual deploys are never auto-removed.** The pipeline removes only files that its own previous deploy wrote (tracked in `.deploy-manifest.json`). Old files from manual zip uploads (for example stale `_nuxt/` chunks or `api/submit.php`) stay until deleted by hand.
- **`ADMIN_PATH` must contain only build output.** `deploy-admin` runs rsync with `--delete`: anything else in that folder is erased on every admin deploy. Never point it at a shared folder or leave it blank.
- **`SITE_PATH` is additive.** Site deploys never delete other files in `public_html` beyond the manifest's stale list.
- **Hostinger has no long-running processes.** Notifications can lag up to a minute (queue worker runs from cron), and a failed notification is retried 3 times then logged.
- **Forms published, site not rebuilt:** for 2 to 4 minutes visitors see the old form; the API validates against the version the page was built with (last 10 published versions).
