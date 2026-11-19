# Hive Ecommerce: Three Design Concepts

> 2026-11-19 · **APPROVED: B-led (Digital Organism) + C globe for the ecosystem chapter · Fontshare fonts self-hosted**
> Working prototypes (real three.js/WebGL, desktop and mobile):
> - Concept A: `design/concepts/a-commerce-engine/index.html`
> - Concept B: `design/concepts/b-digital-organism/index.html`
> - Concept C: `design/concepts/c-global-network/index.html`
>
> Preview locally with `php -S 127.0.0.1:8792 -t design`, then open `http://127.0.0.1:8792/concepts/<folder>/`. Screenshots at four scroll positions, desktop (1440) and mobile (390), are in each `shots/` folder.
> Research inputs: `research/competitor-analysis/README.md`, `research/creative-references/references.md`.

**Shared ground rules for all three.** No reuse of the previous Hive design (Geist/Instrument Serif, paper-and-ink sections, hex-lattice hero, accordion services). No reference to any personal portfolio site. Content stays in the DOM; WebGL is one fixed layer behind it, never a single giant canvas holding the content. Every 3D element maps to the brand story: hive = many specialists, one intelligence; commerce = products moving to buyers.

---

## Concept A: Hive / Commerce Engine

**Idea.** Hive is the engine at the centre of a brand's commerce. A spherical honeycomb "core" of hexagonal cells breathes, pulses with data waves and pushes parcels along light streams to six marketplace nodes.

| Element | Direction |
|---|---|
| **Moodboard** | Active Theory (glass logo in particle haze), Psychoactive (HUD coordinates, cinematic fog), Igloo Inc (scroll-driven camera through a single object), sci-fi instrument panels, macro photos of honeycomb under raking light |
| **Palette** | Void `#060807`, Graphite `#0F1411`, Line `#1E2823`, Signal `#61CE70`, Ion `#A8F5B6`, Fog `#8B968F`, Bone `#E9EDE6` |
| **Typography** | Clash Grotesk (Fontshare, 400–600) for display and body; JetBrains Mono for HUD labels. Tight tracking, uppercase mono microcopy |
| **Hero composition** | Headline stacked bottom-left at 12rem; core sphere right of centre; a HUD frame with corner brackets; live "engine status" readout top-right |
| **Homepage layout** | Engine (hero), then a macro fly-in to the cells (what we do, with floating callouts), then a pull-back to six marketplace nodes with projected labels (ecosystem), then the camera following a stream past a five-step process panel, then ignition (CTA, core flares) |
| **3D concept** | 520 instanced hex prisms on a Fibonacci sphere (custom ShaderMaterial: per-instance noise height, travelling pulse bands, fresnel rim, pointer-raised cells); data streams as shader-dashed Bézier lines; instanced parcels riding the curves; dust points; bloom (desktop only) |
| **Interaction** | Pointer raycasts the core, and cells under the cursor rise and glow; camera parallax; a bottom-centre **dock** nav with a scroll-progress bar |
| **Storyboard** | 0% wide shot with the core idling, then 25% dolly into the cell surface as energy rises, then 50% crane up revealing streams and nodes, then 75% track along a stream, then 100% front-on as the core flares |
| **Mobile** | Core moves above the headline; 220 cells and 24 parcels, no bloom, DPR ≤ 1.3; dock reduced to progress + CTA |

**Risks.** A dark scene with a green glow sits close to ZonHack's dark + lime look and to a generic "tech agency" aesthetic. A sphere of spiky cells can read as a virus particle (fixed in the prototype by flattening the cells). "Engine" is also a word competitors use for programmes.

---

## Concept B: Hive / Digital Organism

**Idea.** Growth isn't a list of tasks; it's a living system. The brand is a single organism: a morphing membrane of hexagonal-ish cells with chlorophyll-green veins, surrounded by drifting pollen. It reacts to touch, evolves through the page, and "pollinates" six marketplace habitats.

| Element | Direction |
|---|---|
| **Moodboard** | Unseen Studio (editorial serif, surreal calm), Lusion (light frame around a physical 3D object), Messenger/Abeto (soft procedural worlds), botanical micrographs, leaf venation, honeycomb wax, Swiss editorial magazines |
| **Palette** | Bone `#ECEBE3`, Paper `#F6F5EF`, Ink `#0F1210`, Moss `#2A3A2F`, Chlorophyll `#61CE70`, Deep `#1E6B33`, Mute `#6B706A`; film grain overlay |
| **Typography** | **Cabinet Grotesk 800** (uppercase display), **Boska Italic** (serif counter-voice), **Satoshi** (body). The two display voices interleave word by word ("SELL *everywhere,* GROW AS ONE") |
| **Hero composition** | Type at 15–17rem wraps around and overlaps the organism, with `mix-blend-mode: difference` so the letters invert where they cross it; a three-column meta strip at the bottom |
| **Homepage layout** | Organism (hero), then Practice (12-column editorial essay with the organism parked aside), then Habitats (pollen gathers into six orbiting colonies, marketplace chips switch the copy), then Lifecycle (giant kinetic strip, Discover *strategize* Execute *optimize* Scale), then Grow (ink chapter CTA) |
| **3D concept** | Icosphere (128 subdivisions) with GPU vertex displacement from 2-octave simplex noise, twist and a pointer "push" field; analytic normals; fragment Worley/cellular noise for glowing cell walls plus fresnel and specular; 2,600 GPU-animated pollen points that morph between a cloud and six clusters (`uCluster`) |
| **Interaction** | Pointer dents and bulges the membrane at the hit point; a vertical **index nav** on the left (numbered, with an animated marker); marketplace chips steer the habitat state |
| **Storyboard** | Hero: a calm organism, centred. Practice: it twists and shrinks right as cells multiply. Habitat: it calms, and pollen clusters into six colonies. Lifecycle: high-amplitude morph while the type strip slides. Grow: it enlarges and the veins brighten on ink |
| **Mobile** | The organism parks in the top corner during text sections; 64 subdivisions and 900 pollen; DPR ≤ 1.4; the index nav becomes a menu |

