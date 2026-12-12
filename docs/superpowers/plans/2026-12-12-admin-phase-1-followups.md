# Admin phase 1: rulings and deferred items

Copied from the execution ledger on 2026-12-13, when phase 1 finished. Some deferred lines below were later fixed by the final-review fix wave (bfcc279..f0409ef), listed next; everything else is backlog for phase 2.

Fixed in the final wave: empty deploy-path guards; admin CSP; 2FA brute-force lockout; password reset ends sessions; notifyChannels ids on channel delete; >10-version fallback test; production .env values, SESSION_DOMAIN and mod_headers notes in the runbook; optimize:clear on deploy; editor role check on notifyChannels; default seeded test user removed.

## Rulings made during execution

- (T2 ↔ T4 ) Ruling: T2 tests the 2FA gate on a test-only route registered inside the test (`Route::middleware(['auth:sanctum','two-factor'])->get('/v1/_probe', …)`) — keeps T2 self-contained — cost if wrong: none, T4 tests also cover real routes
- (T4 ↔ T8 ) Ruling: T4 adds `App\Publishing\NullPublisher` (returns null) bound by default; T8 rebinds to `PublishService` — cost if wrong: trivial
- (T6 ↔ T8 ) Ruling: T8 also returns the latest Deployment in `GET /v1/dashboard` with a test — cost if wrong: small
- (T7 ) Ruling: backoff read from `config('hive.notifications.backoff', [60,300])`; the test sets `[0,0]` — cost: none
- Ruling: service-inquiry seed adds the optional `store` field ("Store URL or brand") the site's compact form shows — the plan's field list omitted it but the plan's own rule is "reproduce today's three forms exactly" — cost if wrong: one optional field.
- Ruling: commit trailers name the model that wrote them (Sonnet subagents write "Claude Sonnet 5.5") — accurate attribution, left as is — cost: none.
- Ruling: client IP resolution made configurable — trust CF-Connecting-IP only when HIVE_TRUST_CF_IP=true; otherwise $request->ip() with Laravel trusted proxies from HIVE_TRUSTED_PROXIES. Reason: api host may sit behind Hostinger's CDN, not Cloudflare; a spoofable header defeats the rate limit, and an untrusted CDN IP would make all visitors share 5/900s (lost leads). Runbook (T15) must set these after checking the host. Cost if wrong: config only.
- Ruling: fold cheap security minors into round 1 — require_tls for encryption=tls, reject non-matching "••••" masks on PATCH, accept integer Telegram chat_id — reason: secrets/transport safety, each a one-liner — cost: none.
- Ruling: re-review's out-of-scope note (generic webhook `url` not in SECRET_KEYS → token-bearing URLs unmasked/unredacted) taken as round 2 — reason: same task's code, global secrets constraint, one-line fix — cost: one small round.
- Ruling: fold Minors 1-3 into round 1 — lock timeout must not 500 after a form is published; callback body signs deploymentId (bind before T11 writes callback.mjs); expiry re-checks cutoff under lock — reason: all on the lost/stuck-publish path, cheap now — cost: one round.
- Ruling: plan lines 328/411 superseded — callback body is {deploymentId, status: running|success|failed, runUrl?, message?}; carried into T11 dispatch via carry-forward — cost: none.
- Ruling: fold Minors 1, 2, 4, 5 into round 1 (caller re-check under lock; int compare; backups outside served disk; password change revokes tokens + throttle) — reason: security, cheap — cost: none.
- Ruling: fold Minors 3, 5, 6, 8 into round 1 (failed callback on cancelled/timeout + fetch timeout; ssh step id; backend maintenance mode down/up always; yaml devDependency + workflow-count test relaxed) — reason: cheap, failure-reporting and deploy safety — cost: none.
- Ruling: take two re-review minors as round 2 — rm stale bootstrap/cache/{packages,services,config}.php before artisan boots, and order migrate before optimize:clear's cache:clear (database cache table absent on first deploy) — reason: either would break a real deploy — cost: one tiny round.
- Ruling: carry T12 minors 1 (me.twoFactorPassed flag + fetchMe pending), 3 (.htaccess don't SPA-fallback /_nuxt/), 4 (renderer.forceContextLoss on unmount), 5 (deactivated notice + ?redirect on 401) into the Task 13 dispatch — reason: small, adjacent, affect real use — cost: slightly larger T13.
- Ruling: fold Minors 4 (inline errors for requiredMessage/step title/submitLabel + client max checks), 5 (keep failed ids selected), 6 (search echo resets page), 9 (null data guard), the step-removal direction (fields go to the previous step) and an empty-chart state into round 1 — reason: visible correctness, cheap — cost: one round.
- Ruling: reviewer's backup-path finding rejected — filesystems.php backups root is storage_path('app/backups') (Task 9 fix); the stale comment in config/backup.php:15 is fixed instead — cost: none.
- Ruling: cutover order = disable "Site publish" workflow in GitHub before merging; merge deploys backend+admin; do admin/2FA, notifications, lead import; then enable site-publish and run it = the switch; three-form live check immediately after, rollback if it fails.
- Task 15: fix round 2/5 (1 addressed, 0 open; commits 7e709e8..bfcc279). Ruling: 10-line docs-only diff re-reviewed by controller directly (full diff read) instead of a subagent — cost: none.
- Ruling: fix wave includes Critical+Important+CSP+>10-version test+cheap minors 10-14 (optimize:clear, maintenance except, notifyChannels role check, seeder test user, runbook notes incl. stateful-domains warning); all other reviewer "can wait" minors stay deferred — cost if wrong: some low-severity polish ships into phase 2 backlog.
- Ruling: url-field client/server mismatch and silent backup-failure notifications deferred to phase 2 — no seeded form uses url; backups visible in admin — cost if wrong: a builder-made url field rejects scheme-less input with a server error message; a failed backup goes unnoticed until checked.

## Deferred items (backlog)

- Deferred minors (T1): remove Laravel welcome route + Vite leftovers in backend; runbook must give production .env values (APP_ENV=production, APP_DEBUG=false, DB_CONNECTION=mysql) and local-dev override for SESSION_DOMAIN; add site-origin CORS assertion; RefreshDatabase in Pest.php to be enabled by T2.
- Task 2: minor (deferred): 2FA brute-force throttle 10/min no lockout; shared throttle buckets across verify/confirm and forgot/reset; login/forgot timing enumeration; password reset leaves other sessions; tests rely on guard caching (session realism); role mass-assignable; device tokens plaintext; create-admin no email validation; Pint touched T1 line endings.
- Deferred minors (T2 fix): TOTP replay check not atomic (no row lock); validation runs before 403 gate on disable; regenerate() without destroy; two_factor_last_timestamp not cleared on disable.
- Task 3: minor (deferred): revision user_id = publisher (document); Activity::log after transaction; import order in HasDraftsTest.
- Deferred minor (T3 fix): lockedRow() uses static::query() (global scopes could hide row).
- Task 4: minor (deferred): deleting a published custom form doesn't request a rebuild; locked email keeps options array if sent as select; notifyChannels ids not checked for existence; FormResource updatedBy null after publish.
- Task 5: minor (deferred): Turnstile single-use token makes a duplicate in-flight resubmit return 400 (lead still stored) — site LeadForm (T10) must block a second submit while sending; "ignores keys" test weak (assert exact key set); no tests for visible:false required field, multiselect, 10-revision lookback; empty-email message wording changed; max rule unreachable after truncation (comment); ip_hash via sha256 not hmac; body parsed by framework middleware before 413 check.
- Deferred (T5 fix): lock timeout edge — if the lock holder then fails, the waiting duplicate already got ok:true (same lead, other client gets an error and can retry). Runbook: set HIVE_TRUST_CF_IP / HIVE_TRUSTED_PROXIES per actual host setup; cache store must support locks (database).
- Task 6: minor (deferred): prune max(1,…) silently coerces 0 (comment); FQ Carbon class name style.
- Deferred minor: test comment "id 1" should say "lowest id"; SQLite LOWER() ASCII-only (test driver only); export offset paging can skip/dup rows inserted mid-export.
- Task 7: minor (deferred): auto-reply has no own retry; webhook URLs no SSRF filter (admin-only; runbook note); redact() on very short secrets. Queue worker scheduling is Task 9 (plan line 366) — reviewer's item 10 covered.
- Deferred minor: no test for url-encoded redaction or test() endpoint url redaction; mask shows last 4 chars of token-suffixed webhook URLs (spec as written).
- Task 8: minor (deferred): SiteExport denylist (prefer allowlist); generatedAt differs every fetch (T10/T11 ignore it when comparing); signature hex case-insensitive.
- Deferred minor: retryPending Cache::pull non-atomic / cleared before request(); applyStatus/expireSilent lock timeout still throws (callback 500, sweep aborts until next run).
- Task 9: minor (deferred): admin can revoke others' sessions but no endpoint lists them; deactivated-user re-invite has no reactivation path. Runbook (T15): app timezone UTC (02:00 UTC backups), mysqldump path, invite link 60 min, MAIL_MAILER=log writes invite token to log in dev.
- Deferred minor: admin-row lockForUpdate has no explicit orderBy('id').
- Deferred minor: success→redirect window allows a second submit; Turnstile not reset after error; zod + export in client bundle; CORS single exact origin (www / comma list); stale .env.example comment; form-options.ts dead code.
- Task 11: minor (deferred → runbook T15): queued API run can be cancelled by a push (30-min expiry backstop); report_success failure message misleading; pre-manifest files never removed; ADMIN_PATH --delete needs admin/public/.htaccess shipped (T12); SSH_KNOWN_HOSTS secret setup.
- Deferred minor: always() artisan up can lift a manual maintenance mode; cancelled run reports step "unknown"; old_manifest falls back to empty on any ssh failure (rsync then fails anyway).
- Deferred → final review fix wave: guard every workflow against empty SITE_PATH/API_PATH/ADMIN_PATH secrets (empty → cd '' / rsync into home dir). Test nit: rm segment path assertion weak.
- Deferred → before go-live: CSP header in admin .htaccess (frame-ancestors/object-src/base-uri/connect-src minimum); runbook: SESSION_DOMAIN=.hiveecommerce.com in prod, local dev env overrides, verify mod_headers on Hostinger.
- Deferred minor: generic 403 message; weak backdrop click test; middleware edge-case tests; PublishStatus opacity on first-fetch failure; reset token replaceState.
- Task 13: minor (deferred): concurrent draft edits last-write-wins (phase 2 ETag); UTC date filters/buckets; long email in list; no warning when deleting a published field key; test gaps (detail delete confirm, pagination URL).
- Deferred minor: deleting a published field then re-adding the same name is renameable until saved (server doesn't reject deleting published fields?) — final review to check.
- Deferred minor: deployments page no slow poll when idle; users page stays visible after losing admin (navigate home); single-word driver errors hidden by apiErrorMessage; last-admin mock on an editor; extra reload on nudge; extra activity request on navigation.

## Known trade-offs from the final fix wave

- The admin CSP depends on build-time hashes of Nuxt's inline scripts (admin/scripts/csp-hashes.mjs, run by npm run generate). A hand-built upload without that step shows a blank admin. Check the header on Hostinger once after the first deploy: curl -sI https://admin.hiveecommerce.com/login
- Form submit, export and deploy callback bypass maintenance mode, so for a few seconds during a backend rsync they may run against mixed old/new code.
- Anyone holding a user's password can lock that user's 2FA for 15 minutes; php artisan hive:reset-two-factor clears it.
- If a form's selected channels exist but are all disabled, nobody is notified.
- url-type fields: client accepts scheme-less input, server requires a scheme (no seeded form uses url).
- Backup failures send no notification.
