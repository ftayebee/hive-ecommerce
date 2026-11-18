/**
 * Analytics readiness. Nothing loads unless an ID is configured at build time:
 *   NUXT_PUBLIC_PLAUSIBLE_DOMAIN → Plausible (cookieless)
 *   NUXT_PUBLIC_GA_ID            → Google Analytics 4 (add a consent banner first for UK/EU traffic)
 * Also tracks clicks on any element with `data-track="event_name"` and SPA page views.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const { public: cfg } = useRuntimeConfig()
  const w = window as any
  const ga = String(cfg.gaId || '')
  const plausible = String(cfg.plausibleDomain || '')
  if (!ga && !plausible) return

  const load = (src: string, attrs: Record<string, string> = {}) => {
    const s = document.createElement('script')
    s.src = src
    s.defer = true
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v))
    document.head.appendChild(s)
  }

  if (plausible) {
    w.plausible = w.plausible || function (...a: unknown[]) { (w.plausible.q = w.plausible.q || []).push(a) }
    load('https://plausible.io/js/script.manual.js', { 'data-domain': plausible })
  }
  if (ga) {
    w.dataLayer = w.dataLayer || []
    w.gtag = function () { w.dataLayer.push(arguments) }
    w.gtag('js', new Date())
    w.gtag('config', ga, { send_page_view: false })
    load(`https://www.googletagmanager.com/gtag/js?id=${ga}`)
  }

  const pageview = () => {
    w.plausible?.('pageview')
    w.gtag?.('event', 'page_view', { page_location: location.href, page_title: document.title })
  }
  nuxtApp.hook('page:finish', () => { setTimeout(pageview, 50) })

  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement | null)?.closest?.('[data-track]') as HTMLElement | null
    if (el?.dataset.track) track(el.dataset.track, { label: el.textContent?.trim().slice(0, 60), path: location.pathname })
  }, { passive: true })
})
