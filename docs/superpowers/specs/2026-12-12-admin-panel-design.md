# Hive Ecommerce admin panel and API: design

Date: 2026-12-12. Status: draft for owner approval. Owner decisions so far: approach A (publish triggers a static rebuild), drafts kept separate from live versions, whole site moves to the `hx` look.

## 1. Intent

The owner wants to run hiveecommerce.com the way a WordPress site is run: change pages, services, projects, blog posts, SEO, the contact form, colours, logo and menus, see form leads and traffic, all from a web admin, without asking a developer to edit code.

Three addresses:

| Address | What it is | Built with |
|---|---|---|
| hiveecommerce.com | public marketing site (exists today) | Nuxt 4, static generation (this repo) |
| api.hiveecommerce.com | content database, form intake, notifications, analytics proxy | Laravel |
| admin.hiveecommerce.com | the back office | Nuxt 4, client-only app, with WebGL touches and charts |

The admin should feel like the site: Inter, navy/cream/green, the hive WebGL motif (see `design/DESIGN-SYSTEM.md` section 8).

## 2. Goals, non-goals, anti-goals

**Goals**

- Every piece of content that lives in code today (`app/data/*.ts`, `content/insights/*.md`) can be created, edited, reordered, hidden and deleted from the admin.
- Service, page and project content is edited section by section.
- One SEO panel per item, plus site-wide SEO defaults.
- Contact and growth-audit forms are configured in the admin (which fields show, order, required, labels, options), and their submissions land in an admin inbox.
- Notification channels (SMTP email first) are configured in the admin, with a test button.
- Appearance (colours, logo, menus including mega menus) changes without code.
- A Site Kit style dashboard: Search Console, Google Analytics 4 and PageSpeed data, plus form conversions, as charts.
- The public site stays exactly as fast and as SEO-friendly as it is today.

**Non-goals (v1)**

- Free-form page builder where any block goes anywhere with arbitrary styling. Sections are typed blocks that map to existing site components.
- Rebuilding the home page's WebGL scene from the admin. Home section text, order and visibility are editable; the 3D scene itself stays in code.
- Multi-language content.
- E-commerce, client portals, user accounts on the public site.
- Live preview of unpublished content on the real site (see 8.3 for the v1 alternative).
- WhatsApp Business notifications (needs a Meta business account; added later if wanted).

**Anti-goals (would count as failure even if it "works")**

- The public site gets slower, or pages arrive in search engines with less content in the HTML than today.
- A lead is lost during the switch from `submit.php` to the API.
- Secrets (SMTP passwords, Google tokens, FTP/SSH keys, GitHub token) end up in the repo, in the static site, or in the admin bundle.
- Routine edits still need a developer.

## 3. Constraints

- **Hosting:** Hostinger shared plan ("Unlimited Web Hosting", hPanel, PHP/HTML site, MySQL available, 50 GB). The account belongs to another Hostinger user and is shared with the owner. No long-running Node process on this plan; Laravel runs as normal PHP. Background work runs through the hosting cron.
- **The site is static:** `npm run generate` writes `.output/public`, uploaded to `public_html/`. `hive-config.php` sits above `public_html` and holds form secrets today; `hive-form-data/` holds leads (`leads.jsonl`) and rate-limit files.
- **Repo:** GitHub `ftayebee/hive-ecommerce`, branch `main`.
- **Existing content model** (`app/types/content.ts`): `Service` (slug, category, approval, title, navLabel, icon, short, intro, h1, problem, solution, included[], process[], deliverables[], benefits[], expertise[], platforms[], audience[], faqs[], seo), service categories (`app/data/categories.ts`), industries, work items (`WorkItem`: kind `demo`, client, category, year, summary, challenge, approach[], services[], art, seo), insights (Markdown with frontmatter: title, description, category enum, date, updated, author, readingTime, service, approval), site settings (`app/data/site.ts`: contact, social, markets, platforms, metrics, testimonials, team, credentials), form options (`app/data/form-options.ts`).
- **Publishing gate already exists:** `approval: approved | draft | hidden`. Keep the meaning.
- **Truthfulness rules already in the data** (no invented metrics, testimonials only with permission, demo work labelled as concept) must survive: the admin keeps the `kind: demo` flag and the metric `source` field as required.

