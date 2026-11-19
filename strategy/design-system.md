> **RETIRED 2026-11-19.** Replaced by `design/DESIGN-SYSTEM.md` (the "Digital Organism" redesign). Kept for history.

# Hive Ecommerce: Design System v1

> Status: **Proposal for approval** · 2026-11-18
> This document maps directly to design tokens in the codebase (`app/assets/css/tokens.css` and the Tailwind theme).

---

## 0. Differentiation note (important)

ZonHack's live site uses **near-black `#1B1B1B` + chartreuse `#BFF747` + Plus Jakarta Sans** with a dark-dominant layout. The suggested Hive starting palette (dark charcoal + lime green) is in the same family. To avoid looking like a ZonHack derivative, Hive's system differs on four axes:

| Axis | ZonHack | Hive |
|---|---|---|
| Dominant surface | Dark everywhere | **Light-led** warm off-white, with dark "chapters" for drama |
| Accent hue | Yellow-chartreuse `#BFF747` | **Signal green `#61CE70`** (bluer, calmer), used sparingly |
| Typeface | Plus Jakarta Sans (rounded geometric) | **Geist** (precise grotesk) + **Instrument Serif** italic accents |
| Motif | Concentric rings, neon pills | **Hexagonal cell grid**, a structural "hive" lattice used as grid, mask and data motif |

## 1. Color

### Core palette

| Token | Hex | Use |
|---|---|---|
| `--ink-950` | `#0C110E` | Deepest dark: WebGL backdrop, footer |
| `--ink-900` | `#111713` | **Primary dark**: dark chapters, primary buttons on light |
| `--ink-800` | `#19231D` | **Secondary dark**: cards on dark, nav on scroll |
| `--ink-700` | `#243029` | Borders and dividers on dark |
| `--paper-50` | `#FFFFFF` | Cards on paper, form fields |
| `--paper-100` | `#F7F8F2` | **Primary background** (warm off-white) |
| `--paper-200` | `#EDEFE6` | Alternate light sections, hover fills |
| `--paper-300` | `#DDE1D5` | Borders on light |
| `--signal-400` | `#61CE70` | **Accent**: CTAs on dark, highlights, WebGL glow, focus rings on dark |
| `--signal-300` | `#8FE09A` | Accent hover on dark |
| `--signal-700` | `#237A38` | Accent **text/links on light** (5.0:1 on paper-100, AA) |
| `--signal-900` | `#123F1D` | Accent tint text on signal backgrounds |
| `--mute-500` | `#5F675F` | **Body muted text on light** (5.5:1, AA). *Refined from #777F78, which fails AA at 3.9:1* |
| `--mute-400` | `#777F78` | Large or decorative text only on light; labels on dark |
| `--mute-300` | `#A3ACA4` | Muted text on dark (6.9:1 on ink-800) |
| `--pollen-200` | `#E9E3C9` | *Optional* warm tint for highlights and data callouts (no orange) |
| `--danger` | `#C2412D` / `--success` = signal-700 | Form validation |

### Contrast checks (WCAG 2.2)

| Pair | Ratio | Pass |
|---|---|---|
| paper-100 on ink-900 | 17.0 | AAA |
| signal-400 on ink-900 | 9.2 | AAA |
| ink-900 on signal-400 (button text) | 9.2 | AAA |
| signal-700 on paper-100 | 5.0 | AA |
| mute-500 on paper-100 | 5.5 | AA |
| mute-300 on ink-800 | 6.9 | AA |
| ~~signal-400 on paper-100~~ | 1.9 | **Never use green text on light** |

### Section treatments

- **Paper** (default): paper-100 background, ink-900 text, signal-700 accents.
- **Paper-alt:** paper-200 background, used to separate adjacent paper sections.
- **Ink chapter:** ink-900 background with a subtle hex-grid texture at 4% opacity; paper text; signal-400 accents. Used for the hero, ecosystem, AI, results and final CTA.
- **Signal band:** signal-400 background with ink-900 text. Used only once or twice per page (stat strip, CTA).
- Transitions between paper and ink use a **curved clip-path reveal** on scroll, not a hard edge.

## 2. Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display / headings | **Geist** | 500, 600 | Tight tracking (-0.035em at display sizes) |
| Editorial accent | **Instrument Serif** (italic) | 400 | One or two words per headline, e.g. "Engineered for *eCommerce* growth" |
| Body / UI | **Geist** | 400, 500 | |
| Data / labels | **Geist Mono** | 400, 500 | Eyebrows, metrics, step numbers, uppercase with +0.08em tracking |

All fonts are open-source (SIL OFL) and self-hosted via `@nuxt/fonts`, so there are no third-party font requests.

### Fluid type scale (clamp, 360 → 1440px)

| Token | Size | Line-height | Use |
|---|---|---|---|
| `display-xl` | clamp(3rem, 8.4vw, 8.5rem) | 0.92 | Home hero |
| `display-lg` | clamp(2.5rem, 5.6vw, 5.5rem) | 0.98 | Page heroes |
| `h2` | clamp(2rem, 3.8vw, 3.75rem) | 1.04 | Section titles |
| `h3` | clamp(1.375rem, 2vw, 1.875rem) | 1.15 | Card titles |
| `h4` | 1.25rem | 1.25 | |
| `lead` | clamp(1.125rem, 1.4vw, 1.375rem) | 1.5 | Intro paragraphs |
| `body` | 1.0625rem (17px) | 1.6 | |
| `small` | 0.875rem | 1.5 | |
| `eyebrow` | 0.75rem mono, uppercase | 1.2 | |

