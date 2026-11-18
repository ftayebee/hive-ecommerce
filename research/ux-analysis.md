# ZonHack: UX, Design and Performance Analysis

> Accessed 2026-11-18. Desktop (pane width ~800px) and mobile emulation (375×812) in Chromium. Performance numbers are a single uncached navigation measured with the Performance API. They are indicative, not a formal Lighthouse run.

## 1. Measured performance (homepage)

| Metric | Value | Comment |
|---|---|---|
| TTFB | ~330 ms | Fine (Cloudflare) |
| DOMContentLoaded | ~2.6 s | Slow |
| Load event | ~4.1 s | Slow |
| Requests | 232 | Very high |
| Transfer size | **~8.3 MB** | Very heavy: ~5.9 MB images, ~470 KB JS, ~250 KB CSS |
| Script tags | 103 | Elementor plus plugins |
| Stylesheets | 66 | |
| Images in DOM | 103 | About 50 portfolio thumbnails on the homepage |
| Page height | ~58,800 px desktop / ~18,700 px mobile | Very long, mostly the portfolio grid |
| Fonts | Plus Jakarta Sans, all 18 weights/styles requested | Wasteful |
| Third parties | GTM, GA, Google Ads/DoubleClick, Cloudflare Insights | |

**Hive target:** under 1.5 MB on first load (excluding lazy WebGL), under 60 requests, LCP under 2.5 s on 4G mobile, CLS under 0.05.

## 2. What works well (learn from it)

1. **Clear lead offer.** "Get a Free Growth Audit" is the hero CTA. It is a low-friction entry point and validates Hive's planned primary CTA.
2. **Breadth signals capability.** Buyers see that one vendor can handle many marketplaces.
3. **Specific promotional offer.** The "TACoS Crusher" programme turns an abstract service into a concrete outcome, though as a guarantee it is risky.
4. **Process section** (3 steps) lowers perceived risk.
5. **Least-privilege onboarding page** (`/seller-central-access-instructions/`) is a strong trust pattern worth matching, with Hive's own wording.
6. **Blog "honest broker" tone** ("when not to hire an agency") builds credibility.
7. **Multiple contact channels** (WhatsApp, Telegram, phone, Calendly) suit international SMB sellers.
8. **Dark plus bright accent** creates energy and contrast, though it is also a category cliché.

## 3. What feels outdated or weak

| Area | Issue |
|---|---|
| **Hero** | The typed-text headline is semantically broken (the H1 reads as fragments) and cuts words mid-type. The partner badges are clipped on mobile. The headline says "sell more / convert better", which is generic and has no audience or differentiation. |
| **Visual system** | An Elementor template look: identical icon cards, uniform radius, concentric-ring stock background, and a neon-on-black aesthetic common to "growth-hacker" agencies. |
| **Information density** | 30+ services with overlapping names (Product Listing, Listing Restatement, Listing Image Creation, A+ Content…). This creates choice paralysis. |
| **Homepage length** | About 50 portfolio thumbnails dumped inline, followed by duplicated testimonial slides. No narrative arc. |
| **Off-goal sections** | A "Follow us on social" section mid-page pulls visitors away from conversion. |
| **Trust** | Counters render "0" without JavaScript (crawlers and no-JS users see 0). Unverifiable partner badges. Inconsistent experience claims across platforms. Only 1 of 4 testimonials fully attributed. Brand name misspelt as "ZoneHack" inside testimonials. |
| **Proof** | Portfolio items have no context or results. Only 2 case studies, with no date or author and internal inconsistencies. |
| **Navigation** | No persistent header CTA. The mega-menu mixes programmes, services and promos. Some service URLs sit at root, others under `/services/`. |
| **Contact** | No visible inline form on the contact page. Two different Bangladesh addresses. No response-time promise. |
| **Mobile** | The hamburger is a plain lime square with a weak icon affordance. The H1 is only 26px. The hero animation truncates text. Content stacks into a ~19k px scroll. |
| **Accessibility** | Lime-on-white combinations in places, decorative motion without reduced-motion handling, images without alt text on `/proof/`, and comment forms enabled on portfolio pages. |
| **Performance** | 8 MB pages, 100+ scripts and an unoptimised font load hurt Core Web Vitals, especially on mobile. |
| **Content SEO** | Volume-driven programmatic posts (warehouse addresses, private-label lists) bring traffic with weak buying intent. No author E-E-A-T signals. |

## 4. Lead generation strategy (observed)

```
Traffic (SEO blog ~470 posts + Google Ads)
  → In-post banners (TACoS offer) + Calendly "free strategy session"
  → Service pages → "Get a Free Growth Audit" / "Get Free Quote" / Quick Order checkout
  → WhatsApp / Telegram / phone for fast conversations
  → Affiliate referrals (% of client fees)
```

Strength: many entry points. Weakness: no single, well-designed audit funnel, no qualification questions and no visible inline forms.

## 5. Mobile responsiveness summary

- No horizontal overflow at 375px.
- The hero is legible but the animation truncates text. The badge row is clipped.
- Tap targets are mostly adequate (only 1 under 32px in the first 3,000px).
- Page height is excessive. The portfolio and testimonial carousels dominate.

## 6. Opportunities for Hive (UX-specific)

1. **One clear narrative**: Promise → Belief → Capability → Proof → Action (see `strategy/information-architecture.md`).
2. **Persistent header CTA** and a sticky mobile CTA.
3. **Seven solution lines** instead of 30+ services, with outcome-led microcopy.
4. **Server-rendered facts.** Never hide numbers behind JS counters; animate them as progressive enhancement only.
5. **Portfolio as stories**: brief, approach, services and outcome where available.
6. **A two-step audit form** with qualification fields and a booking link on the thank-you page.
7. **Performance as a brand signal**: a premium feel at under 20% of ZonHack's page weight.
8. **Accessible motion**: reduced-motion fallbacks and a WebGL poster image.
