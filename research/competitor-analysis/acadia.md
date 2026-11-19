# Acadia: competitor dossier

- **URL:** https://acadia.io
- **Accessed:** 2026-11-19
- **How this was researched:**
  - Fetched the homepage and the sitemap index (7 child sitemaps).
  - Fetched the page and case-study sitemaps in full and sampled the post sitemap.
  - acadia.io sits behind Cloudflare, and the converted HTML returns almost nothing except the mega-menu. Page bodies were therefore read through the site's public WordPress REST API (`/wp-json/wp/v2/pages?slug=…`, `/wp-json/wp/v2/case_studies?slug=…`). I did not try to get around Cloudflare.
  - Third-party checks used WebSearch: Ad Age/MediaPost/Digiday/AdExchanger, Amazon Ads (unBoxed partner awards), Clutch, and CB Insights/yespress snippets.
  - No browser rendering, so design, motion and performance notes are limited.
- **Evidence labels:** "Site says" means a competitor claim. "Verified" means confirmed by an independent source. Claim grades are in section 10.

---

## 1. Snapshot

| Item | Site says | Independent evidence |
|---|---|---|
| HQ / locations | No address in the visible copy. Location landing pages exist for Atlanta, New York City and Grand Rapids. | Clutch: Atlanta, GA; Georgia LLC formed 2021-02-26. Trade press consistently calls it Atlanta-based. |
| Founded | No founding year on the About or Team pages. Amazon pages say "managing Amazon accounts since 2015" and "DSP seat since 2017"; both figures come from the acquired Bobsled heritage. | **Founded 2021** by Jared Belsky (ex-CEO of 360i) and Sean Belnick (founder of BizChair), per MediaPost and Marketing Dive. It launched in Aug 2021, reportedly with about 65 staff (yespress profile). |
| Growth by acquisition | Copy mentions Bobsled ("formerly Bobsled Marketing"), CRUSH, and Lift361/ShopFluency. | Bobsled (Amazon/Instacart) was acquired Mar 2022 (Marketing Dive, MediaPost, LBB). CRUSH (Amazon agency, founded 2022) was acquired 2025-04-08 (MediaPost, AdExchanger, eMarketer), described as Acadia's 6th deal since 2021. |
| Team size | Team page profiles 7 leaders. Claims single-digit staff attrition against an industry turnover of about 40%. | "250+ experts", with close to 150 in retail media and marketplaces, per Acadia's 2025 release as relayed by Digiday and eMarketer. Clutch: 50–249 employees. |
| Client count | "Hundreds of brands" (Amazon page). Rebate coverage mentions 53 clients that qualified for rebates. | No total client count was found. |
| Marketplaces | Amazon, Walmart, Instacart, Target (Roundel), Kroger (KPM), Ulta (UB Media), Chewy. The homepage draft also lists Costco, Sam's Club, Macy's, Home Depot and Lowe's. | Not separately verified. |
| Pricing signals | No pricing anywhere. DSP seat resale gives "reduced platform fee". Clients own their own accounts. Commits to no principal-based media and returns media rebates. | Clutch: $5,000+ minimum project, $100–$149/hr. The rebate return to clients was reported by Ad Age, Digiday and AdExchanger (2026). |

## 2. Positioning & messaging

- **Title tag:** "Modern Digital Marketing Agency – Ad Age Media Agency of the Year 2026".
- **Hero:** the live homepage hero did not load in the fetch. A July 2026 homepage draft that is published but noindexed describes Acadia as a "tech-enabled digital marketing platform obsessed with your growth". It is organised around three pillars: Commerce (retail media and marketplaces), Connections (full-funnel media, social, influencer, AEO/SEO) and Data Connectivity (warehousing, segmentation, LTV, MMM, CRO).
- **Retail-media hero:** paraphrased, it says retail media matters but real expertise is rare. The same pattern is reused on the DSP and AMC pages.
- **USP:**
  - A full-funnel, independent, award-winning agency for the **mid-market** ("elite digital growth platform for mid-market disruptors").
  - Retail media across about 7+ retail networks, plus paid, social, SEO, CRO and analytics in one shop.
  - Ethics and transparency positioning: client account ownership, no principal media, returned rebates.
