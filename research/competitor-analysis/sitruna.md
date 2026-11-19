# Competitor dossier: Sitruna

- URL: https://www.sitruna.com (plus https://logistics.sitruna.com)
- Accessed: 2026-11-19
- Method: WebFetch of the homepage, every service page, team, partners, contact, FAQ, insights, posts, design gallery, case-study index plus one case study, the logistics subdomain, `sitemap.xml` and raw homepage HTML. Third-party checks used Clutch, Trustpilot, Companies House aggregators (Endole, corpsignals) and web search for Amazon partner status. No browser was used.
- Convention: **[Claim]** means Sitruna says it about itself. **[Verified]** means an independent source confirms it. **[Conflict]** means sources disagree.

---

## 1. Snapshot

| Item | Detail |
|---|---|
| URL | sitruna.com. Logistics runs on a separate subdomain, logistics.sitruna.com. |
| Legal entity | Sitruna Consulting Limited (site footer and schema). **[Verified]** Companies House no. 13373945, incorporated 4 May 2021. Sister company Sitruna Holdings Ltd (15660458) was incorporated April 2024 with the same director. |
| HQ / locations | **[Claim]** Office at Essex Road, London N1. Team in the UK and the Philippines on the homepage. The Team page also mentions Vietnam and Taiwan. 3PL warehouses in Yeovil, Somerset (3 sites). **[Verified]** Clutch lists 1 location, London. |
| Founded | Not stated on the site. **[Conflict]** Clutch says 2018, but the current legal entity was incorporated in May 2021. The earliest dated client relationship in a case study is April 2021. |
| Team size | **[Claim]** "70+ Amazon experts" on the homepage. The Team page shows 56 people in 8 departments: Leadership 4, Brand Mgmt 6, Performance Ads 11, Tech Ops 13, Content 12, Ops/Logistics 3, BD 4, People 3. 8 are tagged ex-Amazon, including the Founder and the MD. Content page: 9 designers and 4 copywriters. Ads page: 17 ad specialists. **[Verified]** Clutch band is 50–249 employees, consistent with about 56 on the Team page. |
| Client counts | **[Claim]** "200+ clients worldwide" and "£250M+ managed Amazon sales" (homepage). "Over $30M annual ad spend managed" (ads page). Content "for over 500 brands" (content page). "200+ brands newly launched" and "250,000+ listings created/optimised" (operations page). None of these are verified. |
| Marketplaces | Amazon only for managed services: UK, EU and US, with international expansion offered. The blog covers about 12 other marketplaces (Walmart, eBay, Etsy, OnBuy, Target Plus, Tesco, ManoMano, Wayfair, Best Buy, Decathlon, Debenhams, B&Q), but there are no service pages for them. The app and the 3PL integrate with Shopify, eBay and TikTok Shop. |
| Pricing signals | No agency fees are published. The FAQ names three packages: **Essentials** (small or new brands), **Scale** (full strategic management) and **Select** (a-la-carte help). Sitruna App: **£29 / £89 / £159 per month** (Core / Advanced / Enterprise). 3PL has a published rate card (for example, fulfilment from £1.95 and storage £0.65 per pallet per day). **[Verified]** Clutch minimum project is $1,000+ and the hourly rate is undisclosed. One Clutch reviewer felt retainer fees were high for a growing business. |

## 2. Positioning & messaging

- **Hero:** "Amazon selling made simple." The subhead positions Sitruna as the seller's "all-in-one Amazon growth team".
- **Tagline (footer):** Amazon account management agency and Amazon Advertising partner.
- **USP:** ex-Amazon insiders and former sellers. It repeatedly calls itself "the largest team of ex-Amazonians in the UK". Pitched as a single outsourced team covering ads, ops, SEO, content and data, "without the overhead". The tone is problem-solving and fix-it.
- **Narrative:** a pain-agitate-solve sequence covering catalogue chaos, ads that burn cash, listings that do not convert, and broken Seller Support, followed by "it doesn't have to be this way".
- **Tone:** friendly, plain-English and British. Team faces sit on the homepage, which makes the agency feel approachable.
- **Target audience:**
  - SMB to mid-market brand owners. **[Verified]** Clutch client mix is 70% small business (<$10M), 25% mid-market and 5% enterprise.
  - The contact form revenue bands top out at "More than £100k/month", which signals SMB focus.
  - Verticals from the case-study filters: health and personal care, food and drink (including alcohol-free and spirits), home and kitchen, apparel, paint and DIY, pets, baby and stationery.

