interface Crumb { name: string; path: string }

interface PageSeoOptions {
  title: string
  description: string
  /** path with trailing slash, e.g. `/about/` */
  path: string
  /** Override the full <title> (otherwise `${title}` is used verbatim) */
  ogImage?: string
  type?: 'website' | 'article'
  noindex?: boolean
  breadcrumbs?: Crumb[]
}

/**
 * One call per page: <title>, meta description, canonical, Open Graph, Twitter,
 * robots and BreadcrumbList structured data.
 */
export function usePageSeo(o: PageSeoOptions) {
  const { public: { siteUrl } } = useRuntimeConfig()
  const base = String(siteUrl).replace(/\/$/, '')
  const url = `${base}${o.path}`
  const image = o.ogImage ?? `${base}/og-default.png`

  useHead({
    title: o.title,
    link: [{ rel: 'canonical', href: url }],
    meta: o.noindex ? [{ name: 'robots', content: 'noindex, follow' }] : [],
  })

  useSeoMeta({
    description: o.description,
    ogTitle: o.title,
    ogDescription: o.description,
    ogUrl: url,
    ogType: o.type ?? 'website',
    ogSiteName: 'Hive Ecommerce',
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Hive Ecommerce',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: o.title,
    twitterDescription: o.description,
    twitterImage: image,
  })

  if (o.breadcrumbs?.length) {
    useSchemaOrg([
      defineBreadcrumb({
        itemListElement: [{ name: 'Home', item: '/' }, ...o.breadcrumbs.map(c => ({ name: c.name, item: c.path }))],
      }),
    ])
  }
}
