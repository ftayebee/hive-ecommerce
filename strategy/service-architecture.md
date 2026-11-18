# Hive Ecommerce: Service Architecture

> Status: **Draft. Every service needs business approval before it is published as a confirmed capability.**
> Each service has an `approval` flag in content (`approved | draft | hidden`). Only `approved` services render publicly. During review, `draft` services render with a "Pending approval" banner on staging only.
>
> Basis: the ZonHack service inventory (`research/complete-service-catalog.md`), the brief's proposed categories, and Hive's positioning (outcome-led, connected system, fewer and clearer lines).

---

## 1. Structure

```
Solutions (7 categories = hub pages)
 └─ Services (individual landing pages)
      └─ Inclusions (bullets within a page, not separate pages)
```

**Design rule:** a separate page exists only when the service has distinct search demand **and** distinct buyer intent. Everything else is an inclusion, which avoids ZonHack's problem of 30+ thin, overlapping pages (for example "Product Listing" vs "Listing Restatement" vs "Listing Image Creation").

### Validation against research

| Brief category | Keep? | Rationale |
|---|---|---|
| A. Amazon Growth | ✅ Core | Highest search demand and ICP fit; ZonHack's main revenue line |
| B. Walmart Marketplace | ✅ Core | Clear expansion demand; ZonHack's Walmart offer is thin (one page), so Hive can own it |
| C. Product Research & Sourcing | ✅ | Strong ICP 4 need; ZonHack splits it across 6 pages |
| D. Creative & Branding | ✅ | Portfolio-driven, visual proof, high conversion |
| E. Marketplace Expansion | ✅ (merged with "other channels") | TikTok Shop, eBay, Etsy, international. Shopify/Woo **build** moves to G |
| F. Operations & Management | ✅ | Differentiator for the "outsourced ops" ICP 5 |
| G. eCommerce Technology | ✅ (smaller) | Shopify, Woo, integrations, AI commerce. Validate team capability first |
| Social ads (Facebook, Instagram, LinkedIn) | ⛔ Not at launch | ZonHack sells these, but they dilute marketplace focus. LinkedIn Ads is off-ICP. Revisit later |
| "Done-for-you FBA business" / "$0 start" offers | ⛔ Exclude | High-risk, get-rich-style positioning that conflicts with Hive's trust-led brand |
| Hire VA | ⚠️ Optional | Could be framed as "Dedicated Marketplace Specialist" under Operations. Needs a business decision |

## 2. URL pattern

```
/services/                                  → all-services index
/services/{category}/                       → solution hub (e.g. /services/amazon/)
/services/{category}/{service}/             → service landing page
```

## 3. Service catalogue

Format per service: **Title** · `slug` · short description, then details. SEO title ≤ 60 chars, meta ≤ 155 chars.

---

### A. Amazon Growth Solutions · `/services/amazon/`

Hub H1: *Amazon growth, run as one connected system.*
Hub SEO title: `Amazon Agency: Full-Service Amazon Growth | Hive Ecommerce`
Hub meta: `Amazon account management, PPC, SEO, listings and brand protection, connected into one growth plan. Request your free Amazon growth audit.`

#### A1. Amazon Account Management · `account-management`
- **Short:** A dedicated team that runs your Seller Central end to end, from strategy to daily execution.
- **Detailed:** A named strategist plus specialists manage catalogue, advertising, content, inventory signals, account health and reporting against a quarterly growth plan. Weekly updates and a monthly business review.
- **Benefits:** a single accountable owner; fewer fires; profit-focused decisions; time back for founders.
- **Deliverables:** onboarding audit; 90-day growth plan; weekly action log; monthly business review deck; account-health monitoring; catalogue maintenance.
- **Audience:** ICP 1, 2, 5. **Platforms:** Amazon Seller Central (US, CA, UK, EU, AU). Vendor Central: **[BUSINESS INPUT]**.
- **CTA:** Get a Free Amazon Account Audit
- **SEO title:** `Amazon Account Management Agency | Hive Ecommerce`
- **SEO meta:** `A dedicated Amazon account management team for strategy, PPC, listings and account health, with transparent weekly reporting. Book a free audit.`

