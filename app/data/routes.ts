/**
 * Explicit prerender routes (the crawler also discovers linked pages).
 * Imported by nuxt.config.ts — keep relative imports only (no `~` alias).
 */
import { categories, services, servicePath, categoryPath } from './services'
import { industries } from './industries'
import { work } from './work'

export function buildRoutes(): string[] {
  const routes = [
    '/', '/about/', '/services/', '/industries/', '/work/', '/insights/', '/contact/',
    '/growth-audit/', '/growth-audit/thank-you/', '/privacy-policy/', '/terms/', '/cookie-policy/',
    '/sitemap.xml', '/robots.txt',
  ]
  categories.forEach(c => routes.push(categoryPath(c.slug)))
  services.forEach(s => routes.push(servicePath(s)))
  industries.filter(i => i.approval === 'approved').forEach(i => routes.push(`/industries/${i.slug}/`))
  work.filter(w => w.approval === 'approved').forEach(w => routes.push(`/work/${w.slug}/`))
  return routes
}