- **Tone:** confident and award-led, with an agency-industry voice. It reads like a full-service media agency rather than an Amazon specialist, and it is CEO-thought-leadership-heavy.
- **Target audience:** mid-market brands (B2C and B2B) in Beauty, Pets, Restaurants, Apparel, CPG, Health & Wellness (claims HIPAA compliance), B2B and multi-location/franchise. No revenue bands are published.

## 3. Navigation & site structure

- **Main nav:**
  - **Services** (mega-menu, 5 groups):
    1. Retail Media & Marketplaces (Full Service Retail Media, Amazon Solutions, Other Retail Media)
    2. Analytics & BI (Analytics, Reporting, Media Mix Modeling)
    3. Paid Media (Full Service, Paid Search, Paid Social)
    4. Content & Creative (Organic Social, Influencer, Performance Creative)
    5. SEO & CRO
  - **Industry:** 8 verticals.
  - **Company:** About, Careers, Team.
  - **Case Studies.**
  - **Resources.**
- **Mega-menu cards:** each one embeds a case-study teaser with "Read Case Study" and "Talk to an Expert" links.
- **URL patterns:**
  - `/services/<group>/<service>/`, for example `/services/retail-media-marketplaces/amazon-dsp/`
  - `/services/industry-specializations/<vertical>`
  - `/case-studies/<slug>`
  - Blog posts at the root slug
- **Sitemap index:** 7 child sitemaps covering posts, pages, case studies, events (The Events Calendar), categories, case-study categories and authors.
  - `page-sitemap.xml` lists **48 URLs**. The REST API exposes about 100 pages, including noindexed legacy, draft and landing pages.
  - `case_studies-sitemap.xml` lists **37 URLs**.
  - `post-sitemap.xml` is about 296k characters; 141 posts sit in the first third, so the estimate is **about 400 posts**. A legacy `blog.acadia.io` subdomain also exists.
- **Service pages:** about 30 or more. In the sitemap: about 12 retail-media pages, 6 analytics, 3 paid media, 4 SEO/CRO, 3 content/social and 8 industry pages. More noindexed legacy service pages (Amazon consulting, Amazon account launch, Bing ads, etc.) remain live.
- **Housekeeping debt:** duplicate case studies (sky-zone/skyzone, fresh-thyme/fresh-thyme-2), `hire-us-old`, homepage draft pages, and "copy-copy" slugs.

## 4. Homepage section sequence