#### A2. Amazon PPC Management · `ppc-management`
- **Short:** Profit-first Amazon Ads management across Sponsored Products, Brands, Display and DSP.
- **Detailed:** Campaign architecture rebuilt around margin and TACoS targets. Keyword harvesting, negative keyword hygiene, bid and placement optimisation, dayparting and budget pacing, tool-assisted automation with human strategy.
- **Benefits:** less wasted spend; clear link between ads and organic rank; predictable scaling.
- **Deliverables:** PPC audit; campaign restructure; bid rules; weekly optimisation log; monthly performance report (ACoS, TACoS, ROAS, contribution).
- **Audience:** ICP 1, 2. **Platforms:** Amazon Ads (SP, SB, SBV, SD; DSP **[BUSINESS INPUT]**).
- **CTA:** Get a Free PPC Audit
- **SEO title:** `Amazon PPC Management Services | Hive Ecommerce`
- **SEO meta:** `Amazon PPC management focused on profit, not just ACoS. Campaign restructures, bid optimisation and transparent reporting. Get a free PPC audit.`

#### A3. Amazon SEO & Listing Optimization · `listing-optimization`
- **Short:** Keyword-led listings that rank and convert, covering titles, bullets, descriptions and backend terms.
- **Detailed:** Search-term research, competitor gap analysis, copywriting for conversion, backend and attribute completion, variation and parent-child structure, and rank tracking. Includes listing fixes (suppressed or inactive listings, category errors), which ZonHack sells separately as "restatement".
- **Deliverables:** keyword map; optimised copy per ASIN; backend term file; attribute audit; 30/60-day rank snapshot.
- **Audience:** ICP 1–4. **Platforms:** Amazon (with Walmart variant in B3).
- **CTA:** Request a Listing Review
- **SEO title:** `Amazon Listing Optimization & SEO Services | Hive Ecommerce`
- **SEO meta:** `Amazon listing optimization built on keyword research and conversion copy. Titles, bullets, backend terms and attributes. Request a free listing review.`

#### A4. Amazon Product Launch · `product-launch`
- **Short:** A structured 90-day launch plan to earn early velocity, reviews (compliantly) and rank.
- **Detailed:** Pre-launch listing and creative readiness, Vine enrolment guidance, launch PPC phases, coupons and promotions, external-traffic options, and rank milestones.
- **Deliverables:** launch roadmap; listing and creative checklist; phased PPC plan; weekly launch report.
- **Audience:** ICP 1, 4. **CTA:** Plan Your Launch
- **SEO title:** `Amazon Product Launch Services | Hive Ecommerce`
- **SEO meta:** `Launch new Amazon products with a 90-day plan for listings, creative, PPC phases and compliant review generation. Plan your launch with Hive.`

#### A5. Brand Registry & Brand Protection · `brand-protection`
- **Short:** Brand Registry enrolment, trademark coordination and ongoing protection from hijackers and counterfeits.
- **Detailed:** Registry enrolment, coordination with trademark attorneys (Hive does **not** give legal advice), IP Accelerator guidance, Transparency and Project Zero setup, unauthorised-seller monitoring and infringement reporting.
- **Deliverables:** registry setup; protection monitoring; monthly infringement log.
- **Platforms:** Amazon, Walmart Brand Portal. **CTA:** Protect Your Brand
- **SEO title:** `Amazon Brand Registry & Brand Protection | Hive Ecommerce`
- **SEO meta:** `Amazon Brand Registry setup, trademark coordination and ongoing protection from hijackers and counterfeiters. Talk to Hive's brand protection team.`

#### A6. Account Health & Reinstatement · `account-health`
- **Short:** Proactive account-health monitoring, plus Plans of Action when listings or accounts are suspended.
- **Deliverables:** health dashboard review; policy-violation triage; POA drafting; appeal management.
- **CTA:** Get Account Health Help · **Note:** never promise reinstatement outcomes or timelines.
- **SEO title:** `Amazon Account Health & Reinstatement Help | Hive Ecommerce`
- **SEO meta:** `Monitor Amazon account health, resolve policy violations and draft effective Plans of Action for suspended listings or accounts. Speak with Hive.`

#### A7. FBA Reimbursement Recovery · `reimbursements`
- **Short:** Find and file claims for lost, damaged and overcharged FBA inventory and fees.
- **Deliverables:** historical claim audit; case filing; recovery report. **Pricing model:** **[BUSINESS INPUT: flat fee or % of recovered]**.
- **CTA:** Check What You're Owed
- **SEO title:** `Amazon FBA Reimbursement Services | Hive Ecommerce`
- **SEO meta:** `Recover money Amazon owes you for lost, damaged or mis-measured FBA inventory and fee errors. Hive audits, files and tracks every claim.`