Measure: body copy max 68ch.

## 3. Spacing (4px base)

`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 200`

Section rhythm uses `--section-y: clamp(5rem, 11vw, 10rem)`. Component padding: cards 24/32, buttons 14×22.

## 4. Grid

- **12-column grid**, `max-width: 1440px`, gutter `clamp(16px, 2vw, 24px)`, side margin `clamp(16px, 4vw, 56px)`.
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Editorial layouts deliberately break symmetry: headline over cols 1–8, supporting copy over cols 9–12, offset images.
- **Hex lattice:** a secondary decorative grid (pointy-top hexagons, 56px), used for backgrounds, masks and the ecosystem map.

## 5. Radius

| Token | Value | Use |
|---|---|---|
| `r-xs` | 6px | Tags, inputs inner |
| `r-sm` | 10px | Inputs, small cards |
| `r-md` | 16px | Cards |
| `r-lg` | 28px | Feature panels, media |
| `r-pill` | 999px | Buttons, chips |
| `hex` | clip-path | Avatars, icon tiles, media masks |

## 6. Elevation and borders

The system is flat by default. Depth comes from 1px borders (`paper-300` / `ink-700`) and layered surfaces. One soft shadow token, `0 30px 60px -30px rgb(17 23 19 / .25)`, is reserved for floating panels and the menu.

## 7. Buttons

| Variant | Light section | Dark section |
|---|---|---|
| **Primary** | ink-900 background, paper text, signal-400 arrow chip | signal-400 background, ink-900 text |
| **Secondary** | 1px ink-900 border, transparent | 1px paper/20% border, paper text |
| **Ghost / link** | Underline draws on hover, arrow nudges | Same |

- Height 52px (44px min touch target on small), pill radius, Geist 500.
- **Magnetic** on pointer devices (max 8px pull), with the label sliding up on hover (duplicate-text roll).
- Focus: 2px offset ring in signal-700 (light) or signal-400 (dark).
- Loading state: spinner replaces the arrow chip; disabled at 40% opacity.

## 8. Cards and modules

- **Service tile:** hex icon tile, title, one-line outcome, arrow. On hover the background floods ink-900 from the cursor's entry point and a mini illustration animates.
- **Solution panel** (large): sticky media left, scrolling content right.
- **Metric card:** mono label, large number, source footnote (mandatory).
- **Project card:** 4:5 media with clip-path reveal and category chip; cursor turns into a "View" bubble.
- **Testimonial:** quote, name, role, company and source badge. Rendered **only** when an approved testimonial exists.
- **Placeholder card:** dashed signal border plus a `Requires business input` label, used for missing data during build and review.

## 9. Iconography

- Custom **1.5px stroke, 24px grid** line icons with rounded joins, set inside hex tiles. Built as inline SVG Vue components.
- Base set: Lucide (ISC license), restyled to the stroke spec. Marketplace logos appear only as plain wordmarks or text where trademark guidelines allow. **[BUSINESS INPUT: confirm logo-usage rights]**

## 10. Imagery

- Product photography on paper tones with soft shadow, or 3D renders of generic, unbranded products.
- No stock "handshake/laptop" photos. Use abstract 3D, product close-ups, UI/dashboard compositions and data visualisation.
- Portfolio uses **only Hive-owned work**. Until then, demo projects carry a visible `Demo concept` badge.

## 11. Motion principles

1. **Purposeful.** Motion explains structure: reveal, connect, progress. Nothing loops forever except the ambient hero.
2. **Calm and weighted.** Default ease `cubic-bezier(.22,1,.36,1)` (expo-out). Durations: micro 180ms, UI 320ms, reveals 900ms, hero 1400ms.
3. **Choreographed.** Headlines reveal line by line (mask + 110% y), 60ms stagger. Cards stagger 80ms.
4. **Scroll-linked, not scroll-jacked.** Lenis smooth scroll with native fallback; pinned sections limited to two per page.
5. **Reduced motion.** With `prefers-reduced-motion: reduce`, Lenis is off, there are no pins, parallax or particles, and reveals become 200ms opacity fades. The WebGL hero is replaced with a static poster.
6. **Performance budget.** Animate only `transform`, `opacity` and `clip-path`. WebGL runs at a capped DPR (≤1.75 desktop, ≤1.25 mobile), pauses when off-screen or the tab is hidden, and uses reduced instance counts on low-end devices (`navigator.hardwareConcurrency ≤ 4` or `deviceMemory ≤ 4`).

### Signature interactions

| Interaction | Where |
|---|---|
| **Hive lattice hero** (WebGL instanced hexagons rising like a live bar chart, marketplace nodes linked by light) | Home hero |
| Custom cursor (dot + ring, context labels "View", "Drag", "Open") | Desktop only, `pointer: fine` |
| Magnetic buttons | All primary CTAs |
| Line-mask text reveals | All H1/H2 |
| Ink/paper curved transitions | Section boundaries |
| Horizontal pinned scroller | Home process section and services index |
| Interactive ecosystem map (SVG hex nodes, hover connects services) | Home and Services |
| Page transitions (ink panel wipe + title) | All route changes |
| Counters | Only for sourced metrics |

## 12. Accessibility baseline

WCAG 2.2 AA: semantic landmarks, a skip link, full keyboard navigation of the mega-menu and filters, `aria-expanded` and `aria-controls` on disclosures, visible focus, form errors linked via `aria-describedby`, `alt` text on all content imagery, and decorative canvases set to `aria-hidden`. Minimum tap target is 44×44.
