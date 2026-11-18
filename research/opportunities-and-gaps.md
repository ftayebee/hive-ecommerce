# Opportunities and Gaps for Hive Ecommerce

> Synthesised from all research files · 2026-11-18

## 1. Positioning gaps Hive can own

| # | Gap in ZonHack / category | Hive opportunity | Where it shows on the site |
|---|---|---|---|
| 1 | Claims without evidence (inconsistent years, unverifiable badges, JS-only counters) | **"Evidence-first" agency.** Every number carries a source and date; no badge without a verification link | Metric cards with footnotes; About page "How we verify" |
| 2 | 30+ overlapping à-la-carte services | **7 outcome-led solution lines** plus three engagement models (Audit / Project / Partnership) | Services index, mega-menu |
| 3 | Thin portfolio (images only) and 2 undated case studies | **Work as stories**: brief → approach → services → outcome; case-study template with baseline, timeline and attribution | `/work/`, `/case-studies/` |
| 4 | Hype tone ("hack", "crush") and get-rich offers ($0 start, done-for-you) | **Calm expert operator** voice for established brands | Copy system, brand voice |
| 5 | Guarantees ("20% TACoS in 60 days") that conflict with their own advice | **Transparent expectations**: "what to expect in 30/60/90 days", with no guarantees | Service pages, FAQ |
| 6 | Weak Walmart offer (one page) | **Real Walmart solution hub** (5 services) for Amazon-to-Walmart expanders | `/services/walmart/` |
| 7 | International expansion is implied, not productised | **International Amazon Expansion** service (UK/EU/CA/AU/MX/UAE), with a compliance focus (VAT, EPR, GPSR) | E1 |
| 8 | Reporting promised but never shown | **Show the reporting**: sample dashboard, monthly review structure | Home "Why Hive", F3 |
| 9 | No visible inline contact form, no response SLA | **Two-step Growth Audit funnel**, a response promise and booking on the thank-you page | `/growth-audit/` |
| 10 | 8 MB, template-based site | **Premium, fast, accessible site** as proof of craft | Entire build |
| 11 | No named authors, programmatic blog | **Expert-authored, decision-stage insights** with citations | `/insights/` |
| 12 | Generic "AI tools" section (lists ChatGPT, M19 and similar) | **AI commerce capability** framed honestly: AI-assisted, human-led, plus structured product data for AI shopping surfaces | AI section, G4 |

## 2. Service gaps and validations

| Service area | ZonHack | Hive decision |
|---|---|---|
| Amazon account management, PPC, listings, A+ | Strong | Match, with clearer packaging |
| Account health / reinstatement | Mentioned in blog and testimonials, no dedicated page | **Dedicated page** (high intent, high urgency) |
| Product launch | Folded into the accelerator programme | **Dedicated page** |
| DSP / Amazon Marketing Cloud | Blog only | Include in PPC page if the capability is confirmed |
| Vendor Central | Blog only | Pending capability confirmation |
| Walmart | One "Account 360°" page | **Full hub** |
| TikTok Shop | One page | Include under Expansion |
| Social ads (Facebook, Instagram, LinkedIn) | Offered | **Exclude at launch** (focus) |
| Dedicated specialist / VA | "Hire VAs" | Optional, reframed as "Dedicated Marketplace Specialist" |
| Trademark registration | Offered | Coordinate with attorneys only. Never present legal advice as a service. |
| Storage / warehousing | Offered | Only if Hive has real partners. Otherwise use "Supply Chain & Freight Coordination". |
| Reporting & BI | Absent | **New differentiator** (F3) |
| Integrations & automation | Absent | **New** (G3), if the dev capability is confirmed |
| Industry pages | Absent | **New** `/industries/` for topical relevance |

## 3. SEO opportunity summary

- Don't fight ZonHack's informational volume. Win **commercial and decision intent**: "amazon account management agency", "amazon ppc management services", "walmart marketplace agency", "amazon agency for established brands", "international amazon expansion".
- Build **comparison and evaluation content** that buyers search right before choosing (how to evaluate an agency, in-house vs agency cost).
- Use structured data competitors lack: **Service, BreadcrumbList, FAQPage** and Article with named authors.
- Keep a strict URL hierarchy for topical authority.

## 4. Trust-building plan (no fabrication)

| Asset | Status | Action |
|---|---|---|
| Client logos | None supplied | Do not show. Use "Marketplaces we work on" (text wordmarks) instead. |
| Testimonials | None supplied | Section hidden until approved testimonials exist (CMS toggle) |
| Case studies | None supplied | Template ready, hidden from nav until the first one is published |
| Statistics | None supplied | Placeholder metric cards flagged `Requires business input`, hidden in production |
| Team | None supplied | Team section supports real profiles. Until then, show "capabilities" (roles), not fake people. |
| Certifications / partner status | Unknown | Show only with a verification link (e.g. Amazon SPN listing URL) |
| Process and security | Can be written now | "How we work", least-privilege access policy, NDA availability (confirm) |

## 5. Risks to manage

1. **Look-alike risk:** the suggested palette is close to ZonHack's, so the design system shifts it (see design-system §0).
2. **Domain age:** a new domain has low authority. Plan PR, directories (Clutch, Amazon SPN once eligible) and genuine reviews from day one.
3. **Over-promising services:** only `approved` services render publicly.
4. **WebGL performance:** lazy-load it, provide a poster fallback and degrade on low-power devices.
