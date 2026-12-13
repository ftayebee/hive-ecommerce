# Hive Ecommerce: Website

Marketing website for **Hive Ecommerce** (hiveecommerce.com), an eCommerce growth agency for Amazon, Walmart and global marketplaces.

Design direction: **"Digital Organism"** (approved 2026-11-19). A light editorial site with a living WebGL organism that morphs per service line, plus a hexagon-dot globe for the marketplace ecosystem. See `design/DESIGN-SYSTEM.md` and `design/concepts/CONCEPTS.md`.

Built with **Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS v4 · three.js (custom GLSL) · GSAP · Lenis**, statically generated for **Hostinger**, with a hardened **PHP form endpoint**.

## 1. Project map

```
research/                 Competitor research: ZonHack study + competitor-analysis/ (7 agencies, matrix) + creative-references/ (23 refs, screenshots)
design/                   DESIGN-SYSTEM.md (current) + concepts/ (3 prototypes, evaluation, approval)
strategy/                 Brand strategy, service architecture, IA/SEO (design-system.md v1 retired)
qa/                       Screenshots (desktop/tablet/mobile), Lighthouse table
docs/                     QA report, launch checklist, generated business-input list
app/
  assets/css/main.css     Design tokens, self-hosted @font-face, type system, chapters, motion CSS
  webgl/                  Stage (renderer), organism + forms, pollen, globe, chapter states
  components/
    site/                 Top bar (live section readout), full-screen menu, section index, cursor, footer, logo
    stage/                TheStage (WebGL stage + scroll-driven chapter states), GlobeCards
    ui/                   Rise (two-voice word-rise headings), Btn, Icon, Faq, Crumbs
    blocks/               PageHead, CtaGrow, FaqChapter, ServiceRow, LegalPage
    home/                 Homepage chapters (Hero, Practice, Ecosystem, Services, Process, Work, Proof, Why, Cta)
    work/                 WorkTile (displacement hover), WorkVisual (generated demo art)
    form/                 LeadForm (renders any published form from the export), FormField, FormShell
  composables/            usePageSeo (meta/OG/canonical/breadcrumb schema), useLeadForm, useGsap (lazy)
  plugins/                motion.client (reveals + lazy Lenis/GSAP), analytics.client (opt-in)
  data/                   ALL editable content (see §5)
  pages/                  File-based routes (see §3)
  types/content.ts        Content model (TypeScript types)
content/insights/*.md     Blog articles (Nuxt Content)
public/
  api/submit.php          Lead form endpoint (PHP 8.1+)
  .htaccess               HTTPS/www redirect, trailing slashes, security headers, caching, 404
  favicon.svg, og-default.png, logo.png, apple-touch-icon.png
deploy/hive-config.sample.php   Form endpoint configuration template
tools/                    shoot.mjs (Playwright screenshots), qa-e2e.mjs (19 end-to-end checks), make-poster.mjs, bake-land.mjs, sheet.mjs, php-router, mock webhook
```

### Three apps in one repo

| App | Folder | Address | Local dev |
|---|---|---|---|
| Marketing site (Nuxt 4, static) | `/` | https://hiveecommerce.com | `npm run dev` (port 3000) |
| API (Laravel 13, Sanctum, MySQL) | `backend/` | https://api.hiveecommerce.com | `php artisan serve` (port 8000), `php artisan test` |
| Admin (Nuxt 4 SPA) | `admin/` | https://admin.hiveecommerce.com | `npm run dev` in `admin/` (port 3100), `npm run test` |

The site's three lead forms render from the published form config (`GET /v1/export`, fetched at build time by `tools/fetch-export.mjs`) and post to the API. GitHub Actions (`.github/workflows`) test, build and deploy all three. Server setup, secrets, cutover and rollback: `docs/deploy/ADMIN-PHASE1-RUNBOOK.md`.

## 2. Architecture decisions

