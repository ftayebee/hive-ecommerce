/**
 * Build-time only (imported by nuxt.config.ts): writes a lightweight navigation
 * catalog to `app/data/generated/catalog.json` so that menus, cards and the
 * footer don't ship the full service copy to every page.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { categories, services } from './services'
import { industries } from './industries'

export function writeCatalog() {
  const here = dirname(fileURLToPath(import.meta.url))
  const out = resolve(here, 'generated/catalog.json')
  const data = {
    categories: categories.map(({ slug, title, navLabel, icon, short }) => ({ slug, title, navLabel, icon, short })),
    services: services.map(({ slug, category, title, navLabel, icon, short, expertise, platforms }) => ({ slug, category, title, navLabel, icon, short, expertise, platforms })),
    industries: industries.filter(i => i.approval === 'approved').map(({ slug, title, icon, short }) => ({ slug, title, icon, short })),
  }
  const json = JSON.stringify(data, null, 1)
  mkdirSync(dirname(out), { recursive: true })
  if (!existsSync(out) || readFileSync(out, 'utf8') !== json) writeFileSync(out, json)
}