#### A8. Amazon Account Audit · `account-audit`
- **Short:** A deep, independent review of advertising, listings, catalogue, fees and account health. **Also the lead magnet** (free light version = Growth Audit).
- **Deliverables:** audit report; prioritised opportunity list with effort/impact scoring; walkthrough call.
- **CTA:** Get a Free Growth Audit
- **SEO title:** `Amazon Account Audit for Sellers | Hive Ecommerce`
- **SEO meta:** `A full Amazon account audit across PPC, listings, catalogue, fees and account health, with a prioritised action plan. Start with a free growth audit.`

*Folded in as inclusions (no separate page): competitor analysis (in A1/A3/C1), A+ Content and Brand Store (live in Creative, cross-linked), Vendor Central support (pending capability).*

---

### B. Walmart Marketplace Solutions · `/services/walmart/`

Hub SEO title: `Walmart Marketplace Agency | Hive Ecommerce`
Hub meta: `Walmart Marketplace management, advertising and listing optimization for brands expanding beyond Amazon. Get a free Walmart readiness audit.`

| # | Service · slug | Short description | Key deliverables | CTA |
|---|---|---|---|---|
| B1 | Walmart Account Management · `account-management` | Full management of Seller Center: catalogue, pricing, performance standards, reporting | Onboarding plan, weekly log, monthly review | Get a Walmart Audit |
| B2 | Walmart Advertising (Walmart Connect) · `advertising` | Sponsored Search campaigns, display, bidding strategy | Campaign build, optimisation log, reporting | Get a Free Ads Audit |
| B3 | Walmart Listing Optimization & SEO · `listing-optimization` | Listing Quality Score improvement, content, attributes, rich media | Keyword map, optimised content, LQS report | Request a Listing Review |
| B4 | Walmart Marketplace Onboarding · `onboarding` | Application readiness, setup, catalogue migration from Amazon, WFS setup | Application support, setup checklist, migration | Start Selling on Walmart |
| B5 | Walmart Account Health & Brand Management · `account-health` | Seller performance standards, Brand Portal, item protection | Health monitoring, brand portal setup | Talk to a Specialist |

SEO pattern: `Walmart {Service} Services | Hive Ecommerce`. Meta descriptions are templated in content files.

---

### C. Product Research & Sourcing · `/services/product-research-sourcing/`

| # | Service · slug | Short description | Key deliverables | CTA |
|---|---|---|---|---|
| C1 | Product Research & Validation · `product-research` | Data-led opportunity discovery, demand/competition/margin validation | Opportunity report (demand, competition, unit economics, risks), shortlisted products | Request Product Research |
| C2 | Supplier Sourcing & Negotiation · `supplier-sourcing` | Vetted manufacturer shortlist, quotes, sample management, negotiation | Supplier comparison matrix, sample coordination, negotiated terms | Find a Supplier |
| C3 | Quality Inspection · `quality-inspection` | Pre-shipment and during-production inspections via partner inspectors | Inspection report with photos and AQL results | Book an Inspection |
| C4 | Private Label Development · `private-label` | Product differentiation, packaging spec, compliance checklist, branding handoff | Product spec sheet, packaging brief, compliance checklist | Build Your Brand |
| C5 | Supply Chain & Freight Coordination · `supply-chain` | Freight forwarding coordination, prep centres, FBA inbound planning | Logistics plan, landed-cost model, inbound schedule | Plan Your Supply Chain |

**[BUSINESS INPUT]** Confirm sourcing regions (China, India, Vietnam, Bangladesh, etc.), inspection partners, and whether Hive or partners do the physical warehousing.

---

### D. Creative & Branding · `/services/creative/`

| # | Service · slug | Short description | Key deliverables | CTA |
|---|---|---|---|---|
| D1 | Listing Images & Infographics · `listing-images` | Conversion-designed image stacks: main, infographics, lifestyle, comparison | 7–9 image set per ASIN, source files | See Our Creative Work |
| D2 | A+ Content & Premium A+ · `a-plus-content` | Brand-story modules designed for conversion and cross-sell | A+ / Premium A+ modules, copy, uploads | Get A+ Content |
| D3 | Brand Store Design · `brand-store` | Multi-page Amazon Brand Stores with clear navigation and shoppable layouts | Store architecture, design, build | Design Your Store |
| D4 | Product Photography · `product-photography` | Studio white-background and lifestyle photography **[BUSINESS INPUT: in-house studio or partner? location?]** | Edited image set, RAW on request | Book a Shoot |
| D5 | Product Video & 3D Renders · `product-video` | Listing videos, 3D renders, animated infographics | Video edits, 3D renders | Request a Video Quote |
| D6 | Brand Identity & Packaging Design · `packaging-design` | Logo/identity refinement and retail-ready packaging | Brand guidelines, dielines, print-ready files | Start a Brand Project |