| Decision | Why |
|---|---|
| **Static generation (SSG)** | Hostinger hosting. Every page is pre-rendered HTML: fast, secure and fully crawlable. No Node server needed. |
| **Typed content in `app/data`** + **Nuxt Content** for articles | The simplest maintainable "CMS": Git-versioned, type-checked, no database or admin to secure. Articles are plain Markdown. |
| **Lightweight client catalog** | `app/data/generated/catalog.json` is generated at build time from the full content. Menus and cards use it, so the full service copy (~215 KB) never ships to every page. Detail pages receive their content through the prerendered payload (~3 KB). |
| **`approval` flags** | Every service, category, industry, work item and article has `approval: 'approved' \| 'draft' \| 'hidden'`. Only approved items get routes, appear in menus and the sitemap. |
| **Business info in one file** | `app/data/site.ts`. Missing values are `null` and the related UI hides itself, so nothing fake is ever shown. |
| **Motion is progressive** | Content is visible without JS. Heroes animate with pure CSS (no LCP penalty). GSAP and Lenis load lazily after first paint. WebGL loads on the first interaction or after load and idle. Everything respects `prefers-reduced-motion`. |
| **PHP form endpoint** | Works on any Hostinger plan. It validates, rate-limits, checks a honeypot and timing trap, supports optional Turnstile, and sends by SMTP or webhook. |

## 3. Routes

| Route | Page |
|---|---|
| `/` | Homepage (18-section narrative, WebGL "Hive Lattice" hero) |
| `/about/` | About, mission, values, team/capabilities, commitments |
| `/services/` | Filterable, searchable directory of all services |
| `/services/{category}/` | 7 solution hubs |
| `/services/{category}/{service}/` | 37 service landing pages |
| `/industries/`, `/industries/{slug}/` | Industries index + 6 industry pages |
| `/work/`, `/work/{slug}/` | Filterable portfolio + project pages (demo concepts, clearly labelled) |
| `/insights/`, `/insights/{slug}/` | Resources hub + articles (TOC, related service, BlogPosting schema) |
| `/contact/` | Contact form + channels |
| `/growth-audit/` | Primary funnel: 2-step audit form |
| `/growth-audit/thank-you/` | Confirmation + booking CTA (noindex) |
| `/privacy-policy/`, `/terms/`, `/cookie-policy/` | Legal (drafts pending legal review) |
| `/case-studies/` | **Intentionally not built yet.** Add only when a genuine, client-approved case study exists (see §5.6) |

## 4. Installation and local development

Requirements: **Node.js ≥ 22.5** (built with Node 26 LTS), npm 11+. PHP 8.1+ is optional, for testing forms locally (XAMPP PHP works).

```bash
npm install
```

```bash
npm run dev
```

The dev server runs at http://localhost:3000. Forms post to `/api/submit.php`, which only exists in the static preview below.

Build the static site into `.output/public`:

```bash
npm run generate
```

Preview it exactly as Hostinger serves it, with PHP and gzip:

```bash
php -S 127.0.0.1:8790 -t .output/public tools/php-router.php
```

QA (with the static preview running):

```bash
node tools/qa-e2e.mjs
```

```bash
node tools/shoot.mjs qa/screens home=http://127.0.0.1:8790/
```

Regenerate the hero poster after changing the organism shader (static preview running):

```bash
node tools/make-poster.mjs
```

Other scripts:

```bash
npm run typecheck
```

```bash
npm run business-inputs
```

`npm run business-inputs` writes `docs/BUSINESS-INPUTS.generated.md`, every item that needs business confirmation.

To regenerate the OG image, logo and touch icon (Windows):

```bash
powershell -ExecutionPolicy Bypass -File tools/make-images.ps1
```

## 5. Content management

All content is in the repository. Edit, run `npm run generate`, then deploy.

### 5.1 Business information (do this first)
`app/data/site.ts`: legal name, email, phone, **WhatsApp**, **booking URL** (Cal.com/Calendly), address, social links, response-time promise.
- `metrics`: verified numbers only, each **with a `source`**. These appear in the homepage facts band.
- `testimonials`: approved quotes only. The section appears automatically once at least one exists.
- `team`: real people with consent. Otherwise the About page shows capability roles.
- `credentials`: partner status or certifications, each with a public verification URL.

### 5.2 Services
`app/data/categories.ts` (7 solution lines) and `app/data/services/*.ts` (37 services). Each service follows the `Service` type in `app/types/content.ts`: problem, solution, inclusions, process, deliverables, benefits, expertise, FAQs, related services, CTA and SEO.
- To **hide** a service, set `approval: 'hidden'` (or `'draft'`). It disappears from routes, menus and the sitemap.
- `businessInputs` hold internal notes (never rendered).