## 4. Approaches considered

How an edit in the admin reaches the live site:

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | **Publish triggers a rebuild.** Site stays static. "Publish" in the admin asks GitHub Actions to build the site from API data and upload it to Hostinger. | Keeps speed, SEO and the current hosting. Changes go live in about 2 to 4 minutes, not instantly. Needs a GitHub token and Hostinger upload credentials stored as secrets. |
| B | Run the site server-side on Node. | Instant changes, but needs Node hosting this plan does not provide (VPS upgrade, more to maintain). |
| C | Static shell loads content in the browser from the API. | Instant, but search engines see thin HTML. Works against the SEO goal. |

The owner asked for whatever fits the hosting plan: **A**.

## 5. Architecture

```
 admin.hiveecommerce.com  ──(cookie session, JSON)──►  api.hiveecommerce.com (Laravel + MySQL)
        (Nuxt SPA)                                        │   ▲
                                                          │   │ build-time export (token)
           "Publish" ─► API ─► GitHub API: dispatch ──►  GitHub Actions
                                                          │  npm ci, fetch export, nuxt generate
                                                          ▼
                                               upload to hiveecommerce.com public_html
 hiveecommerce.com (static) ──(form POST, CORS)──► api.hiveecommerce.com/v1/forms/{key}
```

### 5.1 Repo layout

One repo, three apps (builder may adjust names):

- `/` the existing site, unchanged location (avoids churn in the live build).
- `/backend` the Laravel app.
- `/admin` the admin Nuxt app.

The site's `nuxt.config.ts` ignores `backend/` and `admin/`. Each has its own dependencies and its own GitHub Actions deploy workflow, triggered by path filters.

### 5.2 Hosting layout on Hostinger

- `api.hiveecommerce.com` subdomain: Laravel code sits outside the web root; the subdomain's document root serves Laravel's `public/`. MySQL database created in hPanel. Cron every minute runs `php artisan schedule:run`; the scheduler runs `queue:work --stop-when-empty` for queued mail and jobs.
- `admin.hiveecommerce.com` subdomain: static files of the admin build, `.htaccess` fallback to `index.html` for client routing.
- `hiveecommerce.com`: unchanged static site.
- Uploaded media is stored by Laravel under `storage/app/public` and served from `api.hiveecommerce.com/storage/...`.

### 5.3 Auth

- Laravel Sanctum, cookie (SPA) mode; `SESSION_DOMAIN=.hiveecommerce.com`, admin origin in the stateful domains list, CORS limited to the admin and site origins.
- Email + password, TOTP two-factor (required for Admin role), password reset by email, login throttling.
- Roles: **Admin** (everything incl. users, settings, notifications, appearance, integrations, publish) and **Editor** (content, SEO, media, submissions, publish). Built on a simple permission map so a role can be added later.
- Activity log: who changed what, when (entity, action, before/after summary).

### 5.4 Publish flow

