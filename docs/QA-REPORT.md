# QA Report: "Digital Organism" Redesign

> 2026-11-19 · Build: `nuxt generate` (Nuxt 4.6.4, Node 26) served by `tools/php-router.php` (gzip, as on Hostinger).
> Browsers: Microsoft Edge (Chromium) via Playwright 1.65 with hardware WebGL; Edge with `--disable-gpu` for the fallback path.

## 1. Summary

| Area | Result |
|---|---|
| Build | ✅ 177 prerendered routes, 0 errors |
| TypeScript | ✅ `vue-tsc -b --noEmit` exit 0 |
| End-to-end suite (`tools/qa-e2e.mjs`) | ✅ **19/19 checks pass** (§3) |
| Crawl | ✅ 79 pages, all 200, exactly one `<h1>`, self-referencing canonical |
| Accessibility (Lighthouse) | ✅ 100 on all 10 measured page/device runs |
| SEO / Best practices | ✅ 100 / 100 on all measured runs |
| CLS | ✅ 0 on all measured runs |
| Console errors | ✅ none on home (desktop/mobile) or during navigation |

## 2. Lighthouse (local static build, simulated throttling)

See `qa/lighthouse.md` for the latest table.

| Page | Device | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 88 | 100 | 100 | 100 | 2.9 s | 270 ms | 0 |
| `/` | Desktop | 93 | 100 | 100 | 100 | 0.9 s | 190 ms | 0 |
| `/services/amazon/ppc-management/` | Mobile | 73 | 100 | 100 | 100 | 4.6 s | 320 ms | 0 |
| `/services/amazon/ppc-management/` | Desktop | 94 | 100 | 100 | 100 | 0.9 s | 180 ms | 0 |
| `/services/walmart/` | Mobile | 80 | 100 | 100 | 100 | 4.5 s | 140 ms | 0 |
| `/work/` | Mobile | 77 | 100 | 100 | 100 | 4.3 s | 280 ms | 0 |
| `/growth-audit/` | Mobile | 86 | 100 | 100 | 100 | 3.8 s | 110 ms | 0 |
| `/insights/…` | Mobile | 75 | 100 | 100 | 100 | 4.5 s | 250 ms | 0 |
| `/about/` | Desktop | 95 | 100 | 100 | 100 | 0.8 s | 180 ms | 0 |
| `/contact/` | Mobile | 85 | 100 | 100 | 100 | 3.9 s | 100 ms | 0 |

Mobile figures use Lighthouse's slow-4G and 4× CPU simulation against PHP's single-threaded dev server. Inner-page mobile LCP is the large headline's word-rise animation (capped stagger). Re-measure on the live Hostinger domain (Brotli, HTTP/2).

### Performance problems found and fixed during QA

| Problem | Fix |
|---|---|
| Icosahedron detail 120 (~290k triangles) caused 7–10 s blocking on mobile | Detail 64 / 40 / 32 by tier (≤ 84k triangles) |
| Synchronous shader compile blocked the main thread | `renderer.compileAsync()` before the loop starts |
| Software WebGL (SwiftShader) took 7.7 s to boot | Detect software renderers and keep the poster plus static ink chapters |
| WebGL competed with first paint | Boot on first interaction, or after `load` + idle |
| Home LCP waited for a client-only poster | Poster rendered in SSR with `preload` + `fetchpriority=high` |

## 3. End-to-end checks (`node tools/qa-e2e.mjs`)

| # | Check | Result |
|---|---|---|
| 1–4 | Home desktop + mobile: WebGL stage boots, no console errors | ✅ |
| 5–6 | Menu opens; closes on Escape | ✅ |
| 7 | Menu navigation with membrane page transition completes (new h1 present) | ✅ |
| 8–9 | Client-side navigation to a service page loads the 3 KB payload JSON, not the full data chunk | ✅ |
| 10 | Navigation produces no console errors | ✅ |
| 11 | Work category filter narrows the grid (12 → 1) | ✅ |
| 12 | Services directory search filters | ✅ |
| 13–15 | Growth audit: empty submit shows 4 errors → step 2 → consent → submit → thank-you (PHP endpoint + mock webhook) | ✅ |
| 16 | Contact form client validation (email, length, consent) | ✅ |
| 17 | Reduced motion: no animated initial states | ✅ |
| 18 | Software/no-GPU browser: stage doesn't boot; poster visible; ink chapters solid | ✅ |
| 19 | Full crawl: status 200, one h1, canonical on 79 pages | ✅ |

### Bugs found and fixed through testing

1. **Click lost on "Continue"** (a real UX bug): after a validation error, blurring a corrected field removed its error line, the button shifted up mid-click and the click was lost. **Fix:** errors clear live as the user types, so the layout is stable before they click.
2. **`<select>` binding** made explicit (`:value` + `change`) and re-validated on change.
3. **Mobile menu panel clipped** by the header's transform (from the previous build) → menu rebuilt as a full-screen layer.
4. **Hydration-safe reveals:** reveal state uses a `data-in` attribute (not a class) and starts after hydration.

## 4. Visual QA

Screenshots: `qa/screens/` (desktop 1440 / tablet 820 / mobile 390) and the boards `qa/board-desktop.jpg` and `qa/board-mobile.jpg`.

Issues found by comparing screenshots against the approved concept, all fixed:

| Issue | Fix |
|---|---|
| `mix-blend-mode: difference` turned the green organism pink behind headlines (off-brand) | Blend removed; organism positioned beside the type |
| Organism covering inner-page headlines | Page-hero state moved right and scaled; titles capped at 62% width |
| Organism too large on phones (sized by viewport height) | Sizing now uses the smaller viewport side; mobile and tablet art direction parks it in corners during text-heavy chapters |
| Tablet used desktop compositions | Stage treats <1024px as mobile art direction; hero headline anchors bottom until `lg` |
| Light text on bone when an ink chapter was off-centre | Ink chapters carry their own ink layer between the backdrop and the canvas |
| Pinned (scroll-jacked) services gallery broke layering and accessibility | Replaced by a native horizontal gallery (drag, arrows, keyboard, wheel) |

## 5. Browser coverage

| Browser | Status |
|---|---|
| Edge / Chromium (desktop + mobile emulation) | ✅ Automated (Playwright) |
| Edge with GPU disabled (software fallback) | ✅ Automated |
| Firefox, Safari (macOS/iOS), Samsung Internet | ⚠️ **Not tested.** This is a Windows machine with no WebKit or Firefox runtime installed. The code uses standard WebGL1/2 through three.js, CSS `clip-path`, `svh`, `color-mix` and Tailwind v4 output (Safari 16.4+). Recommend a BrowserStack or real-device pass before launch, especially iOS Safari WebGL. |

## 6. Known limitations

- Business information gaps are unchanged; see `docs/LAUNCH-CHECKLIST.md`.
- Portfolio items are clearly labelled **demo concepts**; there are no case studies until real ones exist.
- The poster must be regenerated (`node tools/make-poster.mjs`) if the organism shader or hero state changes.
- Reference and competitor screenshots in `research/` show third-party sites. Keep the repository private, or remove those folders before making it public.
