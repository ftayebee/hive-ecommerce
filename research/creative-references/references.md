# Creative-Technology References for the Hive Ecommerce Redesign (Three.js / WebGL)

Compiled: 2026-11-19. Research method: WebSearch and WebFetch only (no browser automation), so nothing here was checked by running the sites in a browser.

## How to read this document

- **confirmed (source: link)** means a primary or near-primary source states the claim: a studio case study, an Awwwards case study written by the studio, an Awwwards site record, the studio's own project page, or a Codrops write-up by the builders.
- **observed/inferred** means the claim comes from listing tags, third-party roundups, the site's visible copy, or common practice for this kind of effect. Treat these as hypotheses to check by inspecting the live site.
- Codrops (tympanus.net) refused direct fetches (HTTP 403). Codrops claims marked "confirmed" were stated in the article summaries returned by search. They were not read from the full article text, so re-check them before quoting them publicly.
- The award dates come from Awwwards site records unless another source is named.

---

## Part A: The four studio sites

### 1. Lusion: lusion.co (v3)
1. **URL / credits:** https://lusion.co/. Built by Lusion (Bristol, UK). v3 was Awwwards SOTD on 2023-10-02 (score 8.25), plus a Developer Award (8.41) where Animations/Transitions scored 10/10. confirmed (source: https://www.awwwards.com/sites/lusion-v3). It was also listed as Awwwards Developer Site of the Year 2023. confirmed (source: https://www.awwwards.com/annual-awards-2023/developer-site-of-the-year). The redesign was entered at Cannes Lions 2024 for Digital Craft. confirmed (source: https://lovethework.com/work-awards/entries/725383)
2. **What is unique:** The hero is a real-time, sound-enabled 3D scene (PLAY/MUTE controls), and every page ends in a "Keep scrolling to learn more → Next page" hand-off. The studio site is treated as an endless reel, not as pages. observed/inferred (from the fetched page copy at https://lusion.co/)
3. **3D techniques:** Real-time WebGL with a custom pipeline. Lusion builds each project "from scratch" with its own systems rather than templates. confirmed (source: https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/, via summary). The specific shader stack (soft-body or particle hero, post-processing) is not publicly documented. observed/inferred
4. **Animation techniques:** Awwwards highlights "Scroll animation" and "Reactive cursor interaction". confirmed (source: Awwwards record above). The easing and physics libraries are not documented. observed/inferred
5. **Scrolling approach:** Scroll drives both the WebGL scene and the DOM, and a footer "next page" hand-off chains the pages together. observed/inferred
6. **Navigation approach:** A minimal header ("Let's talk", Menu/Close toggle) leads to a full-screen menu (Home, About, Projects, Contact, plus an external Labs link). An R&D sandbox lives at labs.lusion.co. confirmed (source: https://lusion.co/ page content)
7. **What Hive can learn:** Keep a separate "Labs" playground so experiments don't bloat the commercial site. Use the "continue to next page" footer pattern to raise pages per session. Pair real-time 3D with very restrained UI typography.
8. **Do NOT copy:** Lusion's hero object and its sound-reactive intro, the footer "next page" scroll-through as a signature, and their monochrome-plus-accent art direction. All three are strongly associated with Lusion.

### 2. Unseen Studio: unseen.co
1. **URL / credits:** https://unseen.co/. Built by Unseen Studio (formerly GC), Bristol. Awwwards Site of the Month, February 2023. The studio reports winning Awwwards Studio of the Year the previous year. confirmed (source: https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html)
2. **What is unique:** Every main page is its own 3D "place": a home meadow, a contact scene, a Z-axis projects corridor, and a draggable infinite "Unseen World" grid. The site connects them with camera moves rather than cuts, and adds playful details such as 3D-recreated pixelated 90s cursors and a wireframe globe. confirmed (source: same case study)
3. **3D techniques:** Each page is a separate `THREE.Scene` instance. The home scene uses baked lighting, **instanced grass with noise-driven wind**, a **planar reflection with a basic fluid simulation** for mouse interaction, and falling cherry-blossom particles. Text renders through **troika-three-text**. Assets ship as **KTX2 textures and Draco glTF**. A final pass adds subtle noise, **chromatic aberration** and vignette. confirmed (source: same case study)
4. **Animation techniques:** Page transitions render both scenes to **separate render targets**, then a "transition pass" fragment shader blends them. Camera moves in both scenes stay synced, and the Projects transition uses a "diving underwater" effect. Home ↔ Contact navigation follows a **camera curve authored in Blender**. confirmed (source: same case study)
5. **Scrolling approach:** **Virtual scroll** on the Projects page. Content sits outside the fog and frustum and moves along Z with scroll, with each project's Z-length computed at build time to decide show and hide. confirmed (source: same case study)
6. **Navigation approach:** The "Unseen World" page is an **infinite draggable grid**: a virtual X/Y updates from drag input and the row/column layout is recomputed from it. The menu offers Index, Projects, Contact and World, with an audio-or-silent entry gate. confirmed (sources: same case study; https://unseen.co/projects/cult-of-the-north/)
7. **What Hive can learn:** The multi-scene architecture (one Scene per route, render-target crossfade) suits Nuxt routes very well. The **virtual Z-scroll projects list** is a strong pattern for a case-study index. KTX2 + Draco is the baseline asset pipeline.
8. **Do NOT copy:** The pastoral meadow and blossom home, the underwater dive transition, the retro pixel cursors, and the "World" draggable universe concept. These are Unseen's signatures. Hive should keep the architecture but invent its own world (see "hive cells" in the technique notes).

### 3. Active Theory: activetheory.net (V6)
1. **URL / credits:** https://activetheory.net/. Built by Active Theory (LA / Amsterdam, founded 2012). V6 was Awwwards SOTD on 2024-02-06 (7.95) with a Dev Award (7.92), scoring 9.60 for Animations/Transitions. Awwwards highlights its Home Navigation and Particle Effect elements. confirmed (source: https://www.awwwards.com/sites/active-theory-v6)
2. **What is unique:** The portfolio works as a **multiplayer, AI-chat-enabled 3D space**. In Awwwards' words, "V6 brings new rendering techniques, AI chat and multiplayer". confirmed (source: same)
3. **3D techniques:** Everything runs on their in-house **Hydra** framework: a 3D engine tuned for high graphics throughput at low CPU cost, a GUI that lets designers assemble 3D scenes without code, a GPU particle system, and an in-house post-processing layer. The **Aura** runtime later replaced Electron for native targets, and the Hydra 3D engine replaced three.js in their workflow. confirmed (source: Active Theory Medium posts, https://medium.com/active-theory/the-story-of-technology-built-at-active-theory-5d17ae0e3fb4, https://medium.com/active-theory/neon-a-webgl-installation-fdf540c42152, via search summaries; direct fetch returned 403)
4. **Animation techniques:** Particle lifecycles and behaviours are composed from small simulation functions in Hydra. confirmed (source: Mira and Neon Medium posts, via summary). The page-transition specifics for V6 are not documented. observed/inferred
5. **Scrolling approach:** Primarily spatial/explorative navigation inside a WebGL world rather than document scroll. observed/inferred
6. **Navigation approach:** In-world "Home Navigation" with project info overlays and a contact page. confirmed (source: Awwwards elements list). Multiplayer presence and AI chat are part of the navigation experience. confirmed (source: Awwwards description)
7. **What Hive can learn:** Invest in **tooling**, such as a scene editor or tweak GUI, so designers can tune 3D without developers. Even a lil-gui or Tweakpane panel saved to JSON captures most of the value. An AI chat entry point inside an immersive site is now a proven pattern, and it fits a growth agency's "talk to a strategist" call to action.
8. **Do NOT copy:** The multiplayer avatars-in-a-world portfolio concept and Active Theory's particle-heavy space aesthetic. Also don't try to emulate Hydra's scale: it reflects a decade of R&D.

### 4. Psychoactive Studios: psychoactive.co.nz
1. **URL / credits:** https://www.psychoactive.co.nz/. Psychoactive Studios (Wellington, with Melbourne, Singapore and California offices) has been a Webflow Enterprise Partner since 2022 and New Zealand's first certified Webflow agency (2020). confirmed (sources: https://www.psychoactive.co.nz page content; https://www.designrush.com/agency/profile/psychoactive-studios). The site shows badges for Awwwards, CSSDA, Best Awards, W3 and Orpetron. confirmed (source: site content)
2. **What is unique:** It is the closest **business-model analogue** to Hive: an agency selling growth and conversion that uses immersive craft as proof. It has a free on-site **"AI Audit" lead magnet**: a visitor enters a URL and gets scores for Clarity, Conversion, Copy, Structure and Trust. confirmed (source: site content)
3. **3D techniques:** The studio lists WebGL/Three.js, GSAP, Rive and Lottie as capabilities. confirmed (source: DesignRush/NoCodeFounders profiles via search). The studio site itself appears to rely mainly on motion and imagery rather than heavy real-time 3D. observed/inferred
4. **Animation techniques:** GSAP and Rive interactions inside Webflow. observed/inferred (from stated capabilities)
5. **Scrolling approach:** Native scroll with scroll-triggered reveals. observed/inferred
6. **Navigation approach:** A conventional, conversion-oriented navigation (About, Work, Clients, Services, Content Hub, Contact), a skip-to-content link, and audience-segmented positioning (events, brand launches, game studios, AI-era tech). confirmed (source: site content)
7. **What Hive can learn:** The **interactive audit as a lead magnet** is directly transferable: a "Shopify/store growth audit" that scores a merchant's URL. Segmenting the homepage by client type is also useful. This reference shows that immersive craft and conversion structure can coexist.
8. **Do NOT copy:** The AI Audit's exact five-pillar scoring names and UI, and their segment wording. Build Hive's own diagnostic dimensions (e.g. CRO, AOV, retention, CAC).

---

## Part B: Specific projects and sites

### 5. Igloo Inc: igloo.inc
1. **URL / credits:** https://www.igloo.inc/. Client: Igloo Inc. (parent of Pudgy Penguins). Bureaux supplied concept, moodboards, assets and sound; Abeto handled development. Awwwards **Site of the Year 2024** and **Developer Site of the Year 2024**. confirmed (sources: https://www.awwwards.com/annual-awards-2024/site-of-the-year, https://www.awwwards.com/igloo-inc-case-study.html). It was also a Webby 2026 honoree in Best Visual Design – Aesthetic. confirmed (source: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-aesthetic/361001/igloo-inc)
2. **What is unique:** The whole UI, including text, is rendered in WebGL. Each portfolio company sits inside a **procedurally grown ice block**, and the intro is real-time rather than video.
3. **3D techniques:** Three.js + **three-mesh-bvh**, Svelte, GSAP, Vite, vanilla JS. Ice blocks use a **custom procedural crystal-growth algorithm** inside a base shape, giving each project a unique block. **VDB volumes** go through a custom exporter and compression ("smaller than a typical website image"). The links section has an **interactive particle system** that morphs into a different shape per link, with particles that change colour with speed and glow. **Text scramble** works by offsetting an SDF texture. UI glitch effects run in shaders, which the team found cheaper than CSS clipping. The site also uses chromatic aberration and a fluid simulation. confirmed (source: https://www.awwwards.com/igloo-inc-case-study.html)
4. **Animation techniques:** Scene transitions combine chromatic aberration, "tech displacement" and a frost effect. Audio is synced to particle motion. Shaders are compiled at initial load and in the background to avoid hitches. confirmed (source: same)
5. **Scrolling approach:** Three scrollable sections. The case study names no scroll library. confirmed (source: same). The scroll appears to be virtual and scrub-driven, moving a camera through the ice blocks. observed/inferred
6. **Navigation approach:** Section-based, scroll-first navigation with an interactive links section. confirmed (source: same)
7. **What Hive can learn:** **Procedural uniqueness per case study** (one generator, a different seed per client) yields a varied grid of work tiles without bespoke modelling. Background shader compilation and continuous performance measurement on low-end devices are good habits. SDF text scramble is also cheap.
8. **Do NOT copy:** The ice and frost aesthetic, the cold blue palette, and the scramble-glitch typographic voice. This is the most-referenced site of 2024–25, so any resemblance will be spotted immediately.

### 6. Messenger: messenger.abeto.co
1. **URL / credits:** https://messenger.abeto.co/. Built by Abeto. Awwwards case study published 2026-01-15; Awwwards SOTD (7.92). confirmed (sources: https://www.awwwards.com/messenger.html, https://www.awwwards.com/sites/messenger)
2. **What is unique:** A calm multiplayer browser game on a **tiny walkable planet**, where you deliver mail across seven districts.
3. **3D techniques:** Three.js, three-mesh-bvh, vanilla JS and **C++ (WebAssembly)**. The map was modelled as an **unwrapped cube, then spherified**. The team built a custom per-pixel **outline system**, stylised foliage that replaces blob proxies, and shoreline-ripple water. A **16×16 colour atlas** holds every colour, which makes global mood changes trivial. A **4-level silhouette-preserving LOD** reduces visible popping. **Glyphs are generated with WASM and rendered on the GPU instead of MSDF**. Asset memory is tracked to stay within iPhone Safari limits. confirmed (source: https://www.awwwards.com/messenger.html)
4. **Animation techniques:** Central gravity, a collision-aware over-the-shoulder camera, outfit updates spread across frames to avoid stutter, and 3D-positioned NPC audio. confirmed (source: same)
5. **Scrolling approach:** None. The site is game-like, with character control. confirmed (source: same)
6. **Navigation approach:** Spatial navigation (walk anywhere). Players communicate through a 3D emoji system and rooms are capped at 10 players. confirmed (source: same)
7. **What Hive can learn:** The **palette-atlas texture** (one tiny texture for all colours), the **memory budget for iOS Safari**, and silhouette-preserving LOD are all production-grade lessons that apply to any Hive 3D scene.
8. **Do NOT copy:** The tiny-planet concept and the hand-drawn outline look. It is a game, not an agency pattern.

### 7. Oryzo: oryzo.ai
1. **URL / credits:** https://oryzo.ai/. Built by Lusion as a self-initiated concept product (a cork coaster marketed tongue-in-cheek as "AI"). Awwwards Site of the Month April 2026 with a Developer Award. confirmed (source: Lusion BTS series https://blog.lusion.co/oryzo-bts-part-3-7-website-ux-ui-and-illustrations; award via https://www.utsubo.com/blog/best-threejs-websites-2026, a third-party roundup)
2. **What is unique:** A **single physical product rendered photo-real in real time**, carried through a classic e-commerce flow: hero → key benefit → usage → specs → reviews → comparisons → purchase. confirmed (source: Lusion BTS part 3)
3. **3D techniques:** The hero is a real-time creative work desk. Lusion describes the work as "realistic real time 3D in the browser" and made no AI-generated 3D; Midjourney was used only for mood. confirmed (source: Lusion BTS part 3; part 2 covers the 3D at https://blog.lusion.co/oryzo-bts-part-2-7-3d-design-and-motion-graphics). The roundup describes scroll moving the camera through Z-depth, with physics-like weight and inertia. observed/inferred (source: utsubo roundup)
4. **Animation techniques:** One of the four design principles is "seamless transitions". confirmed (source: BTS part 3). The roundup describes inertia-like easing. observed/inferred
5. **Scrolling approach:** A scroll-scrubbed camera through product-page sections. observed/inferred
6. **Navigation approach:** A linear product-page narrative ending in purchase. confirmed (source: BTS part 3)
7. **What Hive can learn:** This is **the most important reference for an e-commerce agency**: it proves that award-level WebGL can serve a standard PDP information architecture. The design system is very restrained: about 99% of the type is one family, and the palette has four colours (cream, near-black, olive, orange) so the UI never competes with the renders. confirmed (source: BTS part 3). Hive could build a fictional demo store or product as a capability showcase in the same spirit.
8. **Do NOT copy:** The satirical "AI coaster" concept, the work-desk hero, and the cream/olive/orange palette.

### 8. Worldcoin Globe (Lusion): worldcoin.org
1. **URL / credits:** https://worldcoin.org/ (globe visualiser). Built by Lusion with Tools for Humanity. confirmed (source: https://lusion.co/projects/worldcoin)
2. **What is unique:** A **live-data 3D globe** that reacts to real-time sign-up events.
3. **3D techniques:** **Country and visual data compressed into an image format** for GPU-side lookup (data textures). Lusion also designed APIs so Worldcoin's developers can trigger visual effects. confirmed (source: same)
4. **Animation techniques:** Effects triggered by events through the API. confirmed (source: same)
5. **Scrolling approach:** An embedded component inside a conventional site. observed/inferred
6. **Navigation approach:** A component, not a navigation system. observed/inferred
7. **What Hive can learn:** A **"live results" globe or map** of Hive client orders, revenue uplift or markets served, driven by a data texture, would be a credible proof-of-performance visual. The pattern is cheap: one sphere, one shader and one texture.
8. **Do NOT copy:** The Worldcoin orb/iris styling and the dotted-globe look that Stripe/GitHub-style globes made ubiquitous. Use a non-globe metaphor, such as a honeycomb lattice.

### 9. Max Mara: Bearing Gifts (Lusion)
1. **URL / credits:** Case page https://lusion.co/projects/maxmara_bearings_gifts. Built by Lusion with partner LOW. FWA Site of the Day. confirmed (sources: Lusion project page, https://thefwa.com/cases/maxmara-bearing-gifts). The live campaign URL is not given.
2. **What is unique:** A **luxury-fashion gifting campaign** in which "Max the Teddy" guides users through playful scenes and **product showcases**. confirmed (source: Lusion page)
3. **3D techniques:** WebGL with **non-real-time (baked) lighting** to stay performant across devices, and 3D assets from outsourced modelling vendors. confirmed (source: Lusion page)
4. **Animation techniques:** Guided scene-to-scene storytelling. confirmed. Specific libraries are not documented. observed/inferred
5. **Scrolling approach:** Not documented. observed/inferred: guided, step-based progression.
6. **Navigation approach:** A character-guided linear tour that ends in products. confirmed (source: Lusion page)
7. **What Hive can learn:** **Baked lighting is the single biggest mobile win** for commerce 3D. The Lusion page also shows how a studio can plan "render quality, timelines and budgets" pragmatically for a retail client, which makes it a good model for Hive's own client offers.
8. **Do NOT copy:** The mascot-guide concept and the teddy character.

### 10. Hubtown: hubtown.co.in (Unseen Studio)
1. **URL / credits:** https://hubtown.co.in/. Built by Unseen Studio. Awwwards SOTD June 2026. (source: https://www.utsubo.com/blog/best-threejs-websites-2026, a third-party roundup, so treat the award as observed/inferred)
2. **What is unique:** A corporate real-estate site with a glowing 3D monolith over a dark reflective landscape. The signature interaction is a **cursor that reveals detail** in the geometry and lighting. observed/inferred (roundup description)
3. **3D techniques:** A Three.js hero, a reflective ground and emissive geometry. observed/inferred
4. **Animation techniques:** GSAP. observed/inferred (roundup)
5. **Scrolling approach:** A hero scene followed by conventional corporate sections. observed/inferred
6. **Navigation approach:** Standard corporate IA. observed/inferred
7. **What Hive can learn:** It shows a **"one hero scene, conventional site below" hybrid**. This is the most realistic budget model for Hive: one excellent WebGL moment plus fast, SEO-friendly HTML.
8. **Do NOT copy:** The monolith-over-reflective-plain composition. It is a familiar sci-fi trope and the client's identity.

### 11. Bruno Simon portfolio: bruno-simon.com (2025 version)
1. **URL / credits:** https://bruno-simon.com/. Bruno Simon (design, development), with music by Kounine (CC0). Awwwards case study March 2026. The code is MIT-licensed on GitHub (folio-2025). confirmed (sources: https://www.awwwards.com/brunos-portfolio-case-study.html, https://news.hada.io/topic?id=24963)
2. **What is unique:** You drive a small vehicle through the portfolio. The world has shared real-time weather (day/night, seasons, rain, snow, lightning) and asynchronous multiplayer touches: whispers, a global cookie counter, and a daily lap leaderboard. confirmed (source: Awwwards case study)
3. **3D techniques:** Three.js, which runs on **WebGPU when available via TSL** with no extra work. About 78,400 single-triangle grass blades are merged into one geometry and **loop toward the edges**. Foliage is camera-facing planes with **SDF textures**. Trees and props are **instanced**, with frustum culling, palette-texture UVs instead of vertex colours, **ETC1S/UASTC (KTX2)** textures and **Draco quantisation**. Blender object names drive physics bodies. Physics uses Rapier per secondary reporting. confirmed (sources: Awwwards case study; Rapier via hada.io summary, secondary)
4. **Animation techniques:** Physics-driven vehicle motion and wind on grass and foliage. confirmed
5. **Scrolling approach:** No document scroll. Scroll is one of many inputs (keyboard, touch, gamepad). confirmed
6. **Navigation approach:** Spatial driving. The UI is built from 3D models. confirmed
7. **What Hive can learn:** The **mobile quality preset** (no water blur or DoF, smaller shadow maps), naming conventions from Blender into code, and looping or instanced ground cover. These are the most transparent public performance notes available.
8. **Do NOT copy:** The drivable-car portfolio. It is Bruno Simon's identity and the most-cloned three.js concept online.

### 12. Immersive Garden studio site: immersive-g.com
1. **URL / credits:** https://immersive-g.com/. Built by Immersive Garden (Paris). Awwwards case study published 2025-03-04. confirmed (source: https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
2. **What is unique:** A **bas-relief 3D composition** of natural elements, with **3D Roman numerals** that stand for menu sections and act as navigation anchors. confirmed (source: same)
3. **3D techniques:** three.js, with assets made in Blender, Houdini and ZBrush. The export pipeline uses **gltf-transform** plus custom Blender scripts. The team used **server-side KTX compression** and **channel packing** for 3D textures to keep GPU memory low. confirmed (source: same)
4. **Animation techniques:** GSAP transitions, plus micro-interactions and easter eggs in the "Backstage" section. confirmed (source: same)
5. **Scrolling approach:** **Lenis**. confirmed (source: same)
6. **Navigation approach:** A "one-click" navigation system anchored on the 3D numerals. confirmed (source: same)
7. **What Hive can learn:** The **stack matches Hive's: Vue / Nuxt + three.js + GSAP + Lenis**, with a headless CMS (Strapi) and Vercel. This is the most directly reusable architecture reference for the existing Nuxt 4 build. The automated gltf-transform/KTX pipeline is worth adopting as-is.
8. **Do NOT copy:** The bas-relief sculpture look and the Roman-numeral navigation.

### 13. Cartier: Watches & Wonders 2025 (Immersive Garden)
1. **URL / credits:** Awwwards record https://www.awwwards.com/sites/cartier-watches-wonders-2025. Built by Immersive Garden with 60fps (technical) and Mooders (sound). Case study 2025-10-08. confirmed (source: https://www.awwwards.com/watches-wonders-immersive-experience-for-cartier.html)
2. **What is unique:** **Six self-contained 3D "alcoves"**, one per emblematic watch, mirroring Cartier's physical pavilion. Hidden gestures reveal content. confirmed (source: same)
3. **3D techniques:** Three.js, with assets from Blender. The material and shader specifics are not documented. confirmed for the stack; observed/inferred for any material claims.
4. **Animation techniques:** GSAP, and a **Web Audio soundscape as a narrative layer**. confirmed (source: same)
5. **Scrolling approach:** **Lenis**, with scroll stepping through the alcove sequence. confirmed for Lenis; the sequencing is observed/inferred
6. **Navigation approach:** A linear sequence of chapters (one per product). confirmed
7. **What Hive can learn:** The **"one chapter per product or service" structure** maps directly onto Hive's service lines, for example Strategy, CRO, Shopify Build, Retention, Paid. Each could get a small self-contained scene in a shared visual language.
8. **Do NOT copy:** Cartier luxury cues (red and gold, jewel close-ups), the alcove/pavilion metaphor, and the bespoke sound identity.

### 14. Anderson Moss: agency website
1. **URL / credits:** Anderson Moss agency site (live link is in the Codrops case study). Built by Chris Carruthers, founder, as solo designer and developer. The Codrops case study is dated 2024-11-11. confirmed (sources: https://tympanus.net/codrops/2024/11/11/case-study-anderson-moss-%EF%B8%8F/, https://discourse.threejs.org/t/creative-agency-website-anderson-moss/69414). The case study calls it "award-winning", but the exact award was not verified.
2. **What is unique:** A solo-built agency rebrand site with a cinematic camera path across a reflective floor. It is evidence that a **small team** can ship this level of work.
3. **3D techniques:** A custom **Blender-to-three.js camera path plugin**: a Blender curve becomes an array of position and quaternion values, with a separate **look-at path** and slerp interpolation. A custom **MeshReflectiveMaterial** built from MeshStandardMaterial chunks fakes **SSR-style distorted ground reflections** using a box-projected camera and a normal map. confirmed (sources: Codrops summary and three.js forum post above)
4. **Animation techniques:** Custom shaders for **chromatic aberration** and **faux motion blur tied to camera velocity**. confirmed (source: three.js forum post)
5. **Scrolling approach:** **Scroll-tied camera rail traversal**. The traversal can run in the render loop or be bound to scroll. confirmed (source: forum post)
6. **Navigation approach:** A scroll-led narrative. observed/inferred
7. **What Hive can learn:** The **Blender-authored camera rail plus velocity-based post-effects** is the most reusable "cinematic scroll" recipe for vanilla three.js, and it is documented well enough to rebuild. A newer Codrops tutorial covers the same pattern: https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/
8. **Do NOT copy:** Their specific environment, camera choreography and reflective-floor composition.

### 15. Trionn: trionn.com
1. **URL / credits:** https://trionn.com/. Built by Trionn (studio site). The Codrops architecture article is dated 2026-07-15. confirmed (source: https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/, via summary)
2. **What is unique:** Animation, WebGL, scroll and sound are engineered as **one coordinated system**. Three.js drives the hero symbol, the Services section and an interactive work grid. confirmed (source: same)
3. **3D techniques:** Vanilla Three.js. The team **chose not to use R3F** so they could keep direct control of the shared render loop. confirmed (source: same)
4. **Animation techniques:** **Lenis is driven from `gsap.ticker`** so smooth scroll and ScrollTrigger never drift. The hero's hover, blast and weld sounds are **synthesised at runtime with the Web Audio API** rather than loaded as audio files. confirmed (source: same)
5. **Scrolling approach:** Lenis plus ScrollTrigger on one ticker. confirmed
6. **Navigation approach:** A conventional studio IA with WebGL sections. observed/inferred
7. **What Hive can learn:** **Copy this architecture, not the look**: one ticker (GSAP) drives Lenis, ScrollTrigger and `renderer.render`. Procedural Web Audio also avoids shipping audio files.
8. **Do NOT copy:** Trionn's metallic symbol and "weld/blast" interaction language.

### 16. Lando Norris: landonorris.com (OFF+BRAND)
1. **URL / credits:** https://landonorris.com/. Built by OFF+BRAND (Glasgow), with WebGL by Adrián Gubrica and 3D by Celia Lopez. Awwwards SOTD 2025-11-17 (8.18), Dev 7.58. Tagged WebGL, GSAP and Webflow. confirmed (sources: https://www.awwwards.com/sites/lando-norris, https://tympanus.net/codrops/?p=105045 via summary)
2. **What is unique:** A celebrity sports site where the helmet and portrait respond to the cursor with **refractive, blob-like reactive overlays**, using a neon-lime (#D2FF00) on near-black palette. confirmed (Awwwards palette; DesignRush description https://www.designrush.com/best-designs/websites/lando-norris-website-design)
3. **3D techniques:** A **refraction effect over 3D objects** (Gubrica). confirmed (Codrops via summary). **Depth maps, custom shaders and CSS masking** on the portrait and helmet. observed/inferred (secondary: Syntax video summary at https://recapio.com/digest/this-website-is-insane-stack-explained-by-syntax)
4. **Animation techniques:** GSAP. confirmed (Awwwards tags)
5. **Scrolling approach:** Webflow-native scroll with GSAP triggers. observed/inferred
6. **Navigation approach:** A modular content structure built for a CMS. confirmed (DesignRush brief)
7. **What Hive can learn:** **WebGL layered on a Webflow/CMS-driven site** that marketing teams can edit. The **depth-map parallax on a 2D portrait** is very cheap 3D for team and founder photography.
8. **Do NOT copy:** Lime-on-black, the helmet-reveal interaction, and the racing typography. All are Lando Norris brand assets.

### 17. Aether 1: aether1.ai (OFF+BRAND)
1. **URL / credits:** https://www.aether1.ai/. Built by OFF+BRAND as an internal proof of concept for fictional earbuds. Awwwards SOTD 2025-08-14 (7.59), and a Webflow Awards recipient. confirmed (sources: https://www.awwwards.com/sites/aether-1, https://webflow.com/webflowconf/webflow-awards-recipient/aether1)
2. **What is unique:** A product launch page combining **AI chat, 3D WebGL and audio reactivity** for "conversion-ready UX". confirmed (source: Awwwards description)
3. **3D techniques:** **GPGPU particles** for extra detail around the 3D product. confirmed (source: https://tympanus.net/codrops/2025/08/06/building-aether-1-sound-without-boundaries/, via summary)
4. **Animation techniques:** GSAP and audio-reactive visuals. confirmed (Webflow and Awwwards tags, Codrops summary)
5. **Scrolling approach:** Tagged "Infinite Scroll" and "Storytelling". confirmed (Awwwards tags)
6. **Navigation approach:** A linear product story with an AI chatbot entry point. confirmed
7. **What Hive can learn:** It is the strongest **"product launch template" proof**: an agency built a fake product to demonstrate a conversion-focused immersive PDP. Hive could do the same as a showcase (for example a demo DTC brand).
8. **Do NOT copy:** The earbuds and sound-wave motif, and the deep-navy and blue palette.

### 18. Shopify Editions Spring '26: shopify.com/editions/spring2026
1. **URL / credits:** https://www.shopify.com/editions/spring2026. Codrops engineering article dated 2026-06-26. The builder was not identified in the summaries. confirmed (source: https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/, via summary)
2. **What is unique:** A **commerce-platform launch** that feels "cinematic while remaining true to the web", with particle-dispersing type that scatters and reforms, depth-layered panels and choreographed section transitions. confirmed for the quote (Codrops); visual description observed/inferred (source: utsubo roundup)
3. **3D techniques:** A renderer that builds a three.js `BufferGeometry` driven by shader uniforms, plus a custom asset pipeline and performance tooling. confirmed (Codrops summary). Particles generated from text are observed/inferred.
4. **Animation techniques:** Scroll-sequenced choreography. observed/inferred
5. **Scrolling approach:** Scroll-scrubbed sections. observed/inferred
6. **Navigation approach:** A long-form editorial page with section anchors across 150+ product updates. observed/inferred
7. **What Hive can learn:** Hive's audience (Shopify merchants) **already sees this visual language from Shopify itself**. Particle and point-cloud typography and depth-layered panels will read as "native to commerce", and the content-heavy structure shows how to keep heavy WebGL compatible with dense information.
8. **Do NOT copy:** The Shopify Editions art direction, which changes each season and is trademark-adjacent. Hive must not look like a Shopify property, so avoid Shopify green and Editions typography.

### 19. Dash Creative: dashcreative.co
1. **URL / credits:** https://www.dashcreative.co/. Dash is a London branding and Shopify Plus studio. Awwwards Honorable Mention 2026-06-15, tagged E-Commerce, 3D, Filters and Effects, and Webflow. confirmed (source: https://www.awwwards.com/sites/dash-creative). Codrops write-up dated 2026-07-21. confirmed (source: https://tympanus.net/codrops/2026/07/21/magnetic-commerce-building-the-dash-creative-website/, via summary)
2. **What is unique:** It is a **direct competitor archetype**: a Shopify agency whose whole site is built from one brand idea, "magnetic commerce", expressed through a logo whose D is pulled inward magnetically and through magnetic interactions. confirmed (Codrops summary)
3. **3D techniques:** WebGL effects (the specifics are in the Codrops article, which could not be fetched). observed/inferred: magnetic/attraction deformation shaders.
4. **Animation techniques:** Their stated principle is that interaction should "support the concept rather than draw attention to itself". confirmed (Codrops summary)
5. **Scrolling approach:** Webflow, with native or smooth scroll. observed/inferred
6. **Navigation approach:** A conventional agency IA (work, services, contact). observed/inferred
7. **What Hive can learn:** **Derive every interaction from one brand verb.** For Hive the natural metaphor is hive, cells, swarm and growth. This is the most strategically relevant peer: same market, same buyer.
8. **Do NOT copy:** Anything "magnetic", including attraction cursors, pulled-letter logos and the phrase "magnetic commerce". It is Dash's positioning, and Hive competes for the same clients.

### 20. DeepSee Commerce: deepseecommerce.com
1. **URL / credits:** https://deepseecommerce.com/. Client: DeepSee Commerce (boutique e-commerce agency). Creative developer: Hon Tran. Year 2025. Awwwards Honorable Mention. confirmed (source: https://www.hontran.dev/blog/deepsee-commerce-3d-ecommerce-website-case-study)
2. **What is unique:** An e-commerce **agency** site where scroll is a **descent beneath the surface** through underwater icebergs, a metaphor for seeing below the surface of a store's data.
3. **3D techniques:** Next.js/React, Three.js and GSAP. Layered iceberg meshes, **depth fog** whose density rises from 0.02 to 0.08 with scroll, and light scattering. Assets use **KTX2/Basis + Draco** with a tuned light count, and the device pixel ratio is **clamped to 2**. confirmed (source: same)
4. **Animation techniques:** A GSAP preloader tied to real load progress, sliding away to fade in the canvas. confirmed (source: same)
5. **Scrolling approach:** **ScrollTrigger maps progress (0→1) to camera.position.y with `scrub: 1`**. An **IntersectionObserver starts and stops the render loop**, and WebGL is initialised lazily. confirmed (source: same)
6. **Navigation approach:** Work / About / Notes / Hire, with a numbered 01–04 mobile menu. confirmed (source: same)
7. **What Hive can learn:** It is the **closest peer reference** and a fully documented, modest-budget recipe: one scene, one scroll-driven camera axis, fog as storytelling, render-only-when-visible, and reduced shadows and post-processing on mobile.
8. **Do NOT copy:** The underwater and iceberg "beneath the surface" metaphor, which is DeepSee's brand name made visual.

### 21. Hellboy: Web of Wyrd: hellboywebofwyrd.com (Psychoactive)
1. **URL / credits:** https://www.hellboywebofwyrd.com/. Built by Psychoactive Studios for Good Shepherd Entertainment, 2023. Awwwards Honorable Mention 2024-05-27, built on Webflow. confirmed (sources: https://www.psychoactive.co.nz/work/hellboy, https://www.awwwards.com/sites/hellboy-web-of-wyrd, https://www.designrush.com/agency/profile/psychoactive-studios)
2. **What is unique:** A single-page game launch site using **comic-panel gallery layouts, negative space and fragmented text** while still driving wishlists and store clicks. confirmed (source: Psychoactive case page)
3. **3D techniques:** None documented. It achieves immersion through art direction, layered imagery and motion. confirmed for the absence in the case page; any WebGL use is observed/inferred
4. **Animation techniques:** Scroll-triggered panel reveals. observed/inferred (Psychoactive typically uses GSAP)
5. **Scrolling approach:** Native single-page scroll. observed/inferred
6. **Navigation approach:** A single page with conversion CTAs (wishlist, store). confirmed
7. **What Hive can learn:** **Mood without WebGL**. It proves that the conversion-first "immersive" feel can come from layout and motion alone, which is the right **fallback tier** for Hive's low-power and reduced-motion users.
8. **Do NOT copy:** The comic-panel styling. It belongs to the Mignola/Hellboy IP.

### 22. Explore Primland: explore.ownprimland.com
1. **URL / credits:** https://explore.ownprimland.com/. Awwwards SOTD February 2026. (source: https://www.utsubo.com/blog/best-threejs-websites-2026, a third-party roundup, so the credits and award are observed/inferred)
2. **What is unique:** A real-estate sales site built as a **3D terrain flythrough** of the Blue Ridge Mountains, with atmospheric fog. observed/inferred (roundup)
3. **3D techniques:** Terrain mesh (heightmap), fog and aerial perspective. observed/inferred
4. **Animation techniques:** A camera glides over the terrain on scroll. observed/inferred
5. **Scrolling approach:** Scroll-scrubbed camera rail. observed/inferred
6. **Navigation approach:** Points of interest on the terrain. observed/inferred
7. **What Hive can learn:** **A sales site where 3D *is* the product tour**. Hive's analogue is a "growth landscape" in which a merchant's journey (traffic → conversion → retention) is literally a terrain the camera flies over.
8. **Do NOT copy:** Photogrammetric-style landscape flyovers. They are common in real estate and would make Hive look like a property developer.

### 23. IVRESS brand site: brand.ivress.co.jp (Utsubo)
1. **URL / credits:** https://brand.ivress.co.jp/. Built by Utsubo. FWA Site of the Month, May 2026. (source: https://www.utsubo.com/blog/best-threejs-websites-2026. Utsubo is the builder, so this is a self-reported source)
2. **What is unique:** Structured "like a short film with no narrator", with a scene graph that is "budgeted, not brute-forced". confirmed (self-reported, same source)
3. **3D techniques:** **three.js WebGPURenderer with a WebGL fallback**. Shaders are authored once in **TSL** and compile to both WGSL and GLSL. confirmed (self-reported)
4. **Animation techniques:** Scroll-sequenced cinematic beats. observed/inferred
5. **Scrolling approach:** Scroll-scrubbed timeline. observed/inferred
6. **Navigation approach:** A linear narrative. observed/inferred
7. **What Hive can learn:** For a build starting in late 2026, **author shaders in TSL** and let three.js choose WebGPU or WebGL2. This future-proofs the work and gives WebGPU's compute path for particles where it is available.
8. **Do NOT copy:** IVRESS's Japanese-minimal cinematic language.

---

## Part C: Technique catalogue

Mobile cost scale: **Low** works on almost any phone at 60 fps; **Med** needs a quality tier on mid-range Android; **High** should be desktop-only or heavily reduced on mobile.

### T1. Instanced meshes with per-instance attributes
- **What it is:** One draw call renders thousands of copies of a mesh. Each copy carries its own matrix plus custom attributes (colour, phase, scale, progress). Used for Unseen's grass, Bruno Simon's trees and props, and Igloo-style tile grids.
- **Mobile cost:** **Low–Med**. It is fill-rate bound, not draw-call bound, so watch overdraw on large transparent instances.
- **Vanilla three.js notes:** Use `THREE.InstancedMesh(geo, mat, count)` and `setMatrixAt` / `setColorAt`, then `instanceMatrix.needsUpdate = true`. For custom data, add `geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(Float32Array, 1))` and read it in `onBeforeCompile`, a `ShaderMaterial`, or TSL `instancedBufferAttribute()`. Animate in the vertex shader with a `uTime` uniform rather than rewriting matrices on the CPU. Recompute bounds (`computeBoundingSphere`) or disable `frustumCulled` deliberately. For Hive, a **hexagonal-cell field** (honeycomb) as one InstancedMesh, with a per-cell `aActivation` that lights up on scroll, is ownable and cheap.
- **Fallback:** Lower `count` on low tiers (`mesh.count = n` renders fewer instances without reallocating). Below that, use a static pre-rendered image or SVG pattern.

### T2. GPGPU / FBO particles (ping-pong simulation)
- **What it is:** Particle positions and velocities live in float textures, and a fragment shader (or WebGPU compute) updates them every frame. Rendering samples the textures in a `Points` vertex shader. Used for Aether 1's GPGPU particles, Igloo's morphing link particles, and Active Theory's GPU particles.
- **Mobile cost:** **Med–High**. Float render targets cost bandwidth, and some older iOS GPUs lack float linear filtering. Keep it at 128² (16k particles) on mobile versus 512² (262k) on desktop.
- **Vanilla three.js notes:** Use `GPUComputationRenderer` (three/examples/jsm/misc). Seed a position texture from mesh surface samples (`MeshSurfaceSampler`) so particles can **morph between shapes**, for example Hive logo → bee → product box → chart. Store the target shape in a second texture and lerp toward it with curl noise (T5). With WebGPU, port to TSL `compute()` and storage buffers for an order-of-magnitude headroom.
- **Fallback:** On WebGL1 or no float textures, use CPU-animated `Points` with about 2k particles, or a pre-baked sprite-sheet or video loop. With reduced motion, show a static particle formation.

### T3. SDF / raymarched shapes
- **What it is:** Geometry defined by signed distance functions and rendered by marching rays in a fullscreen or bounded fragment shader. It suits blobby metaballs, smooth unions of shapes, and soft organic "liquid" logos.
- **Mobile cost:** **High** at full resolution, because cost scales with pixels × steps.
- **Vanilla three.js notes:** Draw a fullscreen `PlaneGeometry(2,2)` with a `ShaderMaterial`, passing camera matrices as uniforms. Limit steps (48–64), use `smin` for blends, and **render at 0.5× resolution** into a `WebGLRenderTarget`, then upscale. Bound the march with a proxy box mesh so off-screen pixels skip work. Igloo's **SDF texture text** is a cheaper cousin: baked SDF atlases rather than live raymarching.
- **Fallback:** Bake to a mesh (marching cubes offline in Blender or Houdini) or to a looping video. On low tiers, render at 0.33× and freeze when idle.

### T4. Baked lighting + KTX2 + Draco asset pipeline
- **What it is:** Light and AO are baked into textures in Blender, with geometry Draco-compressed and textures in KTX2 (ETC1S/UASTC). Used by Unseen, Bruno Simon, Immersive Garden, DeepSee and Lusion's Max Mara.
- **Mobile cost:** **Low**. This is *the* enabler for mobile 3D.
- **Vanilla three.js notes:** Use `GLTFLoader` with `DRACOLoader`, `KTX2Loader` (`detectSupport(renderer)`) and `MeshoptDecoder`. Automate with **gltf-transform** CLI (`optimize`, `etc1s` for colour maps, `uastc` for normal maps, `draco` or `meshopt`), as Immersive Garden does. Use `MeshBasicMaterial` with the baked map where possible. Channel-pack roughness, metalness and AO into one texture. Use a palette atlas (Messenger's 16×16) for flat-shaded scenes.
- **Fallback:** Ship a lower-resolution KTX2 set for mobile, chosen by device tier, and a poster JPG while loading.

### T5. Curl-noise flow fields
- **What it is:** The curl of a 3D noise field gives a divergence-free velocity field, so particles swirl organically without clumping. It is the standard motion model for "swarm" and smoke behaviour.
- **Mobile cost:** **Low** per particle in a shader. Total cost scales with particle count (see T2).
- **Vanilla three.js notes:** Implement `curlNoise(vec3 p)` from simplex noise in GLSL, or use TSL `mx_noise` helpers, inside the GPGPU velocity pass or directly in a vertex shader (position = base + curl × time, stateless). For Hive, a **bee-swarm field** that gathers into UI shapes (CTA button, numbers) is thematically ownable.
- **Fallback:** Use a stateless vertex-shader version (no FBO) with fewer particles. With reduced motion, show a static arrangement.

### T6. MSDF / SDF text in WebGL
- **What it is:** Text rendered on the GPU from signed-distance glyph atlases, so it stays crisp at any scale and can be distorted, scrambled, dissolved or turned into particles. Used by Unseen (troika-three-text) and Igloo (SDF text scramble). Messenger used WASM-generated glyphs instead of MSDF.
- **Mobile cost:** **Low–Med**. It is cheap to draw, but font atlas generation and layout cost time at start-up.
- **Vanilla three.js notes:** **troika-three-text** is the pragmatic choice: it generates SDF in a web worker, handles kerning and wrapping, and supports `material` overrides for custom shaders. Alternatives are pre-generated MSDF atlases (msdf-bmfont) with `three-msdf-text-utils`. Keep **real DOM text for SEO and accessibility** and use WebGL text only as a decorative duplicate (`aria-hidden`).
- **Fallback:** Plain DOM text with CSS transforms. This is always the source of truth.

### T7. Displacement-on-hover image planes
- **What it is:** DOM images are mirrored as WebGL planes and distorted on hover or scroll using noise, displacement maps or velocity. It is the classic Codrops pattern, and Hon Tran's write-ups describe the noise-blended two-texture transition.
- **Mobile cost:** **Low** (one quad per image). It has no hover on touch, so drive it from scroll velocity instead.
- **Vanilla three.js notes:** Use one fullscreen fixed canvas. For each `<img data-gl>`, create a `PlaneGeometry(1,1,32,32)` and sync position and size to `getBoundingClientRect()` each frame (or on Lenis scroll events). The fragment shader mixes `uTex1`/`uTex2` by `uProgress`, offset by a noise texture. Add `uVelocity` from Lenis to bend planes. Use a **hexagonal mask** in the shader for a Hive-specific reveal.
- **Fallback:** Keep the real `<img>` visible underneath and simply don't create planes. CSS `clip-path` transitions can stand in.

### T8. Post-processing: bloom, chromatic aberration, grain, vignette
- **What it is:** Screen-space passes after the main render. Unseen used noise, CA and vignette; Igloo used CA in transitions; Anderson Moss used CA and velocity motion blur.
- **Mobile cost:** **Med–High**. Each full-screen pass costs bandwidth, and bloom (multiple blur mips) is the most expensive.
- **Vanilla three.js notes:** Prefer the **pmndrs `postprocessing`** library (merges effects into a single pass) over three's `EffectComposer` chain. Order the passes Bloom (selective, mipmapBlur) → CA (tie the offset to scroll or camera velocity, as Anderson Moss does) → Noise → Vignette. Use `HalfFloatType` buffers. With WebGPU, use TSL `pass()` nodes.
- **Fallback:** Disable bloom and CA on low tiers and keep only a cheap grain. Fake bloom with additive sprites or an emissive texture.

### T9. Scroll-synced camera rails
- **What it is:** The camera travels along a spline (often authored in Blender) and scroll progress drives the position along it. Used by Anderson Moss, the Unseen home → contact move, DeepSee's vertical descent and Primland's flyover.
- **Mobile cost:** **Low**, since the cost is in the scene, not the rail.
- **Vanilla three.js notes:** Export the Blender curve (or a camera animation in glTF) and rebuild it as `THREE.CatmullRomCurve3`. Use a second curve for look-at (Anderson Moss), or slerp between baked quaternions. Drive it with `ScrollTrigger.create({ scrub: 1, onUpdate: s => t = s.progress })` and `camera.position.copy(curve.getPointAt(t))`. Use `getPointAt` (arc-length) for constant speed. **Lenis** smooths the input, and **velocity** from Lenis can feed motion blur or CA. Pin the canvas section with `pin: true` and lay HTML text panels over it at defined `t` stops.
- **Fallback:** Without WebGL, swap to a pre-rendered video scrubbed by scroll (`video.currentTime`) or a still image sequence. With reduced motion, jump-cut between keyframed views.

### T10. Multi-scene render-target transitions (WebGL page transitions)
- **What it is:** Each route owns a `Scene`. On navigation both scenes render to separate render targets, and a fullscreen shader blends them with a mask (noise dissolve, wipe, hex reveal). Documented by Unseen.
- **Mobile cost:** **Med**. Two scenes render for the transition's duration, typically 0.6–1.2 s.
- **Vanilla three.js notes:** Use one persistent `WebGLRenderer` and canvas outside the Nuxt `<NuxtPage>` (in `app.vue` or a layout). Hook the route lifecycle (Nuxt `page:start` / `page:finish` hooks or `<NuxtPage :transition>` JS hooks). Keep a `Map<route, SceneController>` with `init/enter/leave/dispose`. A `ShaderMaterial` takes `tFrom`, `tTo`, `uProgress` and `uMask`, and GSAP tweens `uProgress`. Pre-warm the next scene with `renderer.compile(scene, camera)` (Igloo's background shader compilation) to avoid a hitch.
- **Fallback:** CSS crossfade, or the View Transitions API (T11).

### T11. View Transitions API page wipes (DOM-level)
- **What it is:** Native browser snapshot-and-animate between DOM states (`document.startViewTransition`) and cross-document transitions (`@view-transition { navigation: auto; }`).
- **Mobile cost:** **Low**. It is GPU-composited by the browser.
- **Vanilla / Nuxt notes:** Nuxt has experimental `viewTransition: true` in `nuxt.config` (app). Name shared elements (`view-transition-name: case-hero`) so a case-study card morphs into the case hero. Use custom `::view-transition-old/new(root)` keyframes with `clip-path: polygon(...)` for a **hex-shaped wipe**. Keep the WebGL canvas out of the snapshot (`view-transition-name: none`) and let it run its own T10 transition in parallel.
- **Fallback:** Unsupported browsers simply navigate instantly. With `prefers-reduced-motion`, keep a short fade only.

### T12. Lenis + GSAP single-ticker architecture
- **What it is:** Smooth (virtual-feel) scroll that preserves native scroll semantics, with Lenis, ScrollTrigger and three.js all advanced by one ticker. Documented by Trionn; Immersive Garden and Cartier use Lenis.
- **Mobile cost:** **Low**. Lenis defaults to native touch scrolling on mobile (`syncTouch: false`).
- **Vanilla notes:** Wire it up as `lenis.on('scroll', ScrollTrigger.update)`, then `gsap.ticker.add(t => { lenis.raf(t*1000); renderer.render(scene,camera) })` with `gsap.ticker.lagSmoothing(0)`. Avoid a second `requestAnimationFrame` loop. Pause rendering when the canvas is off-screen, using an IntersectionObserver as DeepSee does.
- **Fallback:** Disable Lenis under `prefers-reduced-motion` or on low-tier devices, since native scroll still drives ScrollTrigger.

### T13. Planar / faux-SSR reflections and lightweight fluid interaction
- **What it is:** A mirrored render of the scene, or a shader-faked reflection, on a floor plane, optionally distorted by a mouse-driven 2D fluid simulation. Used by Unseen (planar plus basic fluid), Anderson Moss (MeshReflectiveMaterial with normal-map distortion) and Hubtown (reflective landscape).
- **Mobile cost:** **High** for true planar reflections (they re-render the scene), **Med** for a half-resolution 2D fluid sim, and **Low** for faked reflections from an env map.
- **Vanilla three.js notes:** `Reflector` from three/examples (set `textureWidth/Height` to half). Alternatively, use a custom material sampling a pre-blurred render target with normal-map UV offset. For the fluid, use a 128² ping-pong texture with Navier–Stokes-lite steps (advect, splat, dissipate) and feed its velocity into the reflection UV offset.
- **Fallback:** Use a static env-map reflection or baked reflection texture, with no fluid on mobile (or 64² with touch only).

### T14. Data textures for live data visualisation
- **What it is:** Data (countries, stats, events) is packed into texture pixels and sampled in shaders, so thousands of data points animate on the GPU. Documented by Lusion for Worldcoin.
- **Mobile cost:** **Low**.
- **Vanilla three.js notes:** Use `THREE.DataTexture(Float32Array or Uint8Array, w, h, RGBAFormat)` with `NearestFilter`. Index it by `instanceId` or a UV lookup. Update a single row with `texSubImage2D` (or `needsUpdate`) when new events arrive. For Hive, this could be a **results lattice** where each cell's height and glow encodes a real (anonymised) client metric.
- **Fallback:** An accessible HTML/SVG chart that holds the same data. It is required anyway for SEO and screen readers.

### T15. Depth-map parallax on 2D photography
- **What it is:** A photo plus a greyscale depth map. A shader offsets UVs by depth × pointer or gyro, producing a pseudo-3D effect on portraits and products. Used on the Lando Norris portrait per secondary reporting.
- **Mobile cost:** **Low** (one quad).
- **Vanilla three.js notes:** Generate depth with an offline model (e.g. Depth-Anything) and pack it into the alpha or a separate KTX2. The fragment shader computes `uv + (depth - 0.5) * uPointer * strength`. On mobile, use `DeviceOrientationEvent`, which needs a permission prompt on iOS.
- **Fallback:** A static image with a subtle CSS scale on scroll.

### T16. Procedural per-item geometry (seeded uniqueness)
- **What it is:** One generator, seeded per item, gives each case study or product its own unique 3D object. Igloo grows unique ice crystals per project.
- **Mobile cost:** **Low–Med** if generated offline or once at load. Heavy if generated per frame.
- **Vanilla three.js notes:** Use a seeded PRNG (mulberry32) keyed by case-study slug. Build the geometry with `BufferGeometry` (e.g. extruded hex prisms, Voronoi cells, L-system growth), then `mergeVertices` and `computeVertexNormals`. Cache it to IndexedDB, or **pre-generate at build time** to glb with Nuxt or a Node script and gltf-transform.
- **Fallback:** Pre-rendered PNG or WebP thumbnails of each generated object.

### Cross-cutting fallback strategy (apply to every technique)
1. **Capability tiering at boot:** check WebGL2/WebGPU, `renderer.capabilities`, `navigator.hardwareConcurrency`, `deviceMemory`, and an optional 1-second FPS probe. Map the result to tiers: `high` (desktop GPU), `mid` (recent phones), `low` (static) and `reduced` (`prefers-reduced-motion`). The detect-gpu library can seed the tiering.
2. **DPR clamp:** `renderer.setPixelRatio(Math.min(devicePixelRatio, tier==='high' ? 2 : 1.5))`, following DeepSee's clamp to 2.
3. **Render only when visible:** an IntersectionObserver plus `document.visibilitychange` pauses the loop. Render on demand when the scene is static.
4. **HTML is the source of truth:** all copy, links and CTAs stay in the DOM (SSR via Nuxt). WebGL is a progressive enhancement layer behind `aria-hidden` canvases, so SEO and LCP don't depend on JS.
5. **Poster-first loading:** show the LCP element as an optimised image or poster and fade in the canvas after `renderer.compile()`. Use a real-progress preloader only for deep experiences (DeepSee pattern).
6. **Sound off by default** with an explicit toggle (Unseen, Lusion and Cult of the North all gate audio).

---

## Sources consulted (primary list)
- Awwwards case studies and records: https://www.awwwards.com/igloo-inc-case-study.html, https://www.awwwards.com/messenger.html, https://www.awwwards.com/unseen-studio-by-unseen-studio-wins-sotm-february-2023.html, https://www.awwwards.com/brunos-portfolio-case-study.html, https://www.awwwards.com/case-study-immersive-gardens-new-website.html, https://www.awwwards.com/watches-wonders-immersive-experience-for-cartier.html, https://www.awwwards.com/sites/lusion-v3, https://www.awwwards.com/sites/active-theory-v6, https://www.awwwards.com/sites/lando-norris, https://www.awwwards.com/sites/aether-1, https://www.awwwards.com/sites/dash-creative, https://www.awwwards.com/annual-awards-2024/site-of-the-year, https://www.awwwards.com/annual-awards-2023/developer-site-of-the-year
- Studio pages: https://lusion.co/, https://lusion.co/projects, https://lusion.co/projects/worldcoin, https://lusion.co/projects/maxmara_bearings_gifts, https://blog.lusion.co/oryzo-bts-part-3-7-website-ux-ui-and-illustrations, https://unseen.co/projects/cult-of-the-north/, https://www.psychoactive.co.nz/, https://www.psychoactive.co.nz/work/hellboy
- Codrops (summaries only, direct fetch blocked): Anderson Moss (2024-11-11), Aether 1 (2025-08-06), Shopify Spring '26 (2026-06-26), Trionn (2026-07-15), Dash Creative (2026-07-21), Lusion profile (2026-04-13), Adrián Gubrica profile (?p=105045)
- Developer write-ups: https://www.hontran.dev/blog/deepsee-commerce-3d-ecommerce-website-case-study, https://discourse.threejs.org/t/creative-agency-website-anderson-moss/69414, Active Theory Medium posts (Neon, Mira, Story of Technology)
- Third-party roundup (lower confidence): https://www.utsubo.com/blog/best-threejs-websites-2026

## Screenshot index (captured 2026-11-19, Playwright + Edge, WebGL enabled)

All in `research/creative-references/screenshots/` as `<name>-desktop.jpg` (1440×900) and `<name>-mobile.jpg` (390×844). Some also have `-1400` scroll states.

| Name | URL |
|---|---|
| lusion | https://lusion.co/ |
| unseen | https://unseen.co/ (entered without audio) |
| activetheory | https://activetheory.net/ |
| psychoactive | https://www.psychoactive.co.nz/ |
| igloo | https://www.igloo.inc/ |
| messenger | https://messenger.abeto.co/ |
| oryzo | https://oryzo.ai/ |
| deepsee | https://deepseecommerce.com/ |
| dash | https://dashcreative.co/ |
| immersive-garden | https://immersive-g.com/ |
| trionn | https://trionn.com/ |
| landonorris | https://landonorris.com/ |
| aether1 | https://aether1.ai/ |

Note: virtual-scroll sites (Lusion, Active Theory) ignore programmatic `scrollTo`, so their `-1400` captures show the same scene as the hero.
