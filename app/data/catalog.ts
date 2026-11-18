/**
 * Lightweight catalog for client-side UI (menus, cards, search, footer).
 * Generated at build time from the full content in `app/data/services/*`
 * (see `build-catalog.ts`). Do not edit `generated/catalog.json` by hand.
 */
import type { IconName, Service, ServiceCategory } from '../types/content'
import data from './generated/catalog.json'

export type NavService = Pick<Service, 'slug' | 'category' | 'title' | 'navLabel' | 'icon' | 'short' | 'expertise' | 'platforms'>
export type NavCategory = Pick<ServiceCategory, 'slug' | 'title' | 'navLabel' | 'icon' | 'short'>
export type NavIndustry = { slug: string; title: string; icon: IconName; short: string }

export const categories = data.categories as NavCategory[]
export const services = data.services as NavService[]
export const industryList = data.industries as NavIndustry[]

export const servicePath = (s: Pick<Service, 'category' | 'slug'>) => `/services/${s.category}/${s.slug}/`
export const categoryPath = (slug: string) => `/services/${slug}/`
export const getCategory = (slug: string) => categories.find(c => c.slug === slug)
export const getService = (category: string, slug: string) => services.find(s => s.category === category && s.slug === slug)
export const servicesIn = (category: string) => services.filter(s => s.category === category)
export const resolveServices = (refs: string[]) =>
  refs
    .map((r) => {
      const [c, s] = r.split('/')
      return c && s ? getService(c, s) : undefined
    })
    .filter((s): s is NavService => !!s)
