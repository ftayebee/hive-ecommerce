# QA Report

> Date: 2026-11-18 · Build: `nuxt generate` (Nuxt 4.6.4, Node 26.13.1) · Served locally with the PHP router (`tools/php-router.php`, gzip on) to mimic Hostinger.
> Browsers: Chromium (built-in pane) and Microsoft Edge headless (Lighthouse 12).

## 1. Summary

| Area | Result |
|---|---|
| Build | ✅ 177 prerendered routes (80 HTML pages + payloads, sitemap and robots), 0 prerender errors (`failOnError: true`) |
| TypeScript | ✅ `vue-tsc -b --noEmit` exit 0 |
| Internal links | ✅ 79 crawlable pages, 0 broken links, 0 non-200 responses. Unknown URLs return 404 with a branded page. |
| SEO metadata | ✅ 1 `<h1>` per page, self-referencing canonical with trailing slash, meta description 70–160 chars, OG image + Twitter card on every page |
| Sitemap | ✅ `sitemap.xml` holds exactly the 79 crawlable pages. The thank-you page is excluded and noindexed. |
| robots.txt | ✅ Allows all and references the sitemap. Disallows `/growth-audit/thank-you/` and `/api/`. |
| Structured data | ✅ Organization + WebSite (all), ProfessionalService (home), Service + OfferCatalog (hubs), Service (service pages), BreadcrumbList (inner pages), FAQPage (pages with FAQs), BlogPosting (articles), CreativeWork (work). No self-served review ratings. |
| Hydration | ✅ No warnings on 15 representative pages (production build with hydration debugging on) |
| Forms | ✅ Full flow tested (see §4) |
| Accessibility | ✅ Lighthouse 100 on all tested pages after fixes |

## 2. Lighthouse (local static build, simulated throttling)

| Page | Device | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 81 | 100* | 100 | 100 | 2.6 s | 2.7 s | 450 ms | 0 |
| `/` | Desktop | 99 | 100* | 100 | 100 | 0.6 s | 0.9 s | 60 ms | 0.003 |
| `/services/amazon/ppc-management/` | Mobile | 85 | 100 | 100 | 100 | 2.6 s | 3.5 s | 160 ms | 0 |
| `/services/amazon/ppc-management/` | Desktop | 99 | 100 | 100 | 100 | 0.6 s | 0.8 s | 10 ms | 0.002 |
| `/work/` | Mobile | 89 | 100 | 100 | 100 | 2.6 s | 3.0 s | 130 ms | 0 |
| `/insights/tacos-vs-acos-profit-targets/` | Mobile | 85 | 100 | 100 | 100 | 2.4 s | 2.5 s | 380 ms | 0 |
| `/growth-audit/` | Mobile | 88 | 100 | 100 | 100 | 2.5 s | 3.0 s | 170 ms | 0 |
| `/contact/` | Mobile | 93 | 100 | 100 | 100 | 2.2 s | 2.7 s | 150 ms | 0.001 |

\*Homepage accessibility was 96 in this run because of one contrast issue in the facts band. It was fixed and re-measured at 100.

