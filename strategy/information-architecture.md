# Hive Ecommerce: Information Architecture, SEO and Content Strategy

> Status: **Proposal for approval** · 2026-11-18

---

## 1. Sitemap

```
/                                         Home
/about/                                   About Hive
/services/                                All services (interactive index)
  /services/amazon/                       Solution hub  ─┐
  /services/amazon/{service}/             8 services     │
  /services/walmart/  (+5)                               │  7 hubs
  /services/product-research-sourcing/ (+5)              │  37 service
  /services/creative/ (+6)                               │  pages
  /services/marketplace-expansion/ (+5)                  │  (only "approved"
  /services/operations/ (+4)                             │   ones are public)
  /services/technology/ (+4)                            ─┘
/industries/                              Industries index
  /industries/{industry}/                 e.g. health-beauty, home-kitchen, supplements, pet, baby, sports-outdoors
/work/                                    Portfolio (filterable)
  /work/{project}/                        Project detail
/case-studies/                            Hidden from nav until ≥1 genuine case study exists
  /case-studies/{slug}/
/insights/                                Resources / Blog
  /insights/{slug}/
  /insights/category/{category}/
/contact/                                 Contact
/growth-audit/                            Free Growth Audit (primary funnel)
/growth-audit/thank-you/                  Confirmation + booking embed (noindex)
/privacy-policy/
/terms/
/cookie-policy/
/404
```

**Why `/insights/` instead of `/blog/`:** it positions content as expertise rather than volume. The navigation label is "Resources".

## 2. Navigation

**Header:** Logo · Services ▾ (mega-menu) · Industries · Our Work · Resources · About · Contact · **[Get a Free Growth Audit]** (primary button)

**Mega-menu (Services):** a 7-category list on the left. Hovering or focusing a category reveals its services on the right with one-line outcomes, plus a featured panel ("Not sure where to start? → Free Growth Audit").

**Mobile:** a full-screen ink panel with accordion categories, large tap targets, and a sticky CTA at the bottom.

**Footer:** CTA band → 4 columns (Solutions · Company · Resources · Contact) → markets served → legal row. Includes WhatsApp, email, calendar link and office/registered address. **[BUSINESS INPUT]**

**Floating contact:** a WhatsApp / "Talk to us" button, bottom right, shown after 30% scroll and hidden over forms.

## 3. Page templates

| Template | Sections |
|---|---|
| **Home** | See §4 |
| **Solution hub** | Hero (category H1 + 3D/illustration) → problem framing → services grid → "connected system" diagram → process → featured work (filtered) → FAQ → CTA |
| **Service page** | Hero + breadcrumb → **The problem** → **Our solution** → **What's included** (checklist grid) → **Our process** (4 steps) → **Deliverables** → **Relevant expertise** (tools, marketplaces) → related work → **FAQs** → **Works best with** → CTA (short inline form) |
| **Industry page** | Industry challenges → relevant services → category nuances (compliance, seasonality) → CTA |
| **Work index** | Filter chips (All, Listing Images, A+ Content, Brand Stories, Storefronts, Packaging, Photography, eCommerce Websites) → masonry/editorial grid → CTA |
| **Project detail** | Hero media → brief/challenge → approach → gallery (lightbox) → services used → next project |
| **Case study** | Client context → baseline metrics → strategy → actions/timeline → results (with source and date) → testimonial (if approved) |
| **Insights** | Featured post → category tabs → grid → newsletter (phase 2) |
| **Article** | Title, author, date, reading time → TOC (sticky) → body → author box → related services CTA → related posts |
| **Growth Audit** | Value promise → what you'll receive → 2-step form → what happens next → trust signals → FAQ |
| **Contact** | Contact options (form, calendar, WhatsApp, email) → short form → office info → FAQ |

## 4. Homepage narrative (18 sections → 5 acts)

