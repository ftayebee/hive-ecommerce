# Admin Panel Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up api.hiveecommerce.com (Laravel) and admin.hiveecommerce.com (Nuxt) with login, roles, 2FA, a form builder with drafts, a submissions inbox, notification channels and a minimal publish pipeline, and switch the public site's three lead forms to render from published form config and post to the API.

**Architecture:** Laravel JSON API under `/v1` with Sanctum cookie auth; a reusable draft/published/revisions model (used by forms now, by all content in phase 2); the static site pulls a build-time export (`GET /v1/export`) and is rebuilt by a GitHub Actions workflow the API dispatches. The admin is a client-only Nuxt 4 app in the site's `hx` design language with a WebGL hive on the login screen and ECharts on the dashboard.

**Tech Stack:** Laravel (latest major supporting PHP 8.3) + Sanctum + Pest + MySQL (SQLite in tests), `pragmarx/google2fa` + `bacon/bacon-qr-code`, `spatie/laravel-backup`; Nuxt 4 + Tailwind v4 + three + echarts/vue-echarts + vuedraggable@next + Vitest/@vue/test-utils/happy-dom + Playwright; GitHub Actions with SSH/rsync to Hostinger.

**Spec:** `docs/superpowers/specs/2026-12-12-admin-panel-design.md` (sections 3, 5, 6.1, 6.9, 6.10, 6.14, 7, 8.1 phase 1).

## Global Constraints

- Three apps in one repo: site at `/` (unchanged location), Laravel in `/backend`, admin in `/admin`. Root `nuxt.config.ts` ignores `backend/**` and `admin/**`.
- Addresses: site `https://hiveecommerce.com`, API `https://api.hiveecommerce.com`, admin `https://admin.hiveecommerce.com`. API routes have no `/api` prefix: paths start at `/v1`.
- Hosting is Hostinger shared: no long-running processes. Background work = cron `* * * * * php artisan schedule:run`; the scheduler runs `queue:work --stop-when-empty` every minute (`QUEUE_CONNECTION=database`).
- `composer.json` sets `config.platform.php` to `8.3.0` so nothing requires a newer PHP than the host.
- Secrets (SMTP passwords, GitHub token, export token, callback secret, SSH key, Turnstile secret) live only in the server `.env`, encrypted DB columns, or GitHub Actions secrets. Never in the repo, the static site, or the admin bundle. The API never returns a stored secret in full (mask as `••••` + last 4).
- Roles: `admin` (everything) and `editor` (forms content, submissions, publish). Admin-only: users, notification channels, activity log, "Rebuild site". 2FA is required for `admin` before any non-auth route.
- Drafts: saving never changes the published version or the export; only "Publish changes" does. Export reads published versions only.
- Public form response shape stays exactly as `public/api/submit.php` today: `{ ok: boolean, message?: string, errors?: Record<field, string> }`, with the same status codes (200 silent success for bots, 400, 413, 422, 429).
- Spam protections are kept and cannot be removed from a form: honeypot field `website` (must be empty), `elapsed` ≥ 3000 ms, 5 valid submissions per IP per 900 s, Turnstile when a secret is configured, request body < 20000 bytes, more than 3 links in any textarea rejected with "Please include no more than three links.".
- Locked fields present on every form and not removable or optional: `email` (type email, required, visible) and `consent` (type checkbox, required, visible).
- Submission statuses: `new`, `contacted`, `qualified`, `closed`, `spam`. Retention default 24 months (`HIVE_SUBMISSION_RETENTION_MONTHS=24`).
- Notification channel types in phase 1: `smtp`, `slack`, `telegram`, `webhook`. Events: `submission.created`, `deploy.failed`, `deploy.succeeded` (off by default), `login.new_device`.
- Only one site build runs at a time; a publish while one is running queues exactly one follow-up.
- Admin UI follows `design/DESIGN-SYSTEM.md` section 8 (Inter, navy `#13253A`, cream `#F7F8F2`, slate `#5B6560`, line `#E3E6DD`, panel `#0B1310`, leaf `#23964A`). WebGL pauses when the tab is hidden and is replaced by a static image under `prefers-reduced-motion`.
- The site keeps its current inner-page styling in phase 1 (restyle is phase 2). `submit.php` stays deployed for 7 days after cutover, then is removed.

## Review Focus

1. **Form published, site not yet rebuilt.** For 2 to 4 minutes after Publish, visitors still see the old form. A newly required field must not reject their submissions. The site sends the `version` it was built with; the API validates against that published revision if it is one of the last 10, else the current one. (Test in Task 5.)
2. **Draft never leaks.** A saved but unpublished form change must not affect validation or the export. (Tests in Tasks 3 and 5.)
3. **Notification failure does not lose the lead.** SMTP or webhook down → submission stored, visitor gets `ok: true`, job retries 3 times, then the failure is logged. (Test in Task 7.)
4. **Double submit.** Same IP + same form + identical field values within 60 s is stored once and notified once, and still returns `ok: true`. (Test in Task 5.)
5. **Publish storms and lost callbacks.** Pressing Publish 5 times while a build runs yields one running and one queued deployment; a deployment `running` for more than 30 minutes is marked `failed` by the scheduler and the queued one is dispatched. (Tests in Task 8.)

---

## File Structure

```
backend/                                 Laravel app (new)
  app/Concerns/HasDrafts.php             draft/publish/discard/restore on any model
  app/Models/{User,Form,Revision,Submission,NotificationChannel,Deployment,ActivityLog,UserDevice}.php
  app/Forms/FormSchema.php               validates form config JSON (admin side)
  app/Forms/SubmissionRules.php          builds Laravel rules from a published form config
  app/Forms/SpamGuard.php                honeypot / elapsed / rate limit / turnstile / dedupe
  app/Notifications/Dispatcher.php       event → channels → queued jobs
  app/Notifications/Message.php
  app/Notifications/Drivers/{ChannelDriver,SmtpDriver,SlackDriver,TelegramDriver,WebhookDriver}.php
  app/Jobs/SendChannelMessage.php
  app/Publishing/{PublishService,GitHubDispatcher,SiteExport}.php
  app/Support/Activity.php
  app/Http/Controllers/V1/*.php          one controller per resource
  app/Http/Middleware/{EnsureTwoFactor,EnsureRole}.php
  app/Console/Commands/{CreateAdmin,ImportLeads,PruneSubmissions,ExpireDeployments}.php
  database/seeders/data/forms.json       the three current forms, exact copy of today's fields
  routes/api.php
  tests/Feature/... tests/Unit/...
admin/                                   Nuxt 4 client-only app (new)
  app/composables/{useApi,useAuth,useDraftResource}.ts
  app/middleware/auth.global.ts
  app/layouts/default.vue  app/layouts/bare.vue
  app/components/{PublishStatus,DraftBar,DataTable,FieldEditor,FieldList,LeadsChart}.vue
  app/webgl/{hive.ts,HiveBackdrop.client.vue}
  app/pages/{login,two-factor,forgot-password,reset-password,index,account,notifications,deployments,users,activity}.vue
  app/pages/forms/{index,[key]}.vue  app/pages/submissions/{index,[id]}.vue
  tests/unit/*.test.ts  tests/e2e/*.spec.ts
site (existing root)
  app/types/forms.ts                     FormField, FormConfig, SiteExport types (new)
  app/data/export.ts                     loads + zod-validates the export (new)
  app/data/generated/site-export.json    committed seed export (new)
  app/components/form/LeadForm.vue       renders any form from config (new)
  app/components/form/FormField.vue      + multiselect, radio (modify)
  app/composables/useLeadForm.ts         rules from config, API endpoint, version (modify)
  app/components/form/{ContactForm,AuditForm}.vue  (delete)
  tools/fetch-export.mjs                 prebuild export fetch (new)
  tools/deploy/{manifest.mjs,callback.mjs} + tests (new)
.github/workflows/{ci,site-publish,deploy-backend,deploy-admin}.yml (new)
docs/deploy/ADMIN-PHASE1-RUNBOOK.md      owner + server steps (new)
```