The live homepage body could not be extracted (it is JS or Cloudflare-rendered). The fetch returned:
1. Title and nav.
2. Service groups, each paired with a case-study card: retail media (pet brand), analytics (Sky Zone with LiveRamp), paid media (Fresh Thyme), content (Casey's), SEO/CRO (European Wax Center).
3. Industry grid.
4. Company and Resources.

The **July 2026 homepage-v3 draft** gives a likely sequence:
1. Hero: platform statement plus three pillars.
2. Capabilities paragraph.
3. Stewardship pledge: transparency, account ownership, no principal media.
4. Platform logo strip (13 retailers and media platforms).
5. "Get Started" CTA.
6. Brand video.
7. Award and press cards.
8. Featured case study (Fresh Thyme: +8% visitation across 70+ stores).
9. Retail marketplace core capabilities across 9 marketplaces.
10. Promise graphic.
11. Process and values: Candor, Community, Curiosity, CanDo.
12. "Partner with a point-of-view" news feed (3 posts).
13. Testimonial carousel: 4 named marketing leaders with titles and brands.

## 5. Service inventory

| Service | URL | Description (paraphrase) | Engagement model |
|---|---|---|---|
| Full-service retail media | /services/retail-media-marketplaces/ | Budget-allocation assessment, investment framework and tracking in the proprietary **Acadia Analyze** across Amazon, Walmart, Instacart, Target, Kroger, Ulta and Chewy. FAQ included. | Not stated (agency retainer implied) |
| Amazon Full Channel Management | …/amazon-full-channel-management-services/ | 1P and 3P (Vendor and Seller Central): strategy, organic content, back-end ops, brand protection, ads (PPC/DSP/AMC), plus creative, influencer and off-Amazon traffic. | Ongoing management; client owns the account |
| Amazon PPC | …/amazon-ppc-advertising/ | Custom strategy, Pacvue automation, **Daily Watchdog Dashboard**, unified PPC/DSP/AMC/share-of-voice reporting. | Not stated |
| Amazon DSP | …/amazon-dsp/ | Full-funnel DSP. **Seat resale** lets clients own an entity at a reduced fee. "Fit For Purpose" framework with 23 metrics. | Seat resale and management |
| Amazon Marketing Cloud | …/amazon-marketing-cloud/ | AMC clean-room analytics feeding PPC and DSP, with first-party data blending. Claims AMC Service Provider status. | Not stated |
| Amazon Content & Brand Optimization | …/amazon-listing-optimization/ | Copy, studio photo and video, A+, Brand Store, SEO/keywords, infographics, influencer. Detail-page monitoring. | Not stated |
| Amazon Consulting (noindexed legacy) | …/amazon-consulting/ | Coaching for in-house teams, one-off audits, ad blueprints, international market research, vendor-negotiation coaching, inventory issues. | Project or ongoing consulting |
| Amazon Channel Launch (noindexed legacy) | …/amazon-account-launch/ | Pre-launch analysis and inbound support, then full management. International launches (UK, DE, IT, FR, ES, AU, JP) with translation. | Project then retainer |
| Walmart Marketplace & Connect | …/services-walmart-marketplace-management/ | Organic (keywords, content, promotions, share of voice) plus Walmart Connect ads via Pacvue, optional DSP, 1P wholesale support. | Not stated |
| Target / Instacart / Kroger / Ulta / Chewy | …/target-marketplace-advertising-management/, …/instacart-advertising-management/, …/kroger-precision-marketing-management/, …/ulta-search-advertising-management/, …/chewy-retail-media-management/ | Retail-media ad management per network. | Not stated |
| Analytics & BI | /services/marketing-analytics-and-intelligence-services/ | Data warehousing, segmentation, customer prediction, reporting. | Not stated |
| MMM & incrementality | /services/media-mix-modeling-incrementality-testing | Media-mix modeling and lift testing. | Not stated |
| ShopFluency (proprietary software) | …/shopfluency/ | Customer segmentation SaaS that plugs into Shopify, WooCommerce, Magento and BigCommerce. Links out to shopfluency.com. | Software (pricing not shown) |
| Paid Media / Search / Social | /services/paid-media/ (+ /paid-search/, /paid-social/) | Google/Microsoft, Meta/TikTok/Pinterest/LinkedIn, audio, video, programmatic. | Not stated |
| SEO (+ local, national, link-building, audits) | /services/search-engine-optimization/ | Organic search, plus city landing pages (Atlanta, NYC, Grand Rapids). | Not stated |
| CRO | /services/full-stack-conversion-rate-optimization-agency-service/ | Testing and UX for website and marketplace conversion. | Not stated |
| Organic social | /services/social-marketing/organic-social-media/ | Social management. | Not stated |
| Influencer marketing | /services/influencer-marketing/ | Influencer campaigns. | Not stated |
| Performance creative / Photo & video | /services/search-engine-optimization/performance-creative/, /services/social-marketing/photo-and-video-production/ | In-house production for social, paid, and Amazon/Walmart PDP assets, OTT and video ads. | Not stated |
| Events | /events/ | Atlanta e-commerce leader meetups, Southeast Retail Media Summit, ticketed events. | Community / ticketed |

## 6. Proof

- **Case studies:**
  - 37 in the sitemap, filterable by six service categories plus industry focus areas.
  - Structure, using the Lansinoh example: video thumbnail, three large YoY metric callouts, then Challenge (bullets), Solution (bullets) and Results (narrative). Includes a named client pull-quote with job title.
  - **Clients are named.** Brands include Sky Zone, Fresh Thyme, Casey's, European Wax Center, Tommy John, Wayfair, BARK, Nature's Way, Lansinoh, Barcel (Takis) and TRUBAR.
  - Metric types: YoY ad-attributed revenue, Prime Day multiples, new-to-brand %, store visitation lift, ROI multiple, KPI attainment.
- **Testimonials:** 4 named client quotes (name, title, brand) on the Team page and homepage draft. A CEO quote sits on Hire Us. A few service pages carry one named quote. There is no on-site review widget.
- **Logos:**
  - Platform logo strip (13).
  - "Join our family" client logos on Hire Us (8).
  - About/clients page with about 15 logos.
- **Awards (self-listed):**
  - Ad Age Media Agency of the Year 2026
  - Ad Age Performance Marketing Agency of the Year 2024
  - Ad Age Small Agency Newcomer 2022
  - Ad Age Agency Executive of the Year 2025 (CEO)
  - Ad Age Best Places to Work 2025
  - Adweek Agency Vanguard 2026
  - Amazon Ads Partner Awards 2025, Challenger Brand (Americas)
  - Campaign 2026 Agency of the Year finalist
  - Bobsled Inc. 5000 (2020)
- **Partner badges:**
  - Amazon Ads Advanced Partner
  - Amazon Marketing Cloud Service Provider
  - Walmart Marketplace Partner
  - Premier Pacvue solution partner
  - Pacvue challenger award graphic
- **Third-party reviews:** Clutch 4.8/5 (24–27 reviews), Atlanta, 50–249 staff.

## 7. Lead generation

- **Primary CTAs:**
  - "Talk to an Expert", "Get Started" and "Let's talk" all point to `/hire-us/`.
  - The retail-media page uses "Let's Talk About Your Retail Media".
  - Legacy Amazon pages use "Request a Consultation".
  - Several key Amazon pages (PPC, DSP) have **no explicit sales CTA**. They link to case studies and press instead, which is a missed opportunity.
- **Hire Us page:**
  - Headline paraphrase: grow with confidence.
  - Includes a CEO "you're a partner, not a number" quote and client logos.
  - The form markup is not in the REST content, so it is probably an embedded third-party form. **Fields were not captured.** Re-check in the browser pass.
  - No phone, email or address appears in the extracted content.
- **Newsletter:** a weekly newsletter is pushed on Resources, In the News and service pages ("Join the Acadia community").
- **Tools:**
  - "Amazon Savviness Score": a 12-question, 4-minute self-assessment with an instant score, inherited from Bobsled and tied to an "Amazon Maturity Matrix" framework.
  - Published frameworks: Retail Media Allocation Model, Fit For Purpose DSP metrics.
- **Events:** ticketed meetups and summits are also lead-gen.
- **Not found:** no free-audit offer, no pricing calculator, no chat.

## 8. Content & SEO

- **Blog:** about 400 posts. Visible lastmods cluster on one date (2025-04-02), which suggests a bulk migration.
- **Topic clusters:**
  - Amazon seller/vendor operations (largest)
  - Amazon ads and retail media (DSP, AMC, share of voice)
  - Prime Day and seasonal
  - Google SEO
  - Google Ads
  - Walmart/Instacart/DTC
  - Email/CRM
  - Analytics/privacy
  - Culture/hiring
  - Company news
- **Thought leadership:** heavy. It runs through Ad Age, Adweek, Digiday, AdExchanger, MediaPost and the Ad Age Insider podcast, and centres on the CEO's anti-principal-media and rebate stance. An "In the News" section is paginated.
- **Programmatic and local SEO:** city pages (Atlanta, NYC, Grand Rapids, Atlanta-SEO/PPC/social/retention companies), 8 industry pages, and per-retailer retail-media pages (strong long-tail on "[retailer] advertising agency").
- **Schema hints:** Yoast SEO, with an FAQ block on the retail-media hub. Many legacy pages are noindexed.

## 9. Design & UX notes (limited; no browser rendering)

- WordPress with Beaver Builder (`fl-main-content`) and Yoast.
- A large mega-menu with case-study cards inside the nav, an autoplay brand video and a testimonial carousel.
- No evidence of 3D/WebGL.
- Site hygiene is weak: duplicate case studies, draft homepages published (noindexed), "-old" and "copy" pages live, placeholder 0%/0x counters in case-study markup.
- Mobile and performance were **not assessed**. Re-check in the browser pass.

## 10. Claims register

| # | Claim | Class | Evidence notes |
|---|---|---|---|
| 1 | Ad Age Media Agency of the Year 2026 | A | Ad Age A-List (Mar 2026), reported by MediaPost/ATDb, plus Acadia's own post. |
| 2 | Ad Age Performance Marketing AOY 2024; Exec of the Year 2025 (CEO) | A (approx.) | Trade press and Acadia posts. Not individually opened on adage.com, which is paywalled. |
| 3 | 2025 Amazon Ads Partner Awards: Challenger Brand winner | A | Amazon Ads unBoxed 2025 winners list (Americas). Amazon also published a BODi case study (+8x protein category share). |
| 4 | Amazon Ads Advanced Partner | B | Self-published badge. Amazon's directory was not checked (JS-rendered). |
| 5 | AMC Service Provider; "one of five agencies worldwide" | B, inconsistent | The Nov 2024 announcement says "handful", while the AMC page says "5". No Amazon list was found. |
| 6 | Managing Amazon accounts since 2015 | B (inherited) | True of Bobsled heritage only; Acadia itself was founded in 2021 (A). |
| 7 | 250+ experts | B, repeated in trade press | Digiday and eMarketer relay Acadia's figure. Clutch says 50–249. |
| 8 | Single-digit attrition | B | Self-reported. |
| 9 | Returned media rebates to clients; no principal media | A | Ad Age, Digiday and AdExchanger coverage (2026). |
| 10 | Acquisitions: Bobsled (2022), CRUSH (2025), Lift361/ShopFluency | A | Marketing Dive, MediaPost, LBB, AdExchanger, eMarketer. |
| 11 | Barcel Walmart.com sales up 113x; TRUBAR +48%; U Beauty +60% NTB; Lansinoh +73% ad revenue; EWC 20x ROI | D | Named-client case studies; not independently verified. |
| 12 | Kroger 60M+ households; Walmart 150M weekly customers | C/B | Retailer facts quoted as context. |
| 13 | HIPAA compliant | B | No certification or body named. |
| 14 | Clutch 4.8 | A | Clutch profile `acadia-0`, 24–27 reviews. |
| 15 | "Tech-enabled platform", "true expertise is rare" | C | Marketing language. |

## 11. Strengths / weaknesses / lessons

**Strengths**
- Heavyweight third-party validation: Ad Age awards, an Amazon Ads award, named-client case studies and a strong Clutch rating.
- Breadth across retail media networks beyond Amazon (Walmart, Instacart, Target, Kroger, Ulta, Chewy), plus advanced capabilities: DSP seat resale, AMC, MMM.
- Proprietary tools and frameworks: Acadia Analyze, Daily Watchdog Dashboard, ShopFluency, Retail Media Allocation Model.
- A distinctive ethics narrative (rebates and account ownership) that earns press.
- Industry and per-retailer landing pages that capture long-tail search.

**Weaknesses**
- A generalist full-funnel agency. The Amazon depth reads as acquired (Bobsled, CRUSH), and core Amazon operations (account health, reimbursements, reviews, pricing) are thin or missing.
- No transparent pricing or audit offer. Several key Amazon pages have no CTA.
- Hire Us gives no direct contact details.
- Messy CMS hygiene: duplicates, drafts, noindexed legacy pages and placeholder counters.
- Messaging is aimed at marketing directors and CMOs rather than founder-operators, and it skews to mid-market and enterprise budgets.

**What Hive can learn**
- Earn third-party validation (Amazon Ads awards and partner tiers, Clutch) and display it prominently.
- Name clients in case studies where permitted, using a Challenge, Solution, Results structure with metric callouts and video.
- Publish named frameworks and models as thought leadership.
- Build per-marketplace and per-industry landing pages.
- Make a clear "you own your accounts and data" pledge.
- Use self-assessment tools as lead magnets.

**What Hive must not copy**
- Award-stacked "Agency of the Year" framing Hive cannot match.
- Claims inherited from acquired firms ("since 2015") presented as the firm's own tenure.
- Unsourced "one of five worldwide" style claims.
- Leaving key service pages without a CTA.
- Shipping draft or duplicate pages.
- Their framework names, "true expertise is rare" hero pattern, or values alliteration.

## 12. Service matrix row

| Code | Val | URL / note |
|---|---|---|
| AM-MGMT | Y | /services/retail-media-marketplaces/amazon-full-channel-management-services/ |
| AM-PPC | Y | /services/retail-media-marketplaces/amazon-ppc-advertising/ |
| AM-DSP | Y | /services/retail-media-marketplaces/amazon-dsp/ |
| AM-AMC | Y | /services/retail-media-marketplaces/amazon-marketing-cloud/ |
| AM-SEO | Y | /services/retail-media-marketplaces/amazon-listing-optimization/ |
| AM-APLUS | P | inside listing optimization |
| AM-STORE | P | inside listing optimization (legacy "listing-and-store" page) |
| AM-IMG | P | infographics inside listing optimization |
| AM-VIDEO | Y | /services/social-marketing/photo-and-video-production/ |
| AM-PHOTO | Y | /services/social-marketing/photo-and-video-production/ (studio photo claimed on the Amazon content page) |
| AM-LAUNCH | Y | /services/retail-media-marketplaces/amazon-account-launch/ (noindexed legacy) |
| AM-BRAND | P | "brand protection" within full channel |
| AM-HEALTH | - | |
| AM-REIMB | - | |
| AM-INV | P | operations / inventory concerns (consulting) |
| AM-VC | Y | full channel page covers 1P Vendor Central; vendor-negotiation coaching |
| AM-INTL | P | international launches and market research on legacy pages |
| AM-CONSULT | Y | /services/retail-media-marketplaces/amazon-consulting/ (noindexed) |
| AM-REVIEWS | - | |
| AM-PRICE | - | |
| WM-MGMT | Y | /services/retail-media-marketplaces/services-walmart-marketplace-management/ |
| WM-ADS | Y | same page (Walmart Connect) |
| TT-SHOP | - | TikTok only as paid social |
| EBAY | - | |
| ETSY | - | |
| SHOPIFY-DEV | - | CRO only; ShopFluency integrates with Shopify |
| DTC-MKT | Y | /services/paid-media/ |
| SOURCING | - | |
| LOGISTICS | - | |
| INFLUENCER | Y | /services/influencer-marketing/ |
| SOCIAL | Y | /services/social-marketing/organic-social-media/ |
| CREATIVE-BRAND | P | performance creative; no branding or packaging |
| DATA-BI | Y | /services/marketing-analytics-and-intelligence-services/ (+ Acadia Analyze, ShopFluency) |
| AI | P | AEO mentioned in homepage draft; no AI product |
| M&A | - | acquires agencies, not brands |
| TRAINING | P | events and meetups, self-assessment; "education" in descriptor |
| PERF-FEE | - | |

Other retail media networks with dedicated pages, outside the checklist: Instacart, Target Roundel, Kroger KPM, Ulta UB Media, Chewy.

## Sources (third-party)

- Ad Age MAOY 2026: https://www.mediapost.com/publications/article/392831/None, https://acadia.io/acadia-2026-ad-age-media-agency-of-the-year
- Amazon Ads Partner Awards 2025: https://advertising.amazon.com/library/news/unboxed-2025-partner-awards-winners, https://advertising.amazon.com/library/case-studies/acadia-bodi
- Founding / Bobsled: https://www.mediapost.com/publications/article/368598/, https://www.marketingdive.com/press-release/20220303-acadia-acquires-amazon-and-instacart-pioneer-bobsled-marketing-agency-add, https://lbbonline.com/news/acadia-acquires-amazon-and-instacart-pioneer-bobsled-marketing
- CRUSH: https://www.adexchanger.com/commerce/acadia-acquires-crush-merging-two-retail-media-and-marketplace-agencies/, https://www.emarketer.com/content/acadia-acquires-crush--targeting-amazon-first-brands-strengthen-retail-media-dominance
- Rebates: https://digiday.com/media-buying/one-media-agency-gets-vocal-against-principal-media-and-hopes-others-will-too, https://www.adexchanger.com/adexchanger-talks/crusading-against-principal-based-buying/
- Clutch: https://clutch.co/profile/acadia-0