1. **Drafts are kept apart from the live version (owner decision).** Every content item (page, service, category, industry, project, post, form, menu, theme, settings) has a published version and, when edited, a draft version. Saving only updates the draft; the live version and the export are untouched. Each item's edit screen has "Publish changes" (draft becomes the published version, then a site build is queued) and "Discard draft". The export reads published versions only, so nobody's unfinished edit can go live through someone else's publish. Previous published versions are kept as revisions (view, compare, restore as draft). `status` (`approved` / `draft` / `hidden`, same meaning as today) belongs to the published version; a brand-new item is a draft until first published. A "Pending drafts" list shows every item with unpublished changes and who last edited it. A site-wide "Rebuild site" button (Admin) rebuilds from the current published versions without publishing any draft.
2. Publishing an item (or "Rebuild site") calls `POST /v1/publish`. Laravel creates a `deployments` row and calls GitHub `workflow_dispatch` on the site workflow with the deployment id.
3. The workflow: checkout, `npm ci`, run a prebuild script that calls `GET /v1/export` (bearer token stored as a GitHub secret) and writes JSON files into `app/data/generated/`, `nuxt generate`, upload `.output/public` to `public_html` (FTP or SSH, whichever the plan offers; never touching anything outside `public_html`). The build writes a manifest of every file it uploads; on the next deploy, files from the previous manifest that are no longer produced (stale `_nuxt/` chunks, and the HTML of items that were hidden, deleted or renamed) are removed. Files not in any manifest (`.htaccess` hand-written rules, `api/`, anything placed by hand) are never deleted. Changing a published item's slug automatically creates a 301 redirect from the old URL (editable in the redirects manager).
4. The workflow reports start / success / failure to `POST /v1/deployments/{id}/status` (signed with a shared secret). The admin shows a live status pill and a deployments history with logs link. Failure triggers a notification.
5. Only one build runs at a time; a publish during a running build queues one follow-up build.
6. Optional scheduled publish (posts with a future date): the scheduler triggers a publish when a scheduled item becomes due.

### 5.5 Site changes

- Detail pages (services, industries, projects, custom pages) are rewritten to render an ordered list of typed sections through one section renderer, each section type reusing the existing component markup and styling. Today's fixed fields (problem, solution, included, process, deliverables, benefits, chips, FAQs) become the default sections the importer creates, so a freshly imported site looks the same as today. Listing pages, cards and menus keep their markup; their data source changes from `app/data/*.ts` and `content/insights` to the generated JSON. The TypeScript types stay and validate the export at build time (build fails loudly on bad data rather than publishing a broken page).
- Keep the current TS/Markdown files as the seed for a one-time importer (artisan command) that loads everything into the database. After cutover the TS data files are no longer the source of truth; the build reads only the export. A local developer can run the build against a saved export file.
- Forms render from the form config in the export and post to the API instead of `/api/submit.php`.
- **One visual system site-wide (owner decision).** Today only the home page uses the new `hx` look (Inter, navy/cream/green, `html.home-hx` and `.hx` scope in `app/assets/css/main.css`); inner pages use the older editorial system (bone/paper/ink/chloro/moss/deep palette, Satoshi/Cabinet Grotesk/Boska fonts). As part of this work every inner page (services, categories, industries, work, insights, about, contact, growth audit, legal) is restyled to the `hx` look, and the editorial palette and fonts are retired. This restyle is done in phase 2 together with the section renderer, before Appearance (phase 3), so Appearance controls a single set of colours and fonts.
- Theme colours from the export become CSS custom properties that override the Tailwind `@theme` values; logo URL, menus, footer and SEO defaults come from the export.
- Redirects managed in the admin are written into `public_html/.htaccess` during the build (inside a marked block so hand-written rules stay).
- Sitemap and robots keep coming from the existing Nuxt modules, fed by the exported routes and noindex flags.

## 6. Admin features

### 6.1 Dashboard

Leads this week vs last, latest submissions, unpublished changes, last deploy status, Search Console clicks/impressions trend, GA4 sessions trend, top pages, PageSpeed scores. Charts via ECharts (builder may swap for another library with the same coverage). Ambient WebGL hive header (lightweight, pauses when tab hidden, off when `prefers-reduced-motion`).

### 6.2 Pages

Editable pages: Home (fixed sections: hero, idea, marquee, services intro, ecosystem, compare, process, work, stages, proof, why, FAQ, CTA: text, order, visibility), About, Contact, Growth audit, Services index, Work index, Industries index, Insights index, Privacy, Terms, Cookie policy. Each page is a list of typed sections (below) plus SEO. New custom pages (e.g. a landing page at `/some-slug`) can be created from the same section types.

### 6.3 Section types (shared by pages, services, projects, industries)