---

### Task 1: Laravel scaffold, routing, CORS and Sanctum

**Files:**
- Create: `backend/` (via `composer create-project laravel/laravel backend`), `backend/config/hive.php`
- Modify: `backend/bootstrap/app.php`, `backend/config/cors.php`, `backend/config/sanctum.php`, `backend/.env.example`, `backend/phpunit.xml`, `nuxt.config.ts` (root: add `ignore: ['backend/**', 'admin/**']`)
- Test: `backend/tests/Feature/HealthTest.php`

**Interfaces:**
- Produces: `GET /v1/health` → `200 {"ok":true}`; config keys `hive.site_url`, `hive.admin_url`, `hive.retention_months` (24), `hive.export_token`, `hive.deploy_callback_secret`, `hive.github.{token,repo,workflow,ref}`, `hive.turnstile.{site_key,secret}`. Pest with SQLite `:memory:`.

- [ ] **Step 1:** Create the project, install Sanctum (`php artisan install:api`), Pest, set `config.platform.php = 8.3.0`, `apiPrefix: ''` in `withRouting`, `statefulApi()` middleware.
- [ ] **Step 2: Write the failing test**

```php
it('answers health on /v1/health without an /api prefix', function () {
    $this->getJson('/v1/health')->assertOk()->assertExactJson(['ok' => true]);
    $this->getJson('/api/v1/health')->assertNotFound();
});
it('allows CORS only from the site and admin origins', function () {
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->options('/v1/health')
        ->assertHeader('Access-Control-Allow-Origin', 'https://admin.hiveecommerce.com')
        ->assertHeader('Access-Control-Allow-Credentials', 'true');
    $this->withHeaders(['Origin' => 'https://evil.test'])->options('/v1/health')
        ->assertHeaderMissing('Access-Control-Allow-Origin');
});
```

- [ ] **Step 3:** Run `cd backend && php artisan test --filter=HealthTest`; expect FAIL (404).
- [ ] **Step 4:** Add the route; `cors.php`: paths `['v1/*','sanctum/csrf-cookie']`, origins from `HIVE_SITE_URL`, `HIVE_ADMIN_URL`, `supports_credentials: true`. `.env.example`: `SESSION_DOMAIN=.hiveecommerce.com`, `SANCTUM_STATEFUL_DOMAINS=admin.hiveecommerce.com,localhost:3100`, `SESSION_DRIVER=database`, `QUEUE_CONNECTION=database`, all `HIVE_*` keys empty.
- [ ] **Step 5:** Run tests; expect PASS. Run root `npm run typecheck`; expect exit 0 (proves the site ignores the new folders).
- [ ] **Step 6: Commit** `git add backend nuxt.config.ts && git commit -m "Add Laravel API scaffold with v1 routing and CORS"`

### Task 2: Users, roles, login, 2FA, password reset, devices

**Files:**
- Create: migrations for `users.role`, `users.two_factor_secret`, `users.two_factor_confirmed_at`, `users.deactivated_at`, `user_devices`; `app/Http/Controllers/V1/AuthController.php`, `TwoFactorController.php`; `app/Http/Middleware/{EnsureTwoFactor,EnsureRole}.php`; `app/Models/UserDevice.php`; `app/Events/NewDeviceLogin.php`; `app/Console/Commands/CreateAdmin.php`
- Test: `backend/tests/Feature/AuthTest.php`, `TwoFactorTest.php`

**Interfaces:**
- Produces:
  - `POST /v1/auth/login {email,password,remember?}` → `200 {user, twoFactorRequired: bool}`; throttled 5/min per email+IP; deactivated users get 422.
  - `POST /v1/auth/two-factor {code}` → `200 {user}`; sets session `two_factor_passed=true`.
  - `POST /v1/auth/logout`, `GET /v1/auth/me` → `{id,name,email,role,twoFactorEnabled}`.
  - `POST /v1/auth/forgot-password {email}` (always 200), `POST /v1/auth/reset-password {token,email,password,password_confirmation}`. Reset link points to `{hive.admin_url}/reset-password?token=…&email=…`.
  - `POST /v1/me/two-factor` → `{secret, otpauthUrl, qrSvg}`; `POST /v1/me/two-factor/confirm {code}`; `DELETE /v1/me/two-factor {password}` (refused for admins: 422).
  - Middleware aliases `two-factor` (403 `{"message":"two_factor_required"}` when the user has 2FA confirmed and the session has not passed it, or when role is admin and 2FA is not set up yet: 403 `{"message":"two_factor_setup_required"}`, except routes under `/v1/me/two-factor` and `/v1/auth/*`) and `role:admin`.
  - `User::isAdmin(): bool`. Event `NewDeviceLogin(User $user, string $ip, string $userAgent)` fired when the `hive_device` cookie (random 40 chars, 5 years, httpOnly) is not in `user_devices` for that user.
  - `php artisan hive:create-admin {email} {name}` prompts for a password.

- [ ] **Step 1: Write the failing tests** (`AuthTest`): `logs in and returns twoFactorRequired=false for an editor without 2FA`; `rejects wrong password with 422 and throttles the 6th attempt with 429`; `rejects deactivated user`; `admin without 2FA gets 403 two_factor_setup_required on /v1/forms but can reach /v1/me/two-factor`; `fires NewDeviceLogin on first login and not on second login with the same hive_device cookie` (use `Event::fake`). (`TwoFactorTest`): `confirms setup with a valid TOTP code from Google2FA::getCurrentOtp`; `login of a 2FA user requires /v1/auth/two-factor before /v1/auth/me returns 200 on protected routes`; `invalid code returns 422`; `admin cannot disable 2FA`.
- [ ] **Step 2:** Run `php artisan test --filter='AuthTest|TwoFactorTest'`; expect FAIL.
- [ ] **Step 3:** Implement. `two_factor_secret` uses the `encrypted` cast. Session-based login via `Auth::guard('web')`.
- [ ] **Step 4:** Run tests; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add admin auth with roles, TOTP 2FA and new-device events"` (stage only `backend/`).

### Task 3: Drafts, revisions and activity log