### 5.3 Industries and work
- `app/data/industries.ts`
- `app/data/work.ts`: replace demo items (`kind: 'demo'`) with real projects (`kind: 'client'`) **only when you have permission to publish them**. Put images in `public/work/{slug}/` and add `images: [{ src: '/work/{slug}/cover.jpg', alt: '…' }, …]` to the item: index 0 is the cover (4:5), 1–2 form the gallery. When images exist they replace the generated artwork automatically, optimised to AVIF/WebP by `@nuxt/image` at build time.

### 5.4 Articles
Add a Markdown file to `content/insights/` with the frontmatter used by the existing files (title, description, category, date, author, readingTime, service, approval). Use H2/H3 headings; the title is the H1.

### 5.5 FAQs, process, form options
`app/data/faqs.ts`, `app/data/process.ts`, `app/data/form-options.ts`.

### 5.6 Adding case studies later
Create `app/data/case-studies.ts` and `app/pages/case-studies/[slug].vue` using the template in `strategy/information-architecture.md` §3 (context → baseline → actions → results with source and date). Remove `/case-studies/**` from `sitemap.exclude` in `nuxt.config.ts`, then link it from the header.

## 6. Environment configuration

Copy `.env.example` to `.env`. All values are applied at build time.

| Variable | Default | Purpose |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | `https://hiveecommerce.com` | Canonicals, sitemap, OG URLs |
| `NUXT_PUBLIC_API_BASE` | `https://api.hiveecommerce.com` | API that receives form submissions |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | empty | Enables a Cloudflare Turnstile widget on forms |
| `NUXT_PUBLIC_GA_ID` | empty | Loads GA4 (add a consent banner first for UK/EU traffic) |
| `NUXT_PUBLIC_PLAUSIBLE_DOMAIN` | empty | Loads Plausible (cookieless) |

Server-side form settings (email, SMTP, webhook, Turnstile secret) live in **`hive-config.php`**, never in the repository. See §7.

## 7. Deployment (Hostinger)

1. **Build:** run `npm run generate`.
2. **Upload** the *contents* of `.output/public/` to `public_html/` (File Manager, FTP or Git deployment). Include the hidden `.htaccess` files.
3. **Form configuration:** copy `deploy/hive-config.sample.php` to **one level above `public_html`** as `hive-config.php` (for example `/home/USER/domains/hiveecommerce.com/hive-config.php`). Fill in:
   - `to`: inbox that receives leads
   - `from`: a mailbox on your domain, created in hPanel → Emails
   - `smtp`: `smtp.hostinger.com`, port `465`, `ssl`, plus that mailbox's credentials
   - optionally `webhook_url` (CRM, Zapier, Make, Slack) and `turnstile_secret`
4. **PHP version:** in hPanel, set PHP **8.1 or newer** (8.3+ recommended).
5. **SSL:** enable it in hPanel. `.htaccess` forces HTTPS and the non-www host.
6. **Test:** submit `/growth-audit/` and `/contact/` and confirm delivery. Leads are also backed up to `hive-form-data/leads.jsonl` outside `public_html`.
7. **Search Console:** verify the domain and submit `https://hiveecommerce.com/sitemap.xml`.

**Updates:** edit content, run `npm run generate`, and re-upload `public_html` (delete old `_nuxt/` files first, or sync with deletion).

**Alternative hosts:** Netlify, Vercel or Cloudflare Pages can serve `.output/public`. Forms post to the Laravel API (`NUXT_PUBLIC_API_BASE`), so the host only needs to serve static files.

## 8. Performance and accessibility budget

- First load under 500 KB transferred on the homepage. three.js (≈130 KB gzipped) loads only after interaction or idle.
- Reduced motion: no smooth scroll, pinning, parallax or WebGL animation. Reveals become instant.
- WebGL: DPR capped, adaptive cell count, paused off-screen and in hidden tabs, disposed on unmount, static SVG poster fallback.
- WCAG 2.2 AA targets: semantic landmarks, skip link, keyboard-operable menus/accordions/filters, visible focus, labelled form fields with linked errors.

See `docs/QA-REPORT.md` for measured results and `docs/LAUNCH-CHECKLIST.md` for what is still needed from the business.