## 3. Navigation & site structure

**Main nav**
- **Services** dropdown:
  - Amazon Advertising
  - Content & Creative
  - Amazon Operations (URL `/tech-support`)
  - Design Portfolio
  - Sitruna App
  - Sitruna Logistics (external subdomain)
- **About** dropdown: Team, Careers, Partners. There is no standalone About page; the footer "About Us" link points into this cluster.
- **Insights** dropdown: Overview, Guides, Media, Posts.
- **Case Studies**
- Header CTA: **Talk to us**, which goes to /contact.

There is no mega-menu. The dropdowns carry short descriptions.

**Footer**
- Services, About and Insights columns
- Address and email
- WhatsApp link
- FAQ, Privacy and T&Cs
- A floating "WhatsApp us" button

There is no phone number anywhere on the site.

**URL patterns:** flat root slugs for pages, plus `/post/{slug}`, `/guides/{slug}`, `/case-studies/{brand}`, `/media/{slug}` and `/category/{slug}`. The Amazon Operations URL slug is `/tech-support`, which does not match its nav label.

**Service pages:** 3 core service pages (`/amazon-advertising`, `/amazon-content`, `/tech-support`). There are also 3 product or adjacent pages: `/sitruna-app`, `/design-gallery` and the logistics subdomain.

**Sitemap (`/sitemap.xml`, a single urlset of 291 URLs)**

| Section | URLs |
|---|---|
| `/post/` | 184 |
| `/guides/` | 29 |
| `/case-studies/` | 23 |
| `/category/` | 27 |
| `/media/` | 10 |
| Root pages | 18 |

Lastmod dates run from 2025-10 to 2026-10, so the site was rebuilt or re-platformed around October 2025.