**Files:**
- Create: `app/Concerns/HasDrafts.php`, `app/Models/Revision.php` + migration (`revisionable_type`, `revisionable_id`, `data` json, `user_id`, `created_at`), `app/Support/Activity.php`, `app/Models/ActivityLog.php` + migration (`user_id`, `action`, `subject_type`, `subject_id`, `summary`, `created_at`)
- Test: `backend/tests/Unit/HasDraftsTest.php` (uses a throwaway test model + table created in the test)

**Interfaces:**
- Produces (trait on any model with columns `draft_data json null`, `published_data json null`, `published_version unsigned int default 0`, `published_at timestamp null`, `draft_updated_by fk null`, `draft_updated_at timestamp null`; `revisions` also has a `version` column):
  - `saveDraft(array $data, User $by): void`
  - `publish(User $by): void`: if a draft exists, stores the current `published_data` (if any) as a `Revision` with its `version`, copies the draft to `published_data`, increments `published_version`, clears the draft, sets `published_at`; logs `published`.
  - `publishedConfigForVersion(int $version, int $lookback = 10): ?array`: the current published data when `$version` equals `published_version`, the matching revision's data when it is among the last `$lookback` revisions, else null.
  - `discardDraft(User $by): void`, `hasDraft(): bool`, `restoreRevision(Revision $r, User $by): void` (copies revision data into the draft only).
  - `editable(): array` = draft ?? published.
  - `revisions(): MorphMany` ordered newest first.
  - `scopeWithDrafts($q)` → models where `draft_data` is not null.
  - `Activity::log(string $action, ?Model $subject, string $summary, ?User $by = null): void` (defaults to `auth()->user()`).

- [ ] **Step 1: Write the failing tests:**

```php
it('keeps published data untouched when a draft is saved', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    expect($m->fresh()->published_data)->toBe(['a' => 1])
        ->and($m->fresh()->editable())->toBe(['a' => 2])
        ->and($m->fresh()->hasDraft())->toBeTrue();
});
it('publishes the draft and keeps the old version as a revision', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    $m->publish($this->user);
    $m->refresh();
    expect($m->published_data)->toBe(['a' => 2])->and($m->hasDraft())->toBeFalse()
        ->and($m->revisions()->first()->data)->toBe(['a' => 1]);
    expect(ActivityLog::where('action', 'published')->count())->toBe(1);
});
it('restores a revision into the draft only', function () { /* published stays ['a'=>2], draft becomes ['a'=>1] */ });
it('finds published data by version', function () { /* after two publishes: version 2 → current, version 1 → revision data, version 99 → null */ });
it('discards a draft', function () { /* hasDraft false, published unchanged */ });
```

- [ ] **Step 2:** Run `php artisan test --filter=HasDraftsTest`; expect FAIL.
- [ ] **Step 3:** Implement the trait, Revision, Activity.
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add draft/publish/revision model and activity log"`

### Task 4: Forms: schema, seed and admin endpoints

**Files:**
- Create: `app/Models/Form.php` (uses `HasDrafts`; columns `key` unique, `built_in` bool + draft columns), migration, `app/Forms/FormSchema.php`, `database/seeders/FormSeeder.php`, `database/seeders/data/forms.json`, `app/Http/Controllers/V1/FormController.php`, `app/Http/Resources/FormResource.php`
- Test: `backend/tests/Feature/FormAdminTest.php`, `backend/tests/Unit/FormSchemaTest.php`, `backend/tests/Feature/FormSeedMatchesSiteTest.php`

**Interfaces:**
- Form config JSON (the contract shared with the site and admin, mirrored in `app/types/forms.ts` in Task 10 and admin types in Task 13):

```ts
type FieldType = 'text'|'email'|'tel'|'url'|'textarea'|'select'|'multiselect'|'checkbox'|'radio'
interface FormField { name: string; type: FieldType; label: string; placeholder?: string; help?: string;
  required: boolean; visible: boolean; width: 'full'|'half'; options?: string[]; min?: number; max?: number;
  step: number; /* 1-based */ locked?: boolean; autocomplete?: string; requiredMessage?: string }
interface FormConfig { key: string; title: string; submitLabel: string; successMessage: string;
  redirect?: string; steps: { title: string; submitLabel?: string }[]; fields: FormField[];
  notifyChannels: number[]; /* empty = every channel subscribed to submission.created */
  notifyEmails: string[]; autoReply: { enabled: boolean; subject: string; body: string } }
```

- `FormSchema::validate(array $config): array` returns the normalised config or throws `ValidationException`. Rules: `name` matches `/^[a-zA-Z][a-zA-Z0-9_]{0,39}$/`, unique; reserved names `website`, `elapsed`, `turnstile`, `page`, `form`, `version` refused; `email` and `consent` present with `locked=true, required=true, visible=true` (forced, not just checked); `options` required (1–50 items, each ≤ 120 chars) for select/multiselect/radio; `max` ≤ 3000; `step` between 1 and `count(steps)`; at most 40 fields.
- `forms.json` reproduces today's three forms exactly: `contact` (name, email, company [half], interest [select, half, serviceInterests options], message [textarea, required, min 10, max 3000], consent), `service-inquiry` (name, email, message [label "What would you like help with?", min 10], consent; service context arrives as hidden `service`, see Task 5), `growth-audit` (two steps: step 1 name "Full name", email "Work email", store [required, placeholder "amazon.com/stores/yourbrand"], marketplace [select, required, requiredMessage "Please choose your main marketplace."]; step 2 revenue, adSpend [half each], challenge, message "Anything else?", source, consent; `redirect: "/growth-audit/thank-you/"`). Labels, options and messages copied from `app/components/form/*.vue` and `app/data/form-options.ts`.
- Endpoints (auth + two-factor): `GET /v1/forms` → list `{key,title,builtIn,hasDraft,publishedAt,updatedBy}`; `GET /v1/forms/{key}` → `{key, published, draft, publishedAt, revisions:[{id,createdAt,user}]}`; `POST /v1/forms {key,title}` (new non-built-in form with locked fields); `PUT /v1/forms/{key}/draft {config}`; `POST /v1/forms/{key}/publish` (also calls `PublishService::request` from Task 8, stubbed until then by binding an interface `App\Publishing\PublishesSite` with method `request(?User $by, string $reason): ?Deployment`); `DELETE /v1/forms/{key}/draft`; `POST /v1/forms/{key}/revisions/{revision}/restore`; `DELETE /v1/forms/{key}` (refused for built-in: 422).

- [ ] **Step 1: Write the failing tests:** `FormSchemaTest`: `forces email and consent locked/required/visible`, `rejects reserved field names`, `rejects select without options`, `rejects step beyond steps count`, `rejects duplicate names`. `FormAdminTest`: `saving a draft does not change published config`, `publish moves draft to published and requests a site publish` (fake `PublishesSite`), `editor can publish`, `cannot delete a built-in form`, `unauthenticated gets 401`. `FormSeedMatchesSiteTest`:

```php
it('seeds forms identical to the site seed export', function () {
    $this->seed(FormSeeder::class);
    $site = json_decode(file_get_contents(base_path('../app/data/generated/site-export.json')), true);
    foreach (Form::all() as $f) {
        expect(Arr::except($site['forms'][$f->key], ['version']))->toEqual($f->published_data);
    }
});
```
  (This test is skipped until Task 10 creates the seed file: mark with `->skip(! file_exists(...))`.)