**Notes**
- Mobile scores use Lighthouse's simulated slow 4G with 4× CPU throttling against PHP's single-threaded dev server (TTFB around 120–450 ms). Hostinger's LiteSpeed with Brotli and HTTP/2 should do better. **Re-run Lighthouse on the live domain after launch.**
- Homepage transfer is about 450 KB on first load (down from 2.5 MB in the first build; ZonHack's homepage is about 8.3 MB). three.js loads only after interaction or idle.
- CLS stays at or below 0.05 on every tested page.

### Performance work done during QA
1. Removed about 215 KB of service copy from every page: a build-time lightweight catalog for menus, with full content delivered through a 3 KB payload per page.
2. Tree-shaken three.js through named re-exports (725 KB to 528 KB raw). WebGL now loads on first interaction or after load and idle.
3. GSAP and Lenis are lazy-loaded after first paint, out of the critical path.
4. Hero reveals run in pure CSS, so LCP no longer waits for JavaScript.
5. Fewer DOM nodes in menus: inactive lists are no longer rendered.

## 3. Functional checks

| Check | Result |
|---|---|
| Desktop mega-menu (hover, click, focus, category switching, Escape, click-outside) | ✅ (Escape and click-outside added during QA) |
| Mobile menu (open, accordion, navigate, closes on route change, body scroll lock) | ✅ (fixed: the panel was clipped by the header's transform, now teleported to `<body>`) |
| Header CTA hidden under 640 px | ✅ (fixed: class conflict) |
| Services directory: category filter + text search + empty state | ✅ |
| Work filter (7 categories, counts, empty categories disabled) | ✅ |
| FAQ accordions (`aria-expanded`, `aria-controls`, keyboard) | ✅ |
| Ecosystem map (buttons with `aria-pressed`, live region) | ✅ |
| Industries carousel (buttons, drag, native swipe) | ✅ |
| Work lightbox (open, close button, Escape) | ✅ |
| Client-side navigation loads payload JSON, not data bundles | ✅ |
| Reduced motion: reveals instant, no Lenis, no pinning, WebGL static frame | ✅ (code paths reviewed; CSS media query verified) |
| No-JS: all content visible (`.js-motion` is only added by a head script, with a 4 s fail-safe) | ✅ |
| 404 page | ✅ |
| Analytics plugin loads nothing unless an ID is configured | ✅ |

## 4. Form and endpoint tests

Endpoint `/api/submit.php`, tested on the local PHP server:

| Case | Expected | Result |
|---|---|---|
| GET request | 405 | ✅ 405 |
| Invalid email, missing store and consent | 422 + field errors | ✅ |
| Honeypot filled | Silent 200, nothing processed | ✅ |
| Submitted in under 3 s | Silent 200, nothing processed | ✅ |
| Unknown form type | 400 | ✅ |
| Contact message under 10 chars | 422 | ✅ |
| Valid, no delivery configured | 502 + lead backed up to `hive-form-data/leads.jsonl` | ✅ |
| Valid, with webhook | 200, webhook receives JSON | ✅ (mock webhook received the payload) |
| Over 5 valid submissions in 15 min from one IP | 429 | ✅ |

Browser flow on `/growth-audit/`: empty submit shows 4 inline errors and focus moves to the first invalid field; step 2 opens; consent is required; submit redirects to `/growth-audit/thank-you/` ✅.

**Not testable locally:** real SMTP delivery through Hostinger (needs mailbox credentials) and Cloudflare Turnstile (needs keys). Test both after deployment (LAUNCH-CHECKLIST §D).

## 5. Responsive checks

Checked at 375 px (mobile emulation), about 800–1024 px (pane width) and 1280–1366 px:
- No horizontal overflow at 375 px. Body `scrollWidth` equals the viewport.
- Hero, navigation, services list, ecosystem, process (vertical stack on mobile, pinned horizontal scroll on desktop), work grid, forms and footer all reflow correctly.
- Nav wrapping at 1024 px fixed: tighter spacing, and "Contact" hidden in the top bar below 1280 px (it stays reachable through the CTA, footer and mobile menu).

## 6. Browser compatibility

| Browser | Status |
|---|---|
| Chromium / Chrome | ✅ Tested (pane) |
| Microsoft Edge | ✅ Tested (headless Lighthouse runs) |
| Firefox, Safari (macOS/iOS), Samsung Internet | ⚠️ **Not tested on real devices from this Windows environment.** The code uses broadly supported features: CSS `clip-path`, `svh` units, `color-mix`, Tailwind v4 output (targets Safari 16.4+, Chrome 111+, Firefox 128+), WebGL1/2 through three.js with a graceful poster fallback. Recommend a pass on BrowserStack or real devices before launch. |

## 7. Content and compliance checks

- No fabricated statistics, client names, logos, testimonials, certifications or team members. The homepage facts band shows only facts about the offering (counts of solution lines, services and platforms, and the stages of the operating model).
- Demo portfolio items are labelled **"Demo concept"** on cards and detail pages, with a fictional-brand disclaimer.
- The sample dashboard is labelled **"Sample · illustrative data"** with a caption.
- Legal pages carry a visible **"Draft pending legal review"** notice until the entity name and email are supplied.
- External article links: gov.uk, europa.eu and eur-lex links are standard official URLs. **Seller Central help links** (G1801 Code of Conduct, G200390640 product detail page rules, G202102950 A+ Content, G200213130 FBA reimbursement policy) match known article IDs, but they need a seller login, so they **could not be checked live**. Click through once while logged in.
- No ZonHack text, imagery, testimonials or layouts were reused. The visual identity was deliberately differentiated (see `strategy/design-system.md` §0).

## 8. Known limitations and follow-ups

1. **Mobile performance 81–93** under simulated throttling. Further gains are possible by trimming homepage DOM size (about 2,000 nodes), splitting Nuxt Content's client runtime, or replacing the three.js hero with a custom WebGL2 shader (it is about 130 KB gzipped and lazy today).
2. **Two article titles are 68–69 characters** (search engines may truncate them). Shorten them in the frontmatter if needed.
3. **Case studies** are deliberately not built until genuine data exists.
4. **Hidden-pane testing artifact:** in the agent's hidden browser pane, `requestAnimationFrame` pauses, which stalls Vue page transitions. This does not happen in a visible browser, where navigation was verified.
5. **Cookie consent banner** is not included, because no cookies are set by default. Add one before enabling GA4 for UK/EU visitors.