Each maps to an existing component pattern so the site keeps its design: Hero/intro, Problem (heading + points), Solution (heading + text), Feature grid (title + text items), Process steps, Bullet list (deliverables), Benefits, Chips (expertise / platforms / audience), FAQ, CTA band, Rich text, Image + text, Logos/platforms row, Metrics (each metric requires a source), Testimonials (requires permission flag). Sections can be added, reordered by drag, hidden, duplicated.

### 6.4 Services

Service categories (Amazon, Walmart, ...) and services within them, with all current fields, edited as sections. Icon picker from the existing icon set. Category assignment, nav label, short line, status, SEO. Related insights and work are picked from lists.

### 6.5 Projects (Work)

All `WorkItem` fields: title, client, category, year, summary, challenge, approach, linked services, artwork settings (hue, motif, label) or uploaded images/gallery, `kind` (demo / real; demo items keep the "concept" label on the site), status, SEO.

### 6.6 Industries

Same treatment as services (they exist on the site today).

### 6.7 Blog

Posts with a rich-text editor (TipTap or equivalent: headings, lists, links, images, tables, callouts, code), excerpt, cover image, author, categories (managed list replacing the fixed enum), tags, linked service, reading time (auto-calculated, overridable), publish date, scheduled publishing, status, SEO. Authors are a simple managed list (name, role, photo, bio, links). The 6 existing Markdown posts are imported.

### 6.8 SEO

Per item: meta title (with length meter), description (length meter), slug, canonical, noindex/nofollow, social title/description/image, schema type and extra JSON-LD, focus keyword with simple checks (in title, H1, description, URL). Search-result and social-card previews. Global: title template, default social image, organisation schema details, robots rules, verification tags (Google, Bing), redirects manager (from, to, 301/302, hit-free list), 404 log is not in scope (static host).

### 6.9 Forms and submissions

- Forms: `contact` and `growth-audit` exist; more can be added. Field builder: type (text, email, tel, url, textarea, select, multi-select, checkbox, radio), label, placeholder, help text, required, width (full/half), options (the current lists in `form-options.ts` become editable), order, visible on/off. Email, honeypot, timing check and Turnstile stay mandatory and cannot be removed.
- Per form: success message, notification recipients/channels, auto-reply email to the sender (on/off, editable text).
- Submissions inbox: list with filters (form, status, date, search), detail view, status (new / contacted / qualified / closed / spam), internal notes, CSV export, delete (retention setting, default 24 months). Existing `leads.jsonl` imported.
- API intake keeps today's protections: rate limit per IP, honeypot, minimum time-to-submit, Turnstile verification, link-count limit, server-side validation generated from the form config.

### 6.10 Notifications

