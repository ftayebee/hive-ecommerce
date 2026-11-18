/**
 * Central business information.
 * ────────────────────────────────────────────────────────────────────────────
 * Every value marked `null` is REQUIRED BUSINESS INPUT. Components hide the
 * related UI (or show a clearly-labelled placeholder in development) until a
 * real value is supplied. Never put invented data here.
 */
export const site = {
  name: 'Hive Ecommerce',
  legalName: null as string | null, // e.g. 'Hive Ecommerce LLC' — REQUIRED for Terms/Privacy
  url: 'https://hiveecommerce.com',
  tagline: 'Built to Scale. Engineered for eCommerce Growth.',
  description:
    'Hive Ecommerce helps brands grow on Amazon, Walmart and global marketplaces by running strategy, advertising, creative and operations as one connected system.',

  contact: {
    email: null as string | null, // e.g. 'hello@hiveecommerce.com'
    phone: null as string | null, // E.164, e.g. '+1 555 000 0000'
    whatsapp: null as string | null, // digits only, international format, e.g. '15550000000'
    bookingUrl: null as string | null, // Cal.com / Calendly link
    address: null as null | { street: string; city: string; region?: string; postalCode: string; country: string },
    hours: 'We work across US, UK, EU and Australian business hours.', // confirm
    responseTime: 'We reply to every inquiry within one business day.', // confirm SLA
  },

  social: {
    linkedin: null as string | null,
    youtube: null as string | null,
    instagram: null as string | null,
    x: null as string | null,
  },

  /** Markets served — descriptive, not a claim of clients in each market. */
  markets: ['United States', 'United Kingdom', 'Canada', 'European Union', 'Australia', 'Middle East'],

  /** Marketplaces & platforms Hive works on (text wordmarks only — no logos without usage rights). */
  platforms: ['Amazon', 'Walmart', 'Shopify', 'TikTok Shop', 'eBay', 'Etsy', 'WooCommerce'],

  /**
   * Verified metrics. Leave empty until each figure is supplied WITH a source.
   * Example: { value: 120, suffix: '+', label: 'Brands supported', source: 'Internal CRM, Oct 2026' }
   */
  metrics: [] as { value: number; prefix?: string; suffix?: string; decimals?: number; label: string; source: string }[],

  /** Approved testimonials only (with written permission). Leave empty to hide the section. */
  testimonials: [] as { quote: string; name: string; role: string; company: string; source?: string }[],

  /** Real team members (with consent). Leave empty to show capability roles instead. */
  team: [] as { name: string; role: string; photo?: string; linkedin?: string }[],

  /** Verified partnerships/certifications with a public verification URL. */
  credentials: [] as { name: string; verifyUrl: string }[],
} as const

export type Site = typeof site