| Act | # | Section | Treatment |
|---|---|---|---|
| **I. Promise** | 1 | Navigation | Transparent over the hero, then condenses to a blurred paper bar |
| | 2 | **Cinematic hero** | Ink. WebGL "Hive Lattice": instanced hexagons rise and fall like a live sales chart, marketplace nodes connected by light pulses, pointer-reactive. Line-mask headline reveal. Two CTAs |
| | 3 | Marketplace ecosystem marquee | Text wordmarks (Amazon, Walmart, Shopify, TikTok Shop, eBay, Etsy, WooCommerce) in a slow marquee. Labelled *"Marketplaces we work on"*, **not** "trusted by" |
| **II. Belief** | 4 | Brand introduction | Paper. Large editorial statement with scroll-scrubbed word highlighting |
| | 5 | Key facts | Signal band. **Only verifiable facts** (e.g. marketplaces supported, regions served). Business metrics are placeholders until supplied |
| **III. Capability** | 6 | Core solutions | 7 categories as a vertical accordion list. Hovering expands a row with a preview image/illustration (not a card grid) |
| | 7 | Interactive ecosystem | Ink. SVG hex map: hovering a marketplace lights up the services that connect to it |
| | 8 | Why Hive | Paper. Comparison: "Typical agency vs Hive" split columns |
| | 9 | Process | Pinned horizontal scroller: Audit → Architect → Activate → Amplify |
| **IV. Proof** | 10 | Featured work | Large staggered project media with clip reveals and a "View" cursor |
| | 11 | Results / case studies | Placeholder module until genuine data exists (hidden in production if empty) |
| | 12 | AI-powered commerce | Ink. Capabilities with an animated "signal" visual; honest framing (AI assists, experts decide) |
| | 13 | Industries | Horizontal drag carousel of industry tiles |
| | 14 | Testimonials | Shown only if approved testimonials exist; otherwise the section does not render |
| **V. Action** | 15 | Insights | 3 latest articles |
| | 16 | FAQ | Accordion with FAQPage schema |
| | 17 | Final CTA | Signal/ink split: audit promise and a short form entry |
| | 18 | Footer | |

## 5. Keyword map (primary → page)

Volumes and difficulty must be validated with Ahrefs/Semrush before launch. The mapping is intent-based.

| Primary keyword | Supporting | Page |
|---|---|---|
| ecommerce growth agency | marketplace growth agency, ecommerce agency for brands | `/` |
| amazon agency | full service amazon agency, amazon marketing agency | `/services/amazon/` |
| amazon account management agency | amazon account management services, amazon store management | `/services/amazon/account-management/` |
| amazon ppc management services | amazon ppc agency, amazon advertising agency | `/services/amazon/ppc-management/` |
| amazon listing optimization | amazon seo services, amazon listing optimization service | `/services/amazon/listing-optimization/` |
| amazon product launch services | amazon launch strategy | `/services/amazon/product-launch/` |
| amazon brand registry service | amazon brand protection agency | `/services/amazon/brand-protection/` |
| amazon account reinstatement | amazon plan of action service | `/services/amazon/account-health/` |
| amazon fba reimbursement service | fba reimbursements | `/services/amazon/reimbursements/` |
| amazon account audit | amazon ppc audit | `/services/amazon/account-audit/` |
| amazon fba consulting | amazon consultant | `/growth-audit/` + `/services/amazon/` |
| walmart marketplace management | walmart marketplace agency, walmart seller services | `/services/walmart/` & B1 |
| walmart advertising agency | walmart connect agency | `/services/walmart/advertising/` |
| amazon product research service | product research for amazon fba | `/services/product-research-sourcing/product-research/` |
| product sourcing services | amazon sourcing agent | `/services/product-research-sourcing/supplier-sourcing/` |
| amazon a+ content design | premium a+ content agency, ebc design | `/services/creative/a-plus-content/` |
| amazon listing images | amazon infographic design | `/services/creative/listing-images/` |
| amazon storefront design | amazon brand store design | `/services/creative/brand-store/` |
| marketplace expansion services | sell on amazon europe/uk/canada | `/services/marketplace-expansion/` |
| tiktok shop agency | tiktok shop management | E2 |
| ecommerce outsourcing | outsourced ecommerce operations | `/services/operations/` |

**Cannibalisation rule:** one primary keyword per URL. Blog posts target informational long-tail queries and link up to the money page.

## 6. On-page architecture

