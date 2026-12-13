# Hive Ecommerce: "Digital Organism" Design System (v2)

> Approved 2026-11-19 (Concept B + Concept C globe, see `design/concepts/CONCEPTS.md`).
> **Supersedes** `strategy/design-system.md` (v1, retired). Tokens live in `app/assets/css/main.css`.

## 1. Idea

Growth is a living system, not a list of tasks. Hive is the **organism** behind a brand: many specialist "cells" sharing one nervous system. Every visual maps to that story:

| Element | Meaning |
|---|---|
| The organism (WebGL membrane with glowing cell walls) | The brand's growth system, alive and reacting |
| Eight procedural forms (cluster, spark, pod, crystal, lens, capsule, block) | The seven solution lines, each with its own body |
| Pollen (particles) | Signals, demand and data moving between cells, gathering into six colonies (marketplaces) |
| Hexagon-dot globe with routes | Where the organism reaches: real regions and marketplaces |
| Ink chapters | "Night" sections where the organism glows: services, solution, CTA |

## 2. Palette

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `bone` | `#ECEBE3` | Page base | |
| `paper` | `#F6F5EF` | Cards, form surfaces on ink | |
| `ink` | `#0F1210` | Text, ink chapters | 15.8:1 on bone |
| `ink-2` / `ink-3` | `#171C18` / `#232A25` | Surfaces on ink | |
| `moss` | `#2A3A2F` | Dark surface tone | |
| `chloro` | `#61CE70` | Signal: cell walls, CTAs on ink, accents | 9.5:1 on ink. **Never as text on bone** |
| `deep` | `#1E6B33` | Green text and accents on bone | 5.5:1 on bone |
| `mute` | `#5A5F59` | Secondary text on bone | 5.5:1 |
| `mute-d` | `#A9AEA7` | Secondary text on ink | 8.4:1 |
| `rule` / `rule-d` | `#CFCEC4` / `#2B332D` | Hairlines | |

There's no blue, no gradients and no glassmorphism. The background stays clean: no grain overlay, and only a sparse scatter of pollen. The organism body is a pale sage (lit `#DEE8D9`, shade `#859E8A`) with deep-green cell walls that glow chloro on ink.

## 3. Typography: two voices

| Voice | Font | Use |
|---|---|---|
| **Display** | Cabinet Grotesk 800, uppercase, −0.04em | Headlines (`d-mega`, `d-xl`, `d-lg`, `d-md`) |
| **Counter-voice** | Boska Italic | The word that carries emotion inside a headline: `*that grows.*` |
| **Body** | Satoshi 400/500/700 | Reading text, UI, labels |

All fonts come from Fontshare (ITF Free Font License) and are self-hosted in `/public/fonts`. Headlines are written as `UiRise` text: `*word*` switches voice and `|` breaks the line.

Scale (fluid): `d-mega` 3.6–17.5rem · `d-xl` 3–10.5rem · `d-lg` 2.4–6.6rem · `d-md` 1.9–3.6rem · `d-sm` 1.35–1.9rem · `essay` 1.75–4.1rem · `lede` 1.1–1.35rem.

## 4. Layout

- **Asymmetric editorial grid:** 12 columns, max 1560px, gutter `clamp(18px, 4.4vw, 72px)`. Text columns deliberately leave room for the organism (problem chapters push text right; solution chapters push it left).
- **Chapters, not cards:** content is lists, essays, ruled tables and numbered sequences. There are no rounded-card grids and no three-card rows.
- **Ink chapters** carry their own ink layer (`.chapter-ink::before`, painted between the page backdrop and the canvas). Contrast never depends on JavaScript.

## 5. Navigation

| Element | Behaviour |
|---|---|
| Top bar | Logo · **live section readout** ("03 — Ecosystem") · CTA · Menu. Hides on scroll down, inverts over ink chapters |
| Section index | Desktop (≥1280px) vertical list of the page's `data-index` chapters; click to jump |
| Menu | Full-screen ink membrane that grows from the menu button: giant primary links plus a live service explorer by solution line |
| Page transitions | An ink cell grows from the click point, the route swaps, then the cell recedes (`app.vue`) |
| Cursor | A pollen grain plus a lagging ring; labelled cell ("View", "Drag", "Enter") on interactive media. Fine pointers only |

## 6. Motion principles

