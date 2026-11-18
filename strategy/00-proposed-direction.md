# Hive Ecommerce: Proposed Direction

> **APPROVED 2026-11-18**
> - Visual direction: light-led editorial
> - Hosting: static Nuxt build on Hostinger, with a PHP form handler
> - Toolchain: Node.js 22 LTS and Git installed
> - Services: all 7 categories approved for launch. Individual services still carry an `approval` flag, so any one can be hidden later.

> 2026-11-18 · Phase One (research) and Phases Two to Four (strategy, services, IA) are complete as drafts. Development has not started and waits for approval of this direction plus the decisions in §6.

## 1. What the research found (one minute)

- **ZonHack** is a real, roughly 200-person, Bangladesh-delivered agency selling **30+ overlapping services** to US SMB sellers. Its fees run from $19 one-off tasks to $1.5k–$12k per month retainers.
- Its trust signals are **weak or inconsistent**:
  - its stated experience varies from about 5 to 11+ years depending on the platform
  - its partner badges can't be verified
  - Clutch shows only 3 reviews, all from micro-clients
  - it has 2 undated case studies
  - its US address looks like a mailbox
- Its site is a **heavy Elementor template**: 8.3 MB, 232 requests, about 58k px tall on desktop.
- Its blog has about 470 posts, many of them programmatic (warehouse addresses by state, private-label product lists).
- Its look is **near-black + chartreuse #BFF747 + Plus Jakarta Sans**. That is close to the suggested Hive palette, so Hive needs deliberate differentiation.

## 2. Where Hive wins

| ZonHack | Hive |
|---|---|
| Breadth and hype | **Clarity and evidence** |
| 30+ à-la-carte services | **7 solution lines and 3 engagement models** (Audit → Project → Partnership) |
| Unverifiable claims | **Every number sourced; no fake proof** |
| Template, dark/neon | **Light-led editorial premium**, WebGL "Hive Lattice", fast and accessible |
| Thin Walmart and expansion offer | **Full Walmart hub and International Expansion** |
| Reporting promised | **Reporting shown** (sample dashboard, review cadence) |

## 3. Brand direction

- **Positioning:** one connected growth system for every marketplace you sell on.
- **Personality:** a calm expert operator, not a "growth hacker".
- **Hero line:** **Built to Scale. *Engineered* for eCommerce Growth.**
- **Visual identity:**
  - warm paper `#F7F8F2` as the lead surface, with ink `#111713` / `#19231D` chapters and signal green `#61CE70` used sparingly
  - Geist + Instrument Serif italic accents + Geist Mono for data
  - a hexagonal "hive lattice" as grid, mask and data motif
- **Palette refinement:** muted text darkened to `#5F675F`, because `#777F78` fails WCAG AA on light. Green text on light uses `#237A38`.

## 4. Experience concept

**Hero:** a WebGL field of instanced hexagonal cells.
- Cells rise and fall like a live sales chart.
- Light pulses travel between marketplace nodes (Amazon, Walmart, Shopify, TikTok Shop…).
- The pointer creates a soft "growth ripple".
- The hero lazy-loads, falls back to a static poster with reduced motion or low-power devices, and adapts its cell count on mobile.

**Homepage:** 18 sections arranged as 5 acts: Promise → Belief → Capability → Proof → Action.
- Includes a pinned horizontal process scroller, an interactive SVG ecosystem map, and an accordion services list instead of a card grid.
- Ink and paper sections meet at curved transitions.

## 5. Technical proposal

| Layer | Choice | Why |
|---|---|---|
| Framework | **Nuxt 4 (Vue 3, TypeScript)** | Your preference; SSR/SSG, file routing, SEO modules |
| Styling | **Tailwind CSS v4** + CSS custom-property tokens | Design system → tokens → utilities |
| Content | **Nuxt Content v3** (Markdown/YAML in the repo) | Git-based CMS: services, work, insights, FAQs as files. Each service has an `approval` flag. Can add a visual editor (Nuxt Studio) later. |
| Animation | **GSAP + ScrollTrigger**, **Lenis** | Industry standard; GSAP is now free, including its plugins |
| 3D | **three.js** directly, in a client-only lazy component | Smaller and more controllable than adding TresJS for one or two scenes |
| SEO | `@nuxtjs/seo` (sitemap, robots, schema.org, OG images) | Structured data, sitemap and canonicals out of the box |
| Images / fonts | `@nuxt/image`, `@nuxt/fonts` (self-hosted) | Performance |
| Forms | Client validation, then a PHP endpoint (Hostinger) **or** a Nitro route (Node hosting). Both validate on the server and use a honeypot, time-trap, rate limit and optional Turnstile, sending by SMTP plus an optional webhook. | Secure, no third-party form SaaS; runs on any host |
| Hosting | **Static generate → Hostinger** (default), or a Node host | See §6 |

**Environment note:** this machine has **no Node.js installed**. Only XAMPP PHP 8.5 and no git were found. Nuxt needs Node 22 LTS.

## 6. Decisions needed before development

1. **Approve the direction**: positioning, the light-led visual identity (vs. dark-dominant), and the 7 solution lines.
2. **Which services Hive actually offers.** Review `strategy/service-architecture.md`. Until confirmed, all services are built as `draft`; only approved ones render publicly.
3. **Hosting.** hiveecommerce.com currently shows a **Hostinger "Coming soon"** page. Recommended default, which works on any Hostinger plan: **Nuxt static generation (SSG)** uploaded to `public_html`, plus a small hardened **PHP form endpoint** (validation, honeypot, rate limit, SMTP). This keeps full SEO, since every page is pre-rendered HTML. The alternative is a Hostinger plan with Node.js app support, or Vercel/Netlify.
4. **Installing Node.js 22 LTS** (and optionally git) on this machine, which is required to build Nuxt.
5. **Business information** (can come later; placeholders are clearly marked until then): WhatsApp number, booking link, email, address/legal entity, team, real metrics, testimonials, case studies, portfolio assets, logo files (if any exist).