- [ ] **Step 2:** Run `php artisan test --filter='FormSchemaTest|FormAdminTest'`; expect FAIL.
- [ ] **Step 3:** Implement model, schema, seeder (seeded forms are published with `published_version = 1`, no draft), controller.
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add form builder model, schema validation and admin endpoints"`

### Task 5: Public submission endpoint

**Files:**
- Create: `app/Models/Submission.php` + migration (`form_key`, `data` json, `status` default `new`, `notes` text null, `page`, `ip_hash`, `user_agent`, `form_version` null, `dedupe_hash` index, `import_hash` unique null, timestamps), `app/Forms/SubmissionRules.php`, `app/Forms/SpamGuard.php`, `app/Http/Controllers/V1/SubmitController.php`, `app/Events/SubmissionReceived.php`
- Test: `backend/tests/Feature/SubmitTest.php`

**Interfaces:**
- Consumes: `Form` published config and `revisions()` (Task 3/4).
- Produces: `POST /v1/forms/{key}/submit` (no auth, CORS from site origin). Body: field values + `website`, `elapsed`, `turnstile`, `page`, `version`, optional `service`. `version` = the `published_version` the site was built with (Task 3; the seeder leaves seeded forms at version 1). Validates against `publishedConfigForVersion($version)`, falling back to the current published config when that returns null or `version` is missing. Stores only fields defined in that config plus `service` (≤ 120 chars) for `service-inquiry`. Fires `SubmissionReceived(Submission $s)` once per stored submission.
- `SubmissionRules::for(array $config): array` (Laravel rules + messages using `requiredMessage` or "Please enter {label lowercased}." / "Please confirm consent." / "Please enter a valid email address.").
- `SpamGuard::check(Request $r): ?JsonResponse` returns the early response (silent 200, 400 Turnstile "Verification failed. Please refresh the page and try again.", 413 "Request too large.", 429 "Too many submissions. Please try again later or email us directly.") or null.

- [ ] **Step 1: Write the failing tests** (seed forms first): `stores a valid contact submission and returns ok`; `returns 422 with field errors in the old shape` (assert `errors.message` = "Please add a little more detail (at least 10 characters)." for a 5-char message, `message` = "Please check the highlighted fields."); `honeypot filled returns 200 ok and stores nothing`; `elapsed 2000 returns 200 ok and stores nothing`; `6th valid submission from same IP in 15 min returns 429`; `more than three links in a textarea is rejected`; `body over 20000 bytes returns 413`; `turnstile secret set and token invalid returns 400` (`Http::fake` siteverify); `unknown form returns 404 {ok:false}`; `ignores keys not in config`;

```php
it('validates against the version the site was built with', function () {
    $form = Form::where('key', 'contact')->first();
    $cfg = $form->published_data;
    $cfg['fields'][] = ['name' => 'phone', 'type' => 'tel', 'label' => 'Phone', 'required' => true,
        'visible' => true, 'width' => 'full', 'step' => 1];
    $form->saveDraft($cfg, $this->admin); $form->publish($this->admin); // version 2 requires phone
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 1]))->assertOk();
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 2]))->assertStatus(422);
});
it('ignores unpublished drafts', function () { /* draft adds required field; submit with current version passes */ });
it('stores an identical resubmission within 60 seconds only once', function () {
    Event::fake([SubmissionReceived::class]);
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);
    expect(Submission::count())->toBe(1);
    Event::assertDispatchedTimes(SubmissionReceived::class, 1);
});
```
  (`validContact(array $over = [])` helper in `tests/Pest.php` returns a valid payload with `elapsed => 5000`, `website => ''`, `version => 1`.)
- [ ] **Step 2:** Run `php artisan test --filter=SubmitTest`; expect FAIL.
- [ ] **Step 3:** Implement. Rate limit via `RateLimiter` key `submit:{ip_hash}` hit only for valid submissions; `ip_hash = sha256(ip . APP_KEY)`; `dedupe_hash = sha256(form_key . ip_hash . canonical json of stored data)` looked up within 60 s; IP from `CF-Connecting-IP` then `REMOTE_ADDR`.
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add public form submission endpoint with spam guards and versioned validation"`

### Task 6: Submissions admin, CSV export, import and retention

**Files:**
- Create: `app/Http/Controllers/V1/SubmissionController.php`, `app/Http/Resources/SubmissionResource.php`, `app/Console/Commands/ImportLeads.php`, `app/Console/Commands/PruneSubmissions.php`, `app/Http/Controllers/V1/DashboardController.php`
- Modify: `routes/console.php` (schedule prune daily 03:00)
- Test: `backend/tests/Feature/SubmissionAdminTest.php`, `ImportLeadsTest.php`, `DashboardTest.php`