1. **Motion tells the story.** The organism changes shape, calm, agitation and glow with each chapter (problem = agitated, solution = calm and bright).
2. **Organic easing:** `--ease-organic` (expo-out) for reveals, `--ease-membrane` for wipes.
3. **Words rise like stems:** each word of a headline rotates up from its baseline. In heroes this is pure CSS, so LCP never waits for JS.
4. **No scroll-jacking:** native scrolling with optional Lenis smoothing; the services gallery is a native horizontal scroller.
5. **Reduced motion:** no smooth scroll, no animated reveals, and the organism renders a single static frame per change.

## 7. WebGL architecture (`app/webgl/`)

| File | Role |
|---|---|
| `stage.ts` | One renderer behind all pages. Quality tiers, frame-rate-independent damping, pointer raycast, render-loop pause when the tab is hidden, full disposal |
| `states.ts` | Chapter presets (`hero`, `essay`, `globe`, `services`, `problem`, `solution`…) with desktop and mobile art direction. Sections opt in with `data-stage` |
| `organism.ts` | Icosphere with GPU displacement (2-octave simplex), 8 procedural morph forms, Worley cell walls, fresnel and specular |
| `pollen.ts` | GPU-animated points that morph between a cloud and six colonies |
| `globe.ts` | ~4.7k instanced hexagon land-dots (baked `public/data/land.json`), graticule, pins, shader routes, parcels |
| `forms.ts` | Form ids per solution line (no three.js import, so it is safe for SSR) |

**Performance guardrails:** three.js loads only after first paint, on the first interaction or after idle. Shaders compile asynchronously (`compileAsync`). Geometry detail is 64 / 40 / 32 by tier and DPR is capped at 1.75 / 1.3. **Software-only WebGL (SwiftShader, llvmpipe) never boots the stage.** The home hero shows a baked poster (`public/organism-poster.webp`, rendered from the real shader by `tools/make-poster.mjs`) until the live organism crossfades in.

## 8. Service storytelling

Each of the 37 service pages uses its solution line's organism **form** and a deterministic **seed** (unique cell pattern and noise), plus one of three narrative **archetypes** chosen from the seed:

| Archetype | Chapter order | Signature treatment |
|---|---|---|
| Diagnostic | Problem → Solution → Process → Deliverables | Numbered problems; inclusions as a grid |
| Blueprint | Process → Problem → Solution → Deliverables | Inclusions as specification rows |
| Exhibit | Solution → Problem → Process → Deliverables | Problems as pull quotes; inclusions as a horizontal specimen strip |

## 8. Home page: "hx" product look (2026-12-12)

The home page was redesigned to match the HiveLabs BD family look (clean, product-style) and **departs from sections 2–4 on purpose**. Everything is scoped to `.hx` (page root) and `html.home-hx`, so inner pages keep the editorial system above.

| Piece | Rule |
|---|---|
| Type | Inter Variable (SIL OFL, `/fonts/inter-var-latin.woff2`), sentence/title case, `hx-h1` / `hx-h2` / `hx-h3`, accent words via `*word*` in `HomeHxTitle` (green gradient `hx-accent`) |
| Palette | `cream #F7F8F2` base · `navy #13253A` headlines · `slate #5B6560` body · `line #E3E6DD` · `panel #0B1310` dark panels · `leaf #23964A` green text · `chloro` buttons (navy text on chloro for contrast) |
| Surfaces | `hx-card` (white, soft shadow), `hx-glass` (hero status cards), `hx-chip`, rounded dark `.hx-panel` (fill painted behind the canvas like `.chapter-ink`) |
| Chrome | Floating white pill nav (`SiteTopBar`, site-wide); on home the footer becomes a rounded panel |
| WebGL | `webgl/hive.ts`: instanced honeycomb (one draw call) driven by noise, a centre-out growth wave, pointer lift and a click shockwave. Inside any `.hx-panel` / `.chapter-ink` rect the cells render as glowing ink (per-pixel mask from `Stage.panelSource`), elsewhere as a light field. Presets `hxHero`, `hxIdea`, `hxLight`, `hxGlobe`, `hxPanel`, `hxCta`; the footer uses the hive when `scene: 'hive'` |
| Honesty | Hero cards and the before/after mock show product states, not results; sample figures stay labelled as sample data |
