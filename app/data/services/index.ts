import type { Service, ServiceCategory } from '../../types/content'
import { categories as allCategories } from '../categories'
import { amazonServices } from './amazon'
import { walmartServices } from './walmart'
import { sourcingServices } from './product-research-sourcing'
import { creativeServices } from './creative'
import { expansionServices } from './marketplace-expansion'
import { operationsServices } from './operations'
import { technologyServices } from './technology'

const allServices: Service[] = [
  ...amazonServices,
  ...walmartServices,
  ...sourcingServices,
  ...creativeServices,
  ...expansionServices,
  ...operationsServices,
  ...technologyServices,
]

/** Approved (public) categories, in display order. */
export const categories: ServiceCategory[] = allCategories.filter(c => c.approval === 'approved')

/** Approved (public) services whose category is also approved. */
export const services: Service[] = allServices.filter(
  s => s.approval === 'approved' && categories.some(c => c.slug === s.category),
)

export const servicePath = (s: Pick<Service, 'category' | 'slug'>) => `/services/${s.category}/${s.slug}/`
export const categoryPath = (slug: string) => `/services/${slug}/`

export const getCategory = (slug: string) => categories.find(c => c.slug === slug)
export const getService = (category: string, slug: string) =>
  services.find(s => s.category === category && s.slug === slug)
export const servicesIn = (category: string) => services.filter(s => s.category === category)

/** Resolve `category/slug` references, silently dropping unpublished ones. */
export const resolveServices = (refs: string[]) =>
  refs
    .map((r) => {
      const [c, s] = r.split('/')
      return c && s ? getService(c, s) : undefined
    })
    .filter((s): s is Service => !!s)