**Interfaces:**
- Produces: `GET /v1/submissions?form=&status=&q=&from=&to=&page=` (25 per page, newest first; `q` searches name, email, company, message inside `data`); `GET /v1/submissions/{id}` (includes the form's field labels for display); `PATCH /v1/submissions/{id} {status?, notes?}` (logs activity on status change); `DELETE /v1/submissions/{id}`; `GET /v1/submissions/export.csv` (same filters; columns: id, form, status, created_at, page, then every field name seen in the filtered rows); `GET /v1/dashboard` → `{leads:{thisWeek,lastWeek,daily:[{date:'YYYY-MM-DD',count}] (last 30 days, zero-filled)}, latestSubmissions:[5], pendingDrafts:int, lastDeployment:Deployment|null}` (`lastDeployment` null until Task 8).
- `php artisan hive:import-leads {path}` reads `leads.jsonl` lines `{form, at, ...fields}`; `import_hash = sha256(line)` makes reruns idempotent; prints `Imported N, skipped M`.
- `php artisan hive:prune-submissions` deletes submissions older than `hive.retention_months`.

- [ ] **Step 1: Write the failing tests:** filters by form/status/q; pagination meta; status change writes ActivityLog; CSV has header row with union of field names and correct row count; editor can delete; import of a 3-line fixture creates 3, rerun creates 0, `created_at` equals `at`; prune deletes a 25-month-old row and keeps a 23-month-old row; dashboard zero-fills 30 days.
- [ ] **Step 2:** Run `php artisan test --filter='SubmissionAdminTest|ImportLeadsTest|DashboardTest'`; expect FAIL.
- [ ] **Step 3:** Implement. CSV streamed with `response()->streamDownload`, cells beginning with `= + - @` prefixed with `'` (CSV injection).
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add submissions inbox API, CSV export, lead import and retention"`

### Task 7: Notification channels

**Files:**
- Create: `app/Models/NotificationChannel.php` + migration (`type`, `name`, `enabled`, `config` encrypted:array, `events` json, `forms` json null, `is_default_mailer` bool), `app/Notifications/{Dispatcher,Message}.php`, `app/Notifications/Drivers/{ChannelDriver,SmtpDriver,SlackDriver,TelegramDriver,WebhookDriver}.php`, `app/Jobs/SendChannelMessage.php`, `app/Listeners/{NotifySubmission,NotifyDeployment,NotifyNewDevice}.php`, `app/Mail/AutoReply.php`, `app/Http/Controllers/V1/NotificationChannelController.php`
- Test: `backend/tests/Feature/NotificationChannelTest.php`, `backend/tests/Unit/DispatcherTest.php`

**Interfaces:**
- Driver contract: `interface ChannelDriver { public function send(array $config, Message $m): void; }` (throws on failure). `Message(string $title, array $lines /* label => value */, ?string $url = null, ?string $replyTo = null)`.
- Config per type: smtp `{host, port, encryption: ssl|tls|none, username, password, from_address, from_name, to: string[]}`; slack `{webhook_url}`; telegram `{bot_token, chat_id}`; webhook `{url, secret?}` (POST JSON `{event, title, lines, url, sentAt}` with header `X-Hive-Signature: sha256=<hmac>` when `secret` set).
- `Dispatcher::dispatch(string $event, Message $m, ?string $formKey = null, array $extraEmails = []): void` queues `SendChannelMessage(channelId, Message)` for each enabled channel whose `events` contains `$event` and (when `$formKey` given) whose `forms` is null or contains it. For `submission.created`, if the form's `notifyChannels` is non-empty only those channels are used; `notifyEmails` are added to SMTP `to`.
- `SendChannelMessage`: `$tries = 3`, `$backoff = [60, 300]`; `failed()` writes `ActivityLog` action `notification_failed`.
- Auto-reply: when the form's `autoReply.enabled`, queue `AutoReply` mail to the submitter through the `is_default_mailer` SMTP channel, else the app mailer; body supports `{name}`.
- Endpoints (admin only): `GET /v1/notification-channels` (secrets masked: `password`, `bot_token`, `secret`, `webhook_url` shown as `••••` + last 4); `POST`; `PATCH /{id}` (a masked value sent back unchanged keeps the stored secret); `DELETE /{id}`; `POST /{id}/test` → sends synchronously, returns `{ok:true}` or `422 {ok:false, message:<driver error>}`.

- [ ] **Step 1: Write the failing tests:** `DispatcherTest`: routes by event; respects `forms` filter; respects form `notifyChannels`; adds `notifyEmails` to SMTP recipients; disabled channel skipped. `NotificationChannelTest`: `secrets are encrypted at rest` (raw DB column does not contain the password), `API masks secrets`, `PATCH with masked value keeps secret`, `test endpoint reports driver error` (`Http::fake` 500 for slack), `editor gets 403`;

```php
it('keeps the submission when every channel fails', function () {
    Http::fake(['*' => Http::response('down', 500)]);
    NotificationChannel::factory()->slack()->create(['events' => ['submission.created']]);
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);
    expect(Submission::count())->toBe(1);
    // run the queue: job fails 3 times, then activity logged
    $this->artisan('queue:work --stop-when-empty --tries=3');
    expect(ActivityLog::where('action', 'notification_failed')->count())->toBe(1);
});
```
- [ ] **Step 2:** Run `php artisan test --filter='NotificationChannelTest|DispatcherTest'`; expect FAIL.
- [ ] **Step 3:** Implement. SMTP driver builds a Symfony `EsmtpTransport` from the channel config per send (not the global mailer). Slack: POST `{text}` with title bold and lines. Telegram: `https://api.telegram.org/bot{token}/sendMessage` with `parse_mode=HTML`, values HTML-escaped.
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add notification channels with SMTP, Slack, Telegram and webhook drivers"`

### Task 8: Publish pipeline API and export

**Files:**
- Create: `app/Models/Deployment.php` + migration (`status`: queued|running|success|failed, `reason`, `user_id` null, `run_url` null, `message` null, `dispatched_at`, `started_at`, `finished_at`), `app/Publishing/{PublishService,GitHubDispatcher,SiteExport}.php`, `app/Http/Controllers/V1/{PublishController,DeploymentController,ExportController,DraftsController}.php`, `app/Console/Commands/ExpireDeployments.php`
- Modify: `AppServiceProvider` (bind `PublishesSite` → `PublishService`), `routes/console.php` (expire every 5 minutes)
- Test: `backend/tests/Feature/PublishTest.php`, `ExportTest.php`

**Interfaces:**
- `PublishService implements PublishesSite`: `request(?User $by, string $reason): ?Deployment`, decided in this order: (1) an undispatched `queued` deployment exists → return it, no new row; (2) a dispatched deployment is still `queued` or `running` → create one undispatched `queued` deployment; (3) otherwise → create a `queued` deployment, dispatch it at once via `GitHubDispatcher::dispatch(Deployment)` and set `dispatched_at`. Run inside a DB transaction with a lock so concurrent clicks cannot create two. `onFinished(Deployment $d)`: dispatch the undispatched queued deployment if any; fire `deploy.succeeded` / `deploy.failed` notifications.
- `GitHubDispatcher::dispatch(Deployment $d): void` → `POST https://api.github.com/repos/{hive.github.repo}/actions/workflows/{hive.github.workflow}/dispatches` with `Authorization: Bearer {token}`, body `{ref: hive.github.ref, inputs: {deployment_id: "<id>"}}`; non-2xx → deployment `failed` with message.
- `POST /v1/deployments/{id}/status` (no session; header `X-Hive-Signature: sha256=` + HMAC-SHA256 of the raw body with `hive.deploy_callback_secret`; body `{status: running|success|failed, runUrl?, message?}`); bad signature → 401. Transitions only forward (queued→running→success|failed).
- `POST /v1/publish {reason?}` (admin only: the "Rebuild site" button) → `202 Deployment`. `GET /v1/deployments` (20 newest), `GET /v1/deployments/current` → the running or dispatched one, else the latest. `GET /v1/drafts` → `[{type:'form', key, title, draftUpdatedAt, draftUpdatedBy}]`.
- `GET /v1/export` (header `Authorization: Bearer {hive.export_token}`, constant-time compare; else 401) → `SiteExport::build()`:

```json
{ "schema": 1, "generatedAt": "<ISO8601>",
  "settings": { "siteName": "Hive Ecommerce", "turnstileSiteKey": "<hive.turnstile.site_key>", "apiBase": "<APP_URL>" },
  "forms": { "<key>": { "...FormConfig": "published only", "version": 1 } } }
```
- `hive:expire-deployments`: `running` or dispatched `queued` older than 30 minutes → `failed` with message "No status from the build for 30 minutes."; then `onFinished`.

- [ ] **Step 1: Write the failing tests:** `PublishTest`:

```php
it('runs one build at a time and queues exactly one follow-up', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    foreach (range(1, 5) as $i) app(PublishService::class)->request($this->admin, "click $i");
    expect(Deployment::count())->toBe(2)
        ->and(Deployment::whereNotNull('dispatched_at')->count())->toBe(1);
    Http::assertSentCount(1);
});
it('dispatches the queued build when the running one finishes', function () { /* signed callback success → second dispatched, Http sent 2 */ });
it('rejects a callback with a bad signature', function () { /* 401, status unchanged */ });
it('expires a deployment silent for 30 minutes and dispatches the queued one', function () {
    /* travel 31 minutes, run hive:expire-deployments, first failed with the exact message, second dispatched */ });
it('marks a deployment failed when GitHub refuses the dispatch', function () { /* 422 from GitHub → failed, message contains status */ });
it('notifies deploy.failed', function () { /* Event/Bus fake: SendChannelMessage queued for a channel subscribed to deploy.failed */ });
```
  `ExportTest`: 401 without token and with wrong token; contains only published form data (a draft change is absent); each form has `version`; `settings.turnstileSiteKey` from config. Drafts endpoint lists a form with a draft.
- [ ] **Step 2:** Run `php artisan test --filter='PublishTest|ExportTest'`; expect FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the whole suite `php artisan test`; expect PASS (including `FormAdminTest` now using the real binding with `Http::fake`).
- [ ] **Step 5: Commit** `git commit -m "Add publish pipeline, deployment callbacks and site export"`

### Task 9: Users admin, sessions, activity and backups

**Files:**
- Create: `app/Http/Controllers/V1/{UserController,SessionController,ActivityController}.php`, `app/Mail/Invitation.php`
- Modify: `config/backup.php` (spatie, DB only, keep 14 daily), `routes/console.php` (backup 02:00, `backup:clean` 02:30, `queue:work --stop-when-empty` every minute, `hive:prune-submissions` 03:00, `hive:expire-deployments` every 5 min)
- Test: `backend/tests/Feature/UserAdminTest.php`, `SessionTest.php`, `ScheduleTest.php`

**Interfaces:**
- `GET /v1/users`, `POST /v1/users {name,email,role}` (sends invitation mail with a password-set link to `{admin_url}/reset-password?token=…&email=…&invite=1`), `PATCH /v1/users/{id} {name?,role?}`, `DELETE /v1/users/{id}` = deactivate (sets `deactivated_at`, deletes their sessions). An admin cannot deactivate or demote themselves, and the last active admin cannot be demoted or deactivated (422).
- `GET /v1/me/sessions` → `[{id, ipAddress, userAgent, lastActivity, current}]`; `DELETE /v1/me/sessions/{id}`; `PUT /v1/me/password {current_password,password,password_confirmation}`.
- `GET /v1/activity?user=&action=&page=` (admin only).

- [ ] **Step 1: Write the failing tests:** invite creates user and sends `Invitation` (Mail fake); editor gets 403 on users; last-admin guard; deactivate kills sessions; sessions list marks current; deleting another session removes the row; activity filter; `ScheduleTest` asserts the schedule contains each command with its frequency (`Schedule::events()` expressions).
- [ ] **Step 2:** Run `php artisan test --filter='UserAdminTest|SessionTest|ScheduleTest'`; expect FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the whole suite; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add user management, sessions, activity log API and scheduled jobs"`

### Task 10: Site renders forms from the export and posts to the API

**Files:**
- Create: `app/types/forms.ts`, `app/data/export.ts`, `app/data/generated/site-export.json`, `app/components/form/LeadForm.vue`, `tools/fetch-export.mjs`, `tools/fetch-export.test.mjs`
- Modify: `app/composables/useLeadForm.ts`, `app/components/form/FormField.vue` (add `multiselect` as a checkbox group and `radio`), `app/pages/contact.vue`, `app/pages/growth-audit/index.vue`, `app/pages/services/[category]/[service].vue`, `nuxt.config.ts` (`runtimeConfig.public.apiBase` from `NUXT_PUBLIC_API_BASE`, default `https://api.hiveecommerce.com`; remove `formEndpoint`; `turnstileSiteKey` falls back to the export's), `package.json` (`"generate": "node tools/fetch-export.mjs && nuxt generate"`, `"test:tools": "node --test tools"`)
- Delete: `app/components/form/ContactForm.vue`, `app/components/form/AuditForm.vue`

**Interfaces:**
- Consumes: export shape from Task 8; `FormConfig` from Task 4.
- Produces:
  - `siteExport: SiteExport` and `getForm(key: string): FormConfig & { version: number }` (throws at build if missing) from `app/data/export.ts`, validated with zod (build fails on invalid export).
  - `<FormLeadForm form-key="contact|service-inquiry|growth-audit" :context="{ service?: string }" :light? :compact? />` renders steps (progress "Step n / N" when more than one step, "Continue" validates only the current step's fields), half-width fields in a 2-column grid from `sm`, hidden `visible:false` fields, success panel with `successMessage`, or `navigateTo(redirect)`. Keeps today's markup/classes from the deleted components so the pages look the same.
  - `useLeadForm(config: FormConfig & {version:number}, context?: Record<string,string>)`: rules derived from fields (required, email, url, min, max, requiredMessage), posts to `${apiBase}/v1/forms/${config.key}/submit` with `version` and context; response handling unchanged.
  - `tools/fetch-export.mjs`: if `HIVE_API_URL` and `HIVE_EXPORT_TOKEN` are set, GET `${HIVE_API_URL}/v1/export`, require `schema === 1` and a `forms` object, write pretty JSON to `app/data/generated/site-export.json`; otherwise print "Using committed site-export.json" and exit 0. Non-2xx or invalid JSON → exit 1 with the status in the message.
- The committed `site-export.json` holds the same three forms as `backend/database/seeders/data/forms.json` with `version: 1` (un-skip `FormSeedMatchesSiteTest` from Task 4).

- [ ] **Step 1: Write the failing tests** `tools/fetch-export.test.mjs` (node:test, local `http.createServer`): writes file on 200 valid export; exits 1 on 401; exits 1 when `schema` is 2; leaves the file untouched and exits 0 with no env vars.
- [ ] **Step 2:** Run `npm run test:tools`; expect FAIL.
- [ ] **Step 3:** Implement the script, types, export loader, `LeadForm`, composable changes; swap the three pages to `FormLeadForm`; delete the old components.
- [ ] **Step 4:** Run `npm run test:tools` (PASS), `npm run typecheck` (exit 0), `cd backend && php artisan test --filter=FormSeedMatchesSiteTest` (PASS, no longer skipped).
- [ ] **Step 5:** Run the dev site and the API locally (`php artisan serve --port=8000`, `NUXT_PUBLIC_API_BASE=http://localhost:8000`, add `http://localhost:3000` to `HIVE_SITE_URL` for CORS in local `.env`). In the browser: contact page, a service page and the growth audit (both steps) look as before; a submission appears in `submissions`; a too-short message shows the server error under the field; the audit redirects to the thank-you page.
- [ ] **Step 6: Commit** `git commit -m "Render lead forms from the published form config and post to the API"`

### Task 11: Deploy tooling and GitHub Actions

**Files:**
- Create: `tools/deploy/manifest.mjs`, `tools/deploy/manifest.test.mjs`, `tools/deploy/callback.mjs`, `tools/deploy/callback.test.mjs`, `.github/workflows/{ci,site-publish,deploy-backend,deploy-admin}.yml`
- Test: the two `*.test.mjs` files (`npm run test:tools`)

**Interfaces:**
- `manifest.mjs build <dir>` prints JSON `{files: string[]}` (POSIX relative paths, sorted). `manifest.mjs stale <old.json> <new.json>` prints one path per line that is in old and not in new. Paths outside `public_html`, absolute paths, `..` segments and `.htaccess` at the root are never emitted.
- `callback.mjs <status> [message]` reads `DEPLOYMENT_ID`, `HIVE_API_URL`, `DEPLOY_CALLBACK_SECRET`, `GITHUB_SERVER_URL`/`GITHUB_REPOSITORY`/`GITHUB_RUN_ID` (for `runUrl`), POSTs the signed body (same HMAC as Task 8). No `DEPLOYMENT_ID` → prints "No deployment id, skipping callback" and exits 0.
- `site-publish.yml`: triggers `workflow_dispatch` (input `deployment_id`, string, optional) and `push` to `main` excluding `backend/**`, `admin/**`, `docs/**`. Concurrency group `site-publish`, `cancel-in-progress: false`. Steps: callback `running` → checkout → Node 22 → `npm ci` → `npm run generate` (env `HIVE_API_URL`, `HIVE_EXPORT_TOKEN`) → build manifest → fetch old manifest (`ssh … cat $SITE_PATH/.deploy-manifest.json || echo '{"files":[]}'`) → `rsync -az .output/public/ $SITE_PATH/` (no `--delete`) → remove stale paths over SSH (`cd $SITE_PATH && xargs -r rm -f --` then prune empty dirs) → upload new manifest → callback `success`; on failure callback `failed` with the failed step name.
- `deploy-backend.yml`: push to `main` on `backend/**`: `composer install --no-dev -o` (PHP 8.3) → rsync `backend/` to `$API_PATH` excluding `.env`, `storage/`, `tests/` → SSH: `php artisan migrate --force && php artisan config:cache && php artisan route:cache && php artisan event:cache`.
- `deploy-admin.yml`: push to `main` on `admin/**`: `npm ci && npm run generate` in `admin/` with `NUXT_PUBLIC_API_BASE=https://api.hiveecommerce.com` → `rsync -az --delete admin/.output/public/ $ADMIN_PATH/`.
- `ci.yml`: pull requests and pushes: backend `php artisan test`, site `npm run typecheck` + `npm run test:tools`, admin `npm run test`.
- Secrets used: `HIVE_API_URL`, `HIVE_EXPORT_TOKEN`, `DEPLOY_CALLBACK_SECRET`, `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `SSH_KEY`, `SITE_PATH`, `API_PATH`, `ADMIN_PATH`.

- [ ] **Step 1: Write the failing tests:** manifest `build` lists nested files sorted; `stale` returns removed files only; `stale` never emits `.htaccess`, `../x`, `/etc/x`; callback signs the exact body (verify with `crypto.createHmac` in the test against a local server) and skips without id.
- [ ] **Step 2:** Run `npm run test:tools`; expect FAIL.
- [ ] **Step 3:** Implement scripts and workflows.
- [ ] **Step 4:** Run `npm run test:tools`; expect PASS. Lint workflows with `npx --yes action-validator .github/workflows/*.yml`; expect no errors.
- [ ] **Step 5: Commit** `git commit -m "Add manifest-based site publish workflow and app deploy workflows"`

### Task 12: Admin app scaffold, API client, auth and shell

**Files:**
- Create: `admin/` (Nuxt 4: `nuxt.config.ts` with `ssr: false`, devServer port 3100, Tailwind v4, `runtimeConfig.public.apiBase`), `admin/app/assets/css/main.css` (hx tokens + Inter `@font-face`), `admin/public/fonts/inter-var-latin.woff2` (copy from site `public/fonts/`), `admin/public/.htaccess` (SPA fallback to `/index.html`, `X-Frame-Options DENY`), `admin/app/composables/{useApi,useAuth}.ts`, `admin/app/middleware/auth.global.ts`, `admin/app/layouts/{default,bare}.vue`, `admin/app/components/PublishStatus.vue`, `admin/app/pages/{login,two-factor,forgot-password,reset-password,account}.vue`, `admin/app/webgl/{hive.ts,HiveBackdrop.client.vue}`, `admin/vitest.config.ts`, `admin/playwright.config.ts`
- Test: `admin/tests/unit/useApi.test.ts`, `admin/tests/unit/useAuth.test.ts`, `admin/tests/e2e/login.spec.ts`

**Interfaces:**
- `useApi()` returns `api<T>(path: string, opts?: FetchOptions): Promise<T>`: `credentials: 'include'`, sends `X-XSRF-TOKEN` from the `XSRF-TOKEN` cookie, fetches `/sanctum/csrf-cookie` first when the cookie is missing, retries once after a 419, on 401 `navigateTo('/login')`, on 403 `two_factor_required` → `/two-factor`, on 403 `two_factor_setup_required` → `/account?setup2fa=1`.
- `useAuth()`: `user: Ref<User|null>`, `login(email, password, remember): Promise<'ok'|'two-factor'>`, `verifyTwoFactor(code)`, `logout()`, `fetchMe()`, `isAdmin: ComputedRef<boolean>`.
- Shell (`default.vue`): left sidebar (Dashboard, Submissions, Forms, Notifications*, Deployments, Users*, Activity*, Account; * admin only), top bar with `<PublishStatus>` (polls `GET /v1/deployments/current` every 10 s while queued/running, otherwise every 60 s; pill text: "Live", "Publishing…", "Queued", "Last publish failed") and "Rebuild site" (admin only, confirm dialog, `POST /v1/publish`). `bare.vue` for auth pages with `<HiveBackdrop>`.
- `HiveBackdrop`: a reduced copy of the site's `app/webgl/hive.ts` (no panel mask uniforms), own `WebGLRenderer`, `requestAnimationFrame` stops on `visibilitychange` hidden, static `/hive-poster.svg` when `prefers-reduced-motion: reduce` or WebGL unavailable.
- Account page: 2FA setup (QR from `qrSvg`, confirm code), sessions list with sign-out, change password.

- [ ] **Step 1: Write the failing tests:** `useApi.test.ts` (mock `$fetch`): sends XSRF header; fetches csrf cookie when missing; retries once on 419 then throws; 401 navigates to `/login`. `useAuth.test.ts`: `login` returns `'two-factor'` when `twoFactorRequired`. `login.spec.ts` (Playwright, API mocked with `page.route`): wrong password shows "These credentials do not match our records."; successful login lands on `/`; 2FA user is sent to `/two-factor`, valid code lands on `/`.
- [ ] **Step 2:** Run `cd admin && npm run test && npx playwright test login`; expect FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run both; expect PASS. Run `npm run generate`; expect a static build in `admin/.output/public` containing `index.html` and `.htaccess`.
- [ ] **Step 5: Commit** `git commit -m "Add admin app shell with auth, 2FA and WebGL login"`

### Task 13: Admin dashboard, forms builder and submissions inbox

**Files:**
- Create: `admin/app/types/forms.ts` (same `FormField`/`FormConfig` as Task 4), `admin/app/composables/useDraftResource.ts`, `admin/app/components/{DraftBar,DataTable,FieldList,FieldEditor,LeadsChart}.vue`, `admin/app/pages/index.vue`, `admin/app/pages/forms/{index,[key]}.vue`, `admin/app/pages/submissions/{index,[id]}.vue`
- Test: `admin/tests/unit/useDraftResource.test.ts`, `admin/tests/unit/FieldEditor.test.ts`, `admin/tests/e2e/forms.spec.ts`, `admin/tests/e2e/submissions.spec.ts`

**Interfaces:**
- `useDraftResource<T>(basePath: string)` → `{ published, draft, editable, dirty, load(), saveDraft(data: T), publish(), discard(), restore(revisionId) }` calling the Task 4 endpoints; `dirty` = local edits not yet saved as draft; leaving the page with `dirty` asks "You have unsaved changes. Leave anyway?".
- `<DraftBar>` shows "Published {relative time}" / "Draft saved {time} by {name}" and buttons Save draft, Publish changes, Discard draft (confirm), Revisions (drawer with restore).
- Forms editor: `<FieldList>` (vuedraggable, drag handle, per-step groups, visible toggle, locked fields show a lock and cannot be deleted or hidden), `<FieldEditor>` (type, label, name (auto from label, editable until first publish), placeholder, help, required, width, options editor for select/multiselect/radio, min/max, step), form settings panel (title, submit label, success message, redirect, steps, notify channels multi-select from `GET /v1/notification-channels` for admins or read-only list for editors, notify emails, auto-reply). Client-side mirrors `FormSchema` rules and shows the server's 422 errors next to fields.
- Dashboard: KPI cards (leads this week vs last with % change), `<LeadsChart>` (ECharts line, 30 days), latest 5 submissions, a "Pending drafts" card listing `GET /v1/drafts` items (title, who, when, link to the editor), last deployment card. Ambient hive header strip (reuses `HiveBackdrop` in a 160 px band).
- Submissions: `<DataTable>` with filters (form, status, date range, search, debounced 300 ms), status pill, bulk status change; detail page shows fields with labels, page URL, time, status select, notes (autosave on blur), delete (confirm), "Reply by email" `mailto:` link. "Export CSV" downloads with current filters.

- [ ] **Step 1: Write the failing tests:** `useDraftResource.test.ts`: `saveDraft` PUTs to `/v1/forms/contact/draft`; `publish` POSTs then reloads; `dirty` true after local edit and false after save. `FieldEditor.test.ts`: locked field disables delete/required/visible controls; switching type to select shows options editor and requires ≥ 1 option. `forms.spec.ts` (mocked API): add a "Phone" field, save draft → PUT body contains `phone`; publish → POST publish called and DraftBar shows "Published"; drag "company" below "message" → saved order matches. `submissions.spec.ts`: filter by status sends `?status=new`; change status on detail sends PATCH; export link carries filters.
- [ ] **Step 2:** Run `npm run test && npx playwright test forms submissions`; expect FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add admin dashboard, form builder and submissions inbox"`

### Task 14: Admin notifications, deployments, users and activity screens

**Files:**
- Create: `admin/app/pages/{notifications,deployments,users,activity}.vue`, `admin/app/components/ChannelForm.vue`
- Test: `admin/tests/e2e/admin-screens.spec.ts`

**Interfaces:**
- Consumes: Task 7, 8, 9 endpoints.
- Notifications: list of channels with type icon, enabled switch, events checkboxes, forms filter; `<ChannelForm>` per type with the Task 7 config fields; secret inputs show the masked value and are sent back unchanged unless edited; "Send test" shows success or the driver error inline.
- Deployments: table (status, reason, who, started, duration, link to GitHub run), auto-refresh while one is active.
- Users: invite dialog, role select, deactivate (confirm), 2FA status badge; guards surface the API's 422 message.
- Activity: filterable list (user, action), relative times.

- [ ] **Step 1: Write the failing test** `admin-screens.spec.ts` (mocked API, admin user): create SMTP channel → POST body has `to` array and `events`; editing without touching the password sends the masked value; test button shows "Test sent"; failed test shows the error text; editor user does not see Notifications/Users/Activity links and gets redirected to `/` from `/users`; deployments page shows the run link.
- [ ] **Step 2:** Run `npx playwright test admin-screens`; expect FAIL.
- [ ] **Step 3:** Implement (route middleware `admin-only` for the three admin pages).
- [ ] **Step 4:** Run the full admin suite `npm run test && npx playwright test`; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "Add admin screens for notifications, deployments, users and activity"`

### Task 15: Server runbook, first deploy and cutover

**Files:**
- Create: `docs/deploy/ADMIN-PHASE1-RUNBOOK.md`
- Modify: `deploy/PUBLISH.md` (point site updates to the Publish button / workflow; keep the manual zip path as fallback), `README.md` (three apps, local dev commands)

**Interfaces:** none (operational). Steps marked **(owner)** need the owner in hPanel, GitHub or a mailbox; the implementer prepares everything else and never handles the owner's passwords.

- [ ] **Step 1:** Write the runbook covering, in order:
  1. **(owner)** hPanel: create subdomains `api` and `admin`; create MySQL database + user; enable SSH and add the deploy public key; note PHP version (≥ 8.3) and the SSH host/port/user and the three absolute paths.
  2. Server layout: Laravel at `domains/api.hiveecommerce.com/laravel`, subdomain `public_html` replaced by a symlink to `laravel/public` (`ln -s`); `storage` writable; `php artisan storage:link`.
  3. **(owner)** Create the server `.env` from `.env.example` (DB, `APP_KEY` via `php artisan key:generate`, system SMTP for password resets, `HIVE_EXPORT_TOKEN` and `HIVE_DEPLOY_CALLBACK_SECRET` as 64-char random strings, GitHub fine-grained token with Actions: read/write on `ftayebee/hive-ecommerce` only, Turnstile keys if used).
  4. **(owner)** hPanel cron: `* * * * * cd ~/domains/api.hiveecommerce.com/laravel && php artisan schedule:run >> /dev/null 2>&1`.
  5. **(owner)** GitHub repository secrets listed in Task 11.
  6. First deploys: push `main` → `deploy-backend` and `deploy-admin` run; SSH `php artisan db:seed --class=FormSeeder --force` and `php artisan hive:create-admin`.
  7. Import leads: `php artisan hive:import-leads ~/domains/hiveecommerce.com/hive-form-data/leads.jsonl`.
  8. **(owner)** Log in at admin.hiveecommerce.com, set up 2FA, add the SMTP notification channel (same mailbox `hive-config.php` uses today), send a test.
  9. Cutover: press "Rebuild site"; confirm the site's forms post to the API (browser network tab) and a test submission arrives in the inbox and by email.
  10. After 7 days without errors: delete `public_html/api/submit.php` from the site build (`public/api/`), keep `hive-config.php` until then, then archive it.
  11. Rollback: re-upload the previous site zip from the deploy package; `submit.php` path still works because `hive-config.php` is untouched until step 10.
- [ ] **Step 2:** Walk the runbook against staging values locally where possible: run `deploy-backend`'s commands against a local folder with `rsync -n` (dry run) and confirm the exclude list keeps `.env` and `storage/`.
- [ ] **Step 3: Commit** `git commit -m "Add phase 1 deployment runbook"`
- [ ] **Step 4:** Execute the runbook with the owner (owner-marked steps done by them), then verify on the live domains: `https://api.hiveecommerce.com/v1/health` returns `{"ok":true}`; admin login works with 2FA; a real form submission from hiveecommerce.com lands in the inbox and triggers the SMTP channel; "Rebuild site" finishes with status "Live" and the deployments page links the GitHub run.