**Risks.** The "organism" metaphor must stay grounded in commercial copy, or it can feel like an art studio rather than a growth partner. A dark object on light needs careful placement around text (handled per section in the prototype).

---

## Concept C: Hive / Global Commerce Network

**Idea.** Hive is the route to market. A globe made of hexagonal land-dots (real geography), white expansion routes between the six regions Hive serves, parcels in transit, and floating marketplace interface cards. The page starts on a bold signal-green field and turns to "night operations" as you scroll.

| Element | Direction |
|---|---|
| **Moodboard** | Airport split-flap departure boards, nautical charts, logistics control rooms, Worldcoin Globe (Lusion) for data-on-globe craft, Swiss transport signage |
| **Palette** | Field `#61CE70` (the hero background, a bold move nobody in the category makes), Ink `#0D1510`, Ink-2 `#16211A`, Paper `#F3F1EA`, Route `#FFFFFF`, Mute `#4B5A4F` |
| **Typography** | General Sans (Fontshare, 400–600) for display and body; IBM Plex Mono for board data |
| **Hero composition** | A ruled "departure board" header with a live ticker of marketplace local times; a 10rem headline bottom-left; the globe top-right partly off-canvas; a rotation readout |
| **Homepage layout** | Network (hero), then Routes (the globe zooms, routes animate, illustrative marketplace UI cards pop above regions), then Operating system (a five-column ruled board), then Next departure (CTA) |
| **3D concept** | Land sampled from a public-domain land/water mask into about 9k instanced hexagonal dots (baked to JSON in production); graticule; market pins; shader-animated route arcs (Bézier, travelling head); instanced parcels; colour transition green → night driven by scroll |
| **Interaction** | Drag to spin with inertia; pointer tilt; projected HTML cards that fade with globe-facing angle; the ticker is real data (local times) |
| **Storyboard** | Hero: the globe rotates slowly over Asia/Pacific. Routes: rotate to the Atlantic, zoom, cards appear. Operating system: the globe slides left and smaller. CTA: an enormous globe rises from below |
| **Mobile** | The globe sits above the text and is smaller, with a 2.3° dot grid (about 3k dots) and 10 parcels; the ticker is replaced by the logo + CTA board |

**Risks.** Globes are a familiar SaaS trope (Stripe/GitHub-style). The hexagon dots, departure-board system and green field must carry the distinctiveness. It is less emotionally ownable than an organism.

---

## Evaluation

Scored 1–5. "Distinct" = distance from ZonHack and the category; "Brand" = fit with the Hive metaphor and positioning; "Credible" = reads as a serious commercial partner; "Usable" = readability, navigation, mobile; "Feasible" = performance and build risk.

| Criterion | A Engine | B Organism | C Network |
|---|:-:|:-:|:-:|
| Originality | 3 | **5** | 4 |
| Distinct from ZonHack/category | 2 | **5** | 4 |
| Brand-story fit (hive) | 4 | **5** | 3 |
| Commercial credibility | 4 | 3 | **5** |
| Usability and readability | 3 | 4 | **5** |
| Technical feasibility / performance | 4 | **5** | 4 |
| **Total (30)** | 20 | **27** | 25 |

## Recommendation: B-led, with C's network as the ecosystem chapter

**Concept B** is the strongest identity. It is unlike any competitor, owns the "hive" story (cells, pollination, colonies), stays light and editorial (so it reads premium rather than "tech neon"), and is the cheapest to render well on phones (one mesh plus points).

Its weakness, commercial concreteness, is exactly **Concept C's** strength. So the recommended build is:

- **Identity, hero, typography, navigation, service storytelling:** Concept B.
- **Marketplace ecosystem chapter:** C's hexagon-dot globe, re-skinned in B's palette (ink dots on bone, chlorophyll routes), where the organism's pollen literally travels the routes to the six marketplaces.
- **Discard:** A's dark HUD look (too close to ZonHack) and C's full-green hero.

### What the build would include
- **Global scene:** one renderer and multiple "chapters" (organism, network, service objects) switched by scroll and route, with shared pollen.
- **Unique hero objects per service category:** the organism's cells re-formed as category forms (e.g. Advertising = pulsing cluster, Creative = faceted crystal, Operations = flowing lattice). Same shader family, distinct procedural geometry.
- **Page transitions:** an ink membrane wipe (WebGL with a CSS fallback); a cursor that bends the membrane.
- **Performance:** lazy scene chunks; quality tiers (desktop high, mobile and low-power reduced); render only when visible; static poster for reduced motion and no-WebGL; all copy in semantic HTML.