**Platform:** Webflow (the CDN is website-files.com and pagination uses Webflow's CMS query strings). The page also loads HubSpot, gtag and Lottie.

## 4. Homepage section sequence

1. Hero: headline, subhead, "Speak to an Amazon Expert" CTA and an office team photo, with three Amazon partner badges.
2. Client logo strip (19 logos).
3. Problem statement: Amazon is huge but hard. Four pain cards, each with a "Get in touch" button.
4. Transition line: "it doesn't have to be this way".
5. Stats band (70+ experts, 200+ clients, £250M+ sales) and 3 pillars: All-in-one partner, Problem-solving DNA, "We've been there" (ex-Amazon and ex-sellers).
6. "Your Amazon Dream Team": 6 named team cards by role (strategy lead, brand manager, tech ops, ads, SEO copy, design), with a "Meet the whole team" link.
7. Testimonials: 6 on-site quotes. 2 are attributed to a named person and title, 4 to a company name only. No platform widget.
8. 3 featured case studies, each with 3 metric tiles.
9. Free audit offer: an Amazon Advertising audit that needs only one report export and no Seller Central access. CTA "Book a call".
10. Final CTA: speak to a former senior Amazon employee.
11. Newsletter signup (email only).

## 5. Service inventory

| Service | URL | Description | Engagement model |
|---|---|---|---|
| Amazon Advertising (PPC) | /amazon-advertising | Profit-focused Sponsored Ads management with a dedicated PPC manager, structured bidding, search-term analysis and stock-aware spend. Full-funnel is mentioned. Automation (hourly bids, dayparting) runs through its partnership with Xnurta, an AI ads platform. DSP, AMC and Sponsored TV are not mentioned. | Undisclosed retainer, likely part of the package tiers. Free ad audit as the entry point. |
| Content & Creative | /amazon-content | SEO copywriting (bullets, back-end terms; mentions optimising for Rufus AI), infographics and lifestyle images, A+, brand story, Storefront, and video for listings, A+, Store and Sponsored Brands video. No photography or packaging. | Undisclosed. Likely project or package based. |
| Amazon Operations ("Account & Technical Support") | /tech-support | Listing and catalogue management (variations, flat files), account health monitoring, suppressions and reinstatements, Brand Registry and hijacker defence, Seller Support case handling, launch setup, international expansion (compliance, tax, translation, catalogue re-creation) and compliance management. Claims 24/7 coverage across UK and Philippines teams. | Outsourced-team retainer, undisclosed. |
| Design Portfolio | /design-gallery | A filterable gallery of infographics, A+, brand story, storefront, video and copy work (24+ items, paginated). | Proof page, not a service. |
| Sitruna App | /sitruna-app | Multichannel reporting built on MerchantSpring: 120+ channel integrations, profit reconciled to Amazon payouts, inventory, Buy Box, ads, account health and scheduled reports. | **SaaS-style tiers at £29 / £89 / £159 per month.** "Request access" flow. It is unclear whether non-clients can subscribe. |
| Sitruna Logistics (3PL) | logistics.sitruna.com | UK 3PL: FBA prep and forwarding, warehousing, DTC fulfilment, labelling, bundling and engraving, plus branded packaging and inserts and Facebook/Google ads add-ons. Includes a storage-cost-per-unit calculator and a stock portal login. | **Published per-unit rate card.** |
| Packages (FAQ only) | /faq | Essentials, Scale and Select. | Retainer tiers, unpriced. |
| Partner referrals | /partners | Referral partners for Google and paid ads, accounting, VAT (50+ countries), freight, EU compliance, translation, Amazon MCF and Xnurta. | Referral and ecosystem, not delivered in-house. |

**Case-study solution tags imply further capabilities:** A/B testing, CRO, Vendor Support (1P), TACoS management, branding, organic ranking and technical setup.

## 6. Proof

**Case studies**
- 23 in the sitemap. The index shows 12 per page across 2 pages.
- **Filters:** Industry (11 options) and Solution (14 options).
- **Card:** image, category tag, short description, **3 headline metric tiles** and service tags.
- **Detail page:** header metrics, then Challenge, Solution, service tiles, Result and other case studies.
- **Metric types:** conversion rate, % sales growth (YoY and over 3 months), monthly revenue % (for example, a 393% figure), organic sales %, CTR test deltas, first-month launch sales, and counts of outputs (ASINs optimised, A+ pages, infographics).
- **Weaknesses:**
  - Some metrics are vague. Examples are "+YoY", "#1 Biggest Market Achieved" and an unexplained "-3% ASOS" label.
  - Timeframes are often missing.
  - The testimonial slot on the sampled case study (Ecoegg) is empty.
- Featured brand titles include Ecoegg, Black & Decker and Antler. Other cases cover mid-size UK DTC brands plus several recognisable names (for example Dole and Jack Daniel's appear as case-study slugs).

**Testimonials**
- 6 on the homepage, with weak attribution: only 2 name a person.
- **[Verified] Clutch:** 4.6/5 from 13 reviews. Themes are responsiveness, expertise, and sales and account-health gains. Criticisms are support-staff turnover, one 2023 review reporting communication issues, and fee level. Search snippets show 4.4–4.5 on older crawls.
- **[Verified] Trustpilot:** 24 reviews, TrustScore about 4.7, 100% 5-star, dated Dec 2025 to Feb 2026. Trustpilot notes no recent invitation history, so the clustering of reviews is worth noting.
- **DesignRush:** listed, with a budget band of $1k–$10k.

**Logos:** 19 on the homepage strip.

**Partner badges**
- **[Claim]** The homepage shows three badges:
  - "Amazon Marketplace EU Agency Platinum Partner"
  - "Amazon Ads Advanced Partner"
  - Amazon SPN (Global Selling Solution Provider Network)
- The Partners page body only claims "Amazon Advertising Partner".
- **[Not verified]** No independent source confirms Advanced status. A search of third-party directories and the Amazon Ads partner pages found nothing; the Amazon Ads directory is a JavaScript app and could not be queried. One listicle that mentions Advanced status near Sitruna's name appears to refer to a different agency.
- Third-party directories (Ware2Go, PartnerPage/Uncapped, Text.com) list Sitruna as an Amazon service provider.

**Awards:** none displayed.

**Media:** 10 items covering interviews, webinars, Unboxed 2024 coverage and podcast guest spots. Tool partnerships are mentioned on Glassdoor updates, for example Perpetua.

## 7. Lead generation

- **Primary CTAs:** "Talk to us" (header), "Speak to an Amazon Expert" and "Book a call".
- **Free audit:** a free Amazon Advertising audit with no account access needed, only one report export. A low-friction hook.
- **Contact form fields:**
  - Name
  - Email
  - Phone
  - Website
  - **Average monthly Amazon sales** (the only required field; options are Not launched / <£10k / £10k–£100k / >£100k)
  - Free-text message
- **Booking widget:** none. The "Book a call" label leads to the form.
- **WhatsApp:** a floating "WhatsApp us" button with a pre-filled message. A strong UK and EU SMB channel.
- **Phone:** none.
- **Email:** two inboxes are listed (hello@ and info@), which is inconsistent.
- **Newsletter:** email-only signup on every page.
- **Tools:** a storage-cost calculator (logistics site) and app "Request access". No gated content; guides are open.
- **Tracking:** HubSpot tracking is present.

## 8. Content & SEO

- **Volume:**
  - About 184 blog posts across 16 to 27 categories.
  - 29 "Guides", which are client-onboarding SOPs (add user, ads access, Brand Registry, audit exports, COGS, Vine, VAT, FBA fees). They double as SEO content and as onboarding documentation.
  - 10 media items.
- **Topic clusters:**
  - Multichannel launch guides ("Launching on Walmart", "Selling on OnBuy", "Sell on Wayfair" and others), a programmatic-style series for each marketplace.
  - Listing optimisation and Amazon SEO, with year-stamped titles ("in 2025", "in 2026").
  - Advertising.
  - EU compliance and VAT, the Digital Services Act and currency hedging.
  - AI topics (Starfish AI, "Best Amazon MCP servers in 2026").
- **Title patterns:** "Launching on X", "How to…", "The Ultimate Guide to…", numbered listicles and year suffixes. Page titles follow `{Keyword phrase} | Sitruna`.
- **Bylines:** no author bylines are visible, which is weak for E-E-A-T.
- **Schema:** `Organization` and `ProfessionalService` JSON-LD with legal name and alternate name.
- **Podcast, YouTube, gated assets:** none (only guest appearances in Media).
- **Quality issues:**
  - The FAQ page has placeholder "Lorem ipsum" intro text.
  - All 11 FAQ answers are the same copied package blurb.
  - The Operations page sits at an off-topic URL (`/tech-support`).

## 9. Design & UX notes

- Clean Webflow build with a white and soft-colour palette and real office and team photography. Lottie micro-animations; no 3D or WebGL (no canvas or WebGL found in the HTML).
- Uses icons and metric tiles heavily. Case studies are well structured, with filters.
- Mobile should be solid given Webflow defaults, but it was not tested in a browser (browser tools were out of scope).
- Homepage HTML is about 77 KB, so it is light, and performance looks fine.
- Consistency issues:
  - The FAQ placeholder copy.
  - Partner badge claims that differ between pages.
  - Mixed currencies (£ for sales, $ for ad spend).
  - Two contact emails.

## 10. Claims register

| # | Claim | Class | Evidence note |
|---|---|---|---|
| 1 | Amazon Ads **Advanced Partner** | B | The homepage badge only. The Partners page says just "Amazon Advertising Partner". No directory confirmation found. |
| 2 | Amazon Marketplace **EU Agency Platinum Partner** | B | Homepage badge only. No public directory found. |
| 3 | Amazon SPN member | B | Repeated on the logistics site. Third-party directories list it as a service provider, but the SPN directory itself was not checked. |
| 4 | "70+ Amazon experts" | B | The Team page shows 56. Clutch's 50–249 band is consistent. Treat as roughly 55–70. |
| 5 | "Largest team of ex-Amazonians in the UK" | C | Unprovable superlative. The Team page tags 8 people as ex-Amazon. |
| 6 | 200+ clients; content for 500+ brands; 200+ launches; 250k+ listings | B | Self-published and internally inconsistent (200 versus 500 brands). |
| 7 | £250M+ Amazon sales managed; $30M+ annual ad spend | B | No source. |
| 8 | Founded 2018 / "decades of experience" | A/B | Clutch says 2018 (self-reported to Clutch). Companies House shows the current entity from May 2021. "Decades" refers to combined staff experience (C). |
| 9 | Founder and MD are ex-Amazon | B | Team page tags. The founder is a director on Companies House (Verified); his Amazon background is not independently checked. |
| 10 | 24/7 coverage via UK and Philippines teams | B | Plausible given the offshore team. Not verified. |
| 11 | Case-study metrics (393% revenue, 191% organic sales, 64% YoY and others) | D | Agency-published, with no dates or screenshots on most. |
| 12 | Clutch 4.6 (13 reviews); Trustpilot about 4.7 (24 reviews) | A | Confirmed on the platforms. Trustpilot reviews are clustered and all 5-star. |
| 13 | App profit "matches what actually lands in your bank" | C | Marketing line for a MerchantSpring-powered white-label. |
| 14 | Thousands of suppressed listings reinstated | B | Unquantified. |

## 11. Strengths / weaknesses / lessons

**Strengths**
- Credible "ex-Amazon insider" story, made human by real team faces and roles on the homepage.
- A broad Amazon operations offer: catalogue fixes, Brand Registry, reinstatements and international expansion.
- Adjacent revenue lines: a **priced SaaS reporting app** and a **3PL with a transparent rate card**. These create stickiness and give an ecosystem story.
- A low-friction free audit (one report export, no account access) and WhatsApp as a channel.
- Large SEO footprint (about 250 content URLs), with a clever multichannel "Launching on X" series and onboarding SOP guides that also serve SEO.
- Case-study library with Industry and Solution filters and 3-metric cards.
- Strong UK, EU, VAT and compliance angle, backed by a partner ecosystem.

**Weaknesses**
- **Amazon-only service delivery.** No Walmart, TikTok Shop or Shopify services, despite blogging about them.
- No DSP, AMC, Vendor Central page, reimbursements or photography.
- Unverified and inconsistent partner-tier claims. Inflated or inconsistent stats (200 versus 500 brands; 70 versus 56 staff).
- Sloppy FAQ (lorem ipsum, duplicated answers), no phone, no booking calendar, and no published pricing for agency services.
- Weak testimonial attribution; vague or undated case-study metrics.
- No author bylines, video channel or podcast.
- Clutch criticisms mention staff turnover, which is common with offshore-heavy delivery.

**What Hive can learn**
- A pain-agitate-solve homepage narrative and a "meet your team" block that shows the actual roles a client works with.
- A low-friction audit that needs no account access.
- WhatsApp as a lead channel.
- Revenue-band qualification as the one required form field.
- Case-study cards with 3 metric tiles and Industry and Solution filters.
- Onboarding SOP guides published as SEO content.
- A "Launching on {marketplace}" content series.
- A transparent rate card for productised add-ons.

**What Hive must not copy**
- Partner badges that are not backed by the official directory. Hive should only show tiers it can link to.
- Inconsistent headline stats.
- Placeholder copy left live.
- Case-study metrics without timeframe or baseline.
- Superlatives like "largest team of…".
- Do not reuse their phrasing ("Amazon selling made simple", "Dream Team").

## 12. Service matrix row

| Code | Value | URL / note |
|---|---|---|
| AM-MGMT | Y | /tech-support, plus the FAQ packages (Essentials/Scale/Select) |
| AM-PPC | Y | https://www.sitruna.com/amazon-advertising |
| AM-DSP | - | Not mentioned |
| AM-AMC | - | Not mentioned |
| AM-SEO | Y | https://www.sitruna.com/amazon-content |
| AM-APLUS | Y | https://www.sitruna.com/amazon-content |
| AM-STORE | Y | https://www.sitruna.com/amazon-content |
| AM-IMG | Y | https://www.sitruna.com/amazon-content (infographics, lifestyle) |
| AM-VIDEO | Y | https://www.sitruna.com/amazon-content |
| AM-PHOTO | - | Not offered |
| AM-LAUNCH | Y | https://www.sitruna.com/tech-support (launch support) |
| AM-BRAND | Y | https://www.sitruna.com/tech-support (Brand Registry, hijackers) |
| AM-HEALTH | Y | https://www.sitruna.com/tech-support (account health, suppressions, reinstatement) |
| AM-REIMB | - | Not mentioned |
| AM-INV | P | Via 3PL warehousing and stock recommendations, and inventory in the app |
| AM-VC | P | "Vendor Support" case-study tag only |
| AM-INTL | Y | https://www.sitruna.com/tech-support (international expansion) |
| AM-CONSULT | P | Free ads audit and "Select" package; no consulting page |
| AM-REVIEWS | P | Vine guide only |
| AM-PRICE | P | Buy Box and competitor price tracking in the app only |
| WM-MGMT | P | Blog post only |
| WM-ADS | - | |
| TT-SHOP | P | App and 3PL integration only |
| EBAY | P | Blog and integrations only |
| ETSY | P | Blog only |
| SHOPIFY-DEV | - | |
| DTC-MKT | P | Google/FB ads add-on on the logistics site; Google ads referred to a partner |
| SOURCING | - | |
| LOGISTICS | Y | https://logistics.sitruna.com/ |
| INFLUENCER | - | |
| SOCIAL | - | |
| CREATIVE-BRAND | P | "Branding" case-study tag; branded packaging and inserts via the 3PL |
| DATA-BI | Y | https://www.sitruna.com/sitruna-app |
| AI | P | Xnurta AI bidding partnership; Rufus-aware copy; AI blog topics |
| M&A | - | |
| TRAINING | P | Free SOP guides and seller-training blog category; no course |
| PERF-FEE | - | |

## Sources

- sitruna.com: /, /amazon-advertising, /amazon-content, /tech-support, /sitruna-app, /design-gallery, /team, /partners, /contact, /faq, /insights, /post, /case-studies, /case-studies/ecoegg, /sitemap.xml
- https://logistics.sitruna.com/
- Clutch: https://clutch.co/profile/sitruna-amazon-experts
- Trustpilot: https://uk.trustpilot.com/review/sitruna.com
- Companies House and aggregators: https://find-and-update.company-information.service.gov.uk/company/13373945 ; https://open.endole.co.uk/insight/company/13373945-sitruna-consulting-ltd ; https://open.endole.co.uk/insight/company/15660458-sitruna-holdings-ltd
- Directories: https://www.designrush.com/agency/profile/sitruna-amazon-experts ; https://ware2go.co/partners/directory/sitruna ; https://uncapped.partnerpage.io/agencies/amazon-experts-sitruna
- Amazon Ads partner programme overview (directory not queryable): https://advertising.amazon.com/partners/overview