---

### E. Marketplace Expansion · `/services/marketplace-expansion/`

| # | Service · slug | Short description | CTA |
|---|---|---|---|
| E1 | International Amazon Expansion · `international-amazon` | Launch in UK, EU (Pan-EU/EFN), CA, AU, MX, UAE: compliance, VAT/EPR coordination, translation, listings | Plan Your Expansion |
| E2 | TikTok Shop Management · `tiktok-shop` | Shop setup, product listings, affiliate/creator programme, Shop Ads | Launch on TikTok Shop |
| E3 | eBay Store Management · `ebay` | Store setup, listings, Promoted Listings, operations | Grow on eBay |
| E4 | Etsy Shop Management · `etsy` | Etsy SEO, listings, Etsy Ads, shop branding | Grow on Etsy |
| E5 | Multichannel Strategy · `multichannel-strategy` | Channel prioritisation, pricing/MAP policy, inventory allocation, MCF | Get a Channel Plan |

---

### F. Operations & Management · `/services/operations/`

| # | Service · slug | Short description | CTA |
|---|---|---|---|
| F1 | Inventory & FBA Operations · `inventory-management` | Forecasting, restock planning, IPI/capacity management, shipment creation | Fix Your Inventory Planning |
| F2 | Order & Customer Support Management · `customer-support` | Buyer messages, returns, A-to-z, feedback/review monitoring (compliant) | Outsource Support |
| F3 | Reporting & Business Intelligence · `reporting-bi` | Unified dashboards across channels: profit, TACoS, inventory, cohort data | See a Sample Dashboard |
| F4 | Dedicated Marketplace Specialist · `dedicated-specialist` | A trained full-time specialist embedded in your team, managed by Hive *(optional; replaces "Hire VA")* | Hire a Specialist |

*Account auditing lives in A8 (cross-linked).*

---

### G. eCommerce Technology · `/services/technology/`

| # | Service · slug | Short description | CTA |
|---|---|---|---|
| G1 | Shopify Development · `shopify-development` | Theme customisation, custom sections, CRO, app integrations, migrations | Start a Shopify Project |
| G2 | WooCommerce Development · `woocommerce-development` | Custom WooCommerce builds, performance and integrations | Start a WooCommerce Project |
| G3 | Integrations & Automation · `integrations-automation` | Marketplace ↔ store ↔ ERP/3PL connections, workflow automation, API work | Automate Your Operations |
| G4 | AI Commerce Solutions · `ai-commerce` | AI-assisted content operations, review/insight mining, agentic-commerce readiness (structured product data for AI shopping surfaces) | Explore AI Commerce |

**[BUSINESS INPUT]** Confirm in-house development capability before approving G1–G4. ZonHack positions an "AI Commerce / Google UCP readiness" offer, so this is a live category trend.

---

## 4. Packaging model (recommendation)

ZonHack sells by à-la-carte order menu. Hive should lead with **three engagement models** and keep individual services as entry points:

| Model | For | Includes |
|---|---|---|
| **Growth Audit** (free → paid deep audit) | Everyone (lead magnet) | Light review → prioritised plan |
| **Project** | Fixed-scope needs | e.g. listing rebuild, A+ set, store, launch, sourcing |
| **Partnership** (monthly retainer) | ICP 1, 2, 5 | Connected squad across A, B, D, F with a quarterly plan |

Pricing is **not** shown publicly at launch ("tailored after audit"). **[BUSINESS INPUT: confirm, or supply starting-from prices]**

## 5. Cross-sell map

```
Audit (A8) ──► Account Mgmt (A1) ──► PPC (A2) + Listings (A3) + Creative (D1–D3)
Product Research (C1) ──► Sourcing (C2) ──► Inspection (C3) ──► Launch (A4) ──► PPC (A2)
Amazon success ──► Walmart (B4→B1) ──► International (E1) ──► TikTok Shop (E2)
Any channel ──► Reporting/BI (F3) ──► Integrations (G3)
```

Every service page ends with **"Works best with"** (2–3 related services) and a category CTA.
