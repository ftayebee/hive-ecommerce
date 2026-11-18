# ZonHack: Website Structure

> Accessed 2026-11-18 · Sources: `sitemap_index.xml`, live DOM inspection of `/`, `/team/`, `/robots.txt`, `/llms.txt`, and agent crawls (see `source-references.md`).

## 1. Platform and stack

| Item | Finding |
|---|---|
| CMS | WordPress (generator meta 7.1.4) with the Elementor page builder |
| Theme | "Awaiken" theme (project post type `awaiken-project`) |
| SEO plugin | Yoast SEO (sitemap index, schema graph: WebPage, ImageObject, BreadcrumbList, WebSite, Organization) |
| Commerce | WooCommerce present (robots rules for add-to-cart; `/quickorder/` order menu) |
| Typeface | Plus Jakarta Sans (Google Fonts, all 18 weights/styles requested) |
| Global colours | Accent `#BFF747` (chartreuse), dark `#1B1B1B`, text `#F5F5F4`, white |
| CDN / security | Cloudflare (email obfuscation, Insights beacon) |
| Tracking | Google Tag Manager, GA4, Google Ads (doubleclick) |
| Localisation | English plus 3 pages in Simplified Chinese (`/zh/`), with hreflang |
| AI crawler file | `/llms.txt` present (lists posts) |

## 2. Content inventory (from sitemaps)

| Sitemap | URLs | Notes |
|---|---|---|
| `page-sitemap.xml` | 48 | Services, about, contact, offers, legal |
| `post-sitemap.xml` | ~470 | Blog at root-level slugs (no `/blog/` prefix) |
| `awaiken-project-sitemap.xml` | 77 | Portfolio items under `/projects/` |
| `case_study-sitemap.xml` | 3 | Index plus 2 case studies |
| `zh-pages-sitemap.xml` | 6 | EN/ZH pairs for 3 pages |
| Not in sitemap | `/team/` | Team archive (20 staff cards); linked from nav |

## 3. URL architecture

Inconsistent. Some services sit under `/services/…`, others at root:

```
/services/amazon-account-management-service/      ← nested
/walmart-account-360/                             ← root
/inspection-service/  /storage-service/           ← root
/global-shipping-and-logistics/  /woocommerce-solutions/  /ai-commerce-ucp/  ← root
/amazon-advertising-management/  AND  /services/amazon-advertising-management-services/  ← two advertising URLs
/{blog-post-slug}/                                ← posts share the root namespace with service pages
/projects/{slug}/   /case-study/{slug}/   /zh/{path}/
```

**Implication for Hive:** use a strict hierarchy (`/services/{category}/{service}/`, `/insights/{slug}/`, `/work/{slug}/`) to keep topical clusters clear.

## 4. Primary navigation (desktop header)

```
Logo | Services ▾ | About Us ▾ | Portfolio ▾ | Blog | Contact us        (no persistent header CTA button)
```

**Services mega-menu (as rendered):**

| Column | Items |
|---|---|
| Featured | Amazon Account 360° · Walmart Account 360° · Accelerator Program · Advertising Solution · Complete Sourcing Management · AI Commerce & Google UCP Readiness |
| One-stop services | Product Research · Product Inspection · Product Photography · Storage Management · Product Shipping · Audit · Trademark Registration · Brand Registry · Product Listing · Listing Restatement · Listing Image Creation & Improvement · A+ Content Design & Improvement · Reclaim Lost Revenue & Reimbursement |
| Other marketplaces | eBay · Etsy · Shopify · WooCommerce |
| Social | TikTok Shop · Instagram Shop · Facebook Shop · LinkedIn Ads |
| Promo tiles | TACoS Crusher Program ("Learn More") · Hire VAs · Quick Order ("Order Now") |

**About Us ▾:** About Us · Team · Testimonials
**Portfolio ▾:** Projects · Proof · Case Studies

## 5. Homepage section sequence (desktop, ~58,800px tall; mobile ~18,700px)

1. Header (transparent, dark)
2. **Hero:** dark concentric-ring background. Rotating typed headline "Start [Selling More / Making Profit / Converting Better] on Every Platform". Circular "LEARN MORE" play badge (video). Subcopy listing marketplaces and services. Partner badge strip. CTA "Get a Free Growth Audit"
3. Marketplace logo marquee (Amazon, Walmart, eBay, Etsy, Shopify, WooCommerce, BigCommerce)
4. About ZonHack: Why Choose / Our Mission / Proven Expertise / Join the Family (tabbed text) with a Contact CTA
5. Our Services: 12 service cards (icon, title, paragraph, link)
6. "Need Something Quick?" → Quick Order CTA
7. Proven Success: counters (11+ years, 100k+ products) plus CTA "Get Free Quote"
8. "Selling More With the Power of AI Tools": ChatGPT, Data Dive, M19, Scale Insights
9. Stay Connected: social follow cards (Facebook, LinkedIn, YouTube)
10. How It Works: 3 steps (Consultation & Strategy → Implementation → Scale & Succeed) plus "Get free consultation" marquee
11. Featured Projects: about 50 project thumbnails in one grid (this is most of the page height)
12. Testimonials: carousel (Clutch rating badge, text and video testimonials, duplicated slides)
13. Key Benefits: 4 numbered items (Personalized, Experienced Team, Data-Driven, Ongoing Support)
14. Seller Resources: 3 latest blog posts
15. "Let's Work Together" CTA → Get In Touch
16. Footer: services in 5 groups, quick links, social icons (Facebook, WhatsApp, Reddit, Telegram, LinkedIn, YouTube, Behance), phone, US + Bangladesh addresses, email, partner badges

## 6. Footer structure

- Services by group: Amazon & Walmart (4) · Other Marketplaces (4) · Social Media (4) · One Stop Solutions (13) · Sourcing (1)
- Quick links: Home, Quick Order, Services, About, Blog, Affiliate Program
- Support: Contact, Privacy Policy, Legal & Compliance
- Contact: US phone, Las Vegas suite address, Rajshahi office address, email
- Badges: "Verified partner", Amazon SPN logo, Walmart Partner logo

## 7. Conversion paths identified

| Path | Mechanism |
|---|---|
| Free Growth Audit | Hero CTA (destination: contact/booking) |
| Free strategy session | Calendly (blog posts, contact page) |
| Quick Order | `/quickorder/`: à-la-carte service menu with checkout (WooCommerce) |
| TACoS Crusher Program | Site-wide banner offer ("Cut TACoS 20% in 60 days") |
| Hire VAs | Staff-augmentation offer |
| Done-for-you FBA business / "$0 start" | Separate funnel pages and a signup page |
| Direct contact | Phone/SMS, WhatsApp, Telegram, email |
| Affiliate | Referral programme (% of client fees) |

## 8. SEO architecture summary

- Yoast schema graph present on all pages, but **no Service schema**. FAQ schema is likely on posts.
- Canonicals set. robots.txt is permissive with a sitemap reference.
- Large programmatic blog clusters: warehouse locations (~50) and private-label products (~70).
- Portfolio pages are thin (title plus 1–2 images, comments enabled), which risks thin-content signals.
- Duplicate or overlapping service intents: two advertising URLs; listing vs restatement vs images.
- Homepage H1 is a typed animation split across spans, so the semantic H1 reads as a jumbled phrase.