- **One H1 per page** containing the primary keyword naturally.
- H2s follow the service template (Problem / Solution / What's included / Process / Deliverables / FAQs).
- Titles follow `{Primary keyword} | Hive Ecommerce` (≤60 chars). Meta descriptions are 140–155 chars with an outcome and a CTA.
- Self-referencing canonical on every page, trailing-slash convention, lowercase-hyphen slugs.
- Open Graph and Twitter cards: a per-page OG image generated at build (title over a branded hex background).
- `robots.txt`, `sitemap.xml` (auto from routes and content; excludes noindex pages and unapproved services).

## 7. Structured data (JSON-LD)

| Schema | Pages |
|---|---|
| `Organization` + `WebSite` | Global. `sameAs` filled once social profiles exist |
| `ProfessionalService` (`LocalBusiness` subtype) | Home/Contact, **only** with a real address **[BUSINESS INPUT]** |
| `Service` (provider = Organization, areaServed, serviceType) | Every service and hub |
| `BreadcrumbList` | All inner pages |
| `FAQPage` | Pages with visible FAQs |
| `Article` / `BlogPosting` (author Person) | Insights articles |
| `CreativeWork` | Work detail |
| `Review` / `AggregateRating` | **Never self-served.** Excluded to avoid Google policy violations |

## 8. Internal linking

- Hubs ↔ services (parent/child), services → "Works best with" siblings, articles → one money page plus 2 related articles, work items → services used, industries → relevant services.
- Breadcrumbs on all inner pages.
- Footer links to all 7 hubs (not every service, to avoid link bloat).

## 9. Content strategy (Insights)

ZonHack publishes about 500 posts, many of them programmatic and low-intent (warehouse addresses by state, "private label {product}"). Hive should do the opposite: **fewer, deeper, decision-stage articles** that support service pages.

**Pillars → clusters (launch with 6–9 articles, then 4 per month):**

| Pillar (money page) | Cluster article ideas |
|---|---|
| Amazon PPC | TACoS vs ACoS: which target actually protects profit; how to structure campaigns for a 50-SKU catalogue; PPC audit checklist |
| Listings & SEO | How Amazon ranking works in 2026 (with sources); listing optimisation checklist; A+ vs Premium A+ |
| Account management | How to evaluate an Amazon agency (questions to ask, red flags); in-house vs agency cost model |
| Walmart | Amazon-to-Walmart expansion playbook; Walmart Listing Quality Score explained |
| Expansion | Selling on Amazon UK/EU: compliance checklist (VAT, EPR, GPSR) |
| Sourcing | Supplier vetting checklist; landed-cost calculator (interactive tool, phase 2) |
| Operations | FBA capacity limits and restock planning; reimbursement types and how to claim |

**Lead magnets (phase 2):** Amazon Growth Audit checklist PDF, TACoS calculator, launch-plan template.

**Editorial rules:** named author with credentials, a "last reviewed" date, external citations for statistics, and no AI-spun filler.

## 10. Conversion system

| Element | Spec |
|---|---|
| Growth Audit form | Step 1: name, work email, store URL / brand name, main marketplace. Step 2 (optional): monthly revenue band, ad spend band, top challenge, how you heard about us. Consent checkbox |
| Contact form | Name, email, company, service interest (select), message, consent |
| Service inline form | Name, email, store URL, message (service prefilled) |
| Spam protection | Honeypot field, minimum time-to-submit (3s), server-side rate limit per IP, optional Cloudflare Turnstile (env flag) |
| Server handling | Validated with Zod on the server, sanitised, delivered by email (SMTP/Resend) and optionally a webhook (CRM, Slack, Sheets) |
| Booking | Cal.com / Calendly embed on the thank-you page and `/contact/` **[BUSINESS INPUT]** |
| WhatsApp | `wa.me` link with a prefilled message **[BUSINESS INPUT: number]** |
| Trust near CTAs | "No commitment · Reply within 1 business day **[confirm SLA]** · NDA available on request **[confirm]**" |
| Analytics | GA4 / Plausible ready via env, consent-aware; events: `cta_click`, `form_start`, `form_submit`, `whatsapp_click`, `booking_click` |

International: time-zone-aware copy ("We work across US, UK, EU and AU hours" **[confirm]**); currency-neutral copy; `hreflang` not needed at launch (English only).