Channels: SMTP email (host, port, encryption, user, password, from name/address), Slack incoming webhook, Telegram bot, generic JSON webhook (replaces today's webhook option). Each has a "send test" button and an on/off switch. Events: new submission (per form), publish failed, publish succeeded (off by default), new admin login from a new device. Secrets stored encrypted (Laravel encrypted casts) and never returned to the admin in full.

### 6.11 Appearance

- Brand colours (navy, cream, green accent, panel, and the derived tints) with a live preview of sample components inside the admin, and a contrast check against WCAG AA.
- Logos: main, dark-background, favicon, social default image; uploaded and resized.
- Fonts: choose from a short list of self-hosted variable fonts (Inter default). No arbitrary Google Fonts loading.
- Menus: header, footer columns, mobile. Drag-and-drop tree; item types: page, service, category, project, post, custom URL. Mega menu for a top-level header item: columns, each with a heading and links (with optional icon and one-line description), plus an optional featured card (image, title, text, link). Header CTA button text and link.
- Footer: columns, contact details, social links, legal line.
- Site settings now in `site.ts` (business name, legal name, contact, social, markets, platforms, metrics, testimonials, team, credentials) become a Settings screen.

### 6.12 Media library

Upload images and PDFs, alt text required for images, automatic WebP variants at set widths, usage list ("used in 3 places"), replace file in place.

### 6.13 Insights (Site Kit style)

- Google connection: one OAuth connection (Admin only) granting read access to Search Console, GA4 and (optionally) PageSpeed API key. Tokens stored encrypted; refreshed by Laravel.
- Data pulled by scheduled jobs (daily, plus "refresh now") and cached in the database so the admin never waits on Google.
- Views: Search Console (clicks, impressions, CTR, position over time; top queries; top pages), GA4 (users, sessions, engagement, traffic sources, top pages, conversions = form submissions), PageSpeed (mobile/desktop scores and Core Web Vitals for key pages, history), plus per-item stats on each service/post/project edit screen.
- Tracking on the site: GA4 measurement ID, optional Google Tag Manager ID and Meta pixel ID set in the admin; loaded only after cookie consent (consent banner is part of this work; the site has a cookie policy page already). Form submissions fire a GA4 event.

### 6.14 Users and security

Users screen (Admin only): invite by email, role, 2FA status, deactivate. Session list with sign-out. Activity log screen with filters. Backups: nightly database dump via the scheduler kept on the server (count configurable) plus Hostinger's own backups.

## 7. API shape (outline)

REST, JSON, versioned under `/v1`. Admin endpoints require the session; public endpoints are only:

- `POST /v1/forms/{key}/submit` (site forms)
- `GET /v1/export` (bearer token, used by the build only)
- `POST /v1/deployments/{id}/status` (signed, used by the workflow only)

Everything else (CRUD per entity, media upload, publish, settings, analytics) is admin-only. Validation lives in Form Requests; responses use API Resources. The export endpoint returns one document with everything the site build needs (settings, theme, menus, forms, pages, services, categories, industries, work, posts, authors, SEO defaults, redirects), including only `approved` items.

## 8. Builder notes and calls made

8.1 **Order of delivery** (each phase is shippable):

1. Laravel API on the subdomain, auth + roles + 2FA, admin shell (layout, login with WebGL hive, dashboard skeleton), forms builder, submissions inbox with import, notifications. The export endpoint and the GitHub Actions publish flow are built here in minimal form (settings + forms only), so form-builder changes reach the site through Publish from day one and the API never validates against a form config the live site does not show. Site forms switched to the API (keep `submit.php` deployed for one week as fallback, then remove).
2. Content: importer, draft/published versions and revisions, services, categories, industries, projects, pages with sections, blog, media library, SEO; export extended to all content; site reads generated JSON for everything; inner pages restyled to the `hx` look via the section renderer.
3. Appearance: theme, logos, menus/mega menu, footer, settings.
4. Insights: Google connection, Search Console, GA4, PageSpeed, consent banner and tracking.

8.2 **Calls made by the designer (owner may override):** one repo with `backend/` and `admin/`; Sanctum cookie auth; Admin/Editor roles; ECharts; TipTap; typed sections rather than free page builder; detail pages move to a shared section renderer (builder check, Q3); publish removes pages of hidden/deleted/renamed items and slug changes create 301s automatically (builder check, Q4); minimal publish pipeline pulled into phase 1 so form edits never break live submissions (builder check, Q5); home WebGL scene stays in code; media served from the API domain; Slack/Telegram/webhook as the "other" notification channels; consent-gated tracking.

8.3 **Preview:** v1 has no preview of unpublished content on the real site. Appearance changes preview inside the admin. Content edits show a structured preview panel in the admin (sections rendered with the site's styles where practical). A full staging site can be added later if wanted.

8.4 **Left to the builder:** Laravel and package versions (current stable, PHP version the Hostinger plan offers), database schema details, FTP vs SSH for uploads (whichever the plan supports), exact admin page layouts within the site's design language, test strategy, how the prebuild script maps export JSON onto the existing types.

## 9. Open items needing the owner

- Hostinger plan specifics (SSH access, PHP version, number of MySQL databases, cron) are confirmed in hPanel during phase 1.
- Who receives lead notifications and from which mailbox SMTP sends.
- Google account that owns Search Console and GA4 for the domain (if GA4 does not exist yet, one is created during phase 4).
