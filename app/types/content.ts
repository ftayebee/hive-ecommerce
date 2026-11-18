/**
 * Content model for Hive Ecommerce.
 * All service/industry/work content lives in `app/data/*` as typed objects
 * so that editors get autocompletion and build-time validation.
 */

/** Publishing gate. Only `approved` items are rendered publicly and listed in the sitemap. */
export type Approval = 'approved' | 'draft' | 'hidden'

export type IconName =
  | 'amazon' | 'walmart' | 'search' | 'box' | 'palette' | 'globe' | 'gear' | 'code'
  | 'chart' | 'target' | 'rocket' | 'shield' | 'pulse' | 'refund' | 'audit' | 'cart'
  | 'factory' | 'check' | 'layers' | 'camera' | 'video' | 'package' | 'store' | 'tiktok'
  | 'tag' | 'truck' | 'headset' | 'dashboard' | 'user' | 'plug' | 'spark' | 'list'
  | 'lightbulb' | 'flag' | 'compass' | 'clock' | 'lock' | 'message' | 'calendar'

export interface FaqItem {
  q: string
  a: string
}

export interface ProcessStep {
  title: string
  text: string
}

export interface Service {
  slug: string
  /** Category slug, e.g. `amazon` */
  category: string
  approval: Approval
  title: string
  /** Short nav/card label (falls back to title) */
  navLabel?: string
  icon: IconName
  /** One-line outcome used on cards & menus (≤ 90 chars) */
  short: string
  /** Hero intro paragraph (≈ 40–60 words) */
  intro: string
  /** H1 for the landing page (contains primary keyword naturally) */
  h1: string
  /** The problem: heading + 2–3 short paragraphs or pain points */
  problem: { heading: string; points: string[] }
  /** Our solution: heading + paragraph */
  solution: { heading: string; text: string }
  /** What's included: 6–9 items */
  included: { title: string; text: string }[]
  /** Our process: 4 steps */
  process: ProcessStep[]
  /** Deliverables: 4–7 bullets */
  deliverables: string[]
  /** Key benefits: 3–4 */
  benefits: { title: string; text: string }[]
  /** Relevant expertise: platforms/tools/knowledge areas (chips) */
  expertise: string[]
  platforms: string[]
  audience: string[]
  faqs: FaqItem[]
  /** Slugs (category/service) of related services, e.g. `amazon/ppc-management` */
  related: string[]
  cta: string
  seo: { title: string; description: string }
  /** Notes for the business: things that must be confirmed. Never rendered publicly. */
  businessInputs?: string[]
}

export interface ServiceCategory {
  slug: string
  approval: Approval
  title: string
  navLabel: string
  icon: IconName
  /** One-line outcome (menus) */
  short: string
  /** Hub H1 */
  h1: string
  intro: string
  /** Problem framing on the hub page */
  challenges: { title: string; text: string }[]
  /** "Connected system" explainer on hub */
  system: { heading: string; text: string }
  faqs: FaqItem[]
  cta: string
  seo: { title: string; description: string }
}

export interface Industry {
  slug: string
  approval: Approval
  title: string
  icon: IconName
  short: string
  h1: string
  intro: string
  challenges: { title: string; text: string }[]
  /** Category-specific considerations (compliance, seasonality…) */
  nuances: string[]
  /** related service paths `category/service` */
  services: string[]
  faqs: FaqItem[]
  seo: { title: string; description: string }
}

export type WorkCategory =
  | 'listing-images' | 'a-plus-content' | 'brand-stories' | 'storefronts'
  | 'packaging' | 'product-photography' | 'ecommerce-websites'

export interface WorkItem {
  slug: string
  approval: Approval
  /** `demo` = clearly-labelled concept work created for the website; `client` = genuine, authorised project */
  kind: 'demo' | 'client'
  title: string
  client: string
  category: WorkCategory
  year: string
  summary: string
  challenge: string
  approach: string[]
  services: string[]
  /** Visual recipe for generated placeholder art (no third-party imagery) */
  art: { hue: number; motif: 'hex' | 'stack' | 'wave' | 'grid' | 'orbit' | 'bars'; label: string }
  /** Real project images (in /public/work/...). When present they replace the generated art.
   *  Index 0 = cover (4:5 recommended), 1–2 = gallery. Only use assets you are authorised to publish. */
  images?: { src: string; alt: string }[]
  outcome?: string
  seo: { title: string; description: string }
}
