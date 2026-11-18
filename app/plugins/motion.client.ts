import type Lenis from 'lenis'

/**
 * Global motion system
 *  - IntersectionObserver-driven reveals for [data-reveal] and .split-ready elements (tiny, eager)
 *  - Lenis smooth scrolling + GSAP ScrollTrigger sync, loaded lazily after first paint
 * Content is visible without JS; `.js-motion` (set in <head>) enables the hidden initial state.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ;(window as any).__hiveMotion = true

  // ── Reveal observer ──────────────────────────────────────────
  // Revealed elements get a `data-in` attribute (not a class) so Vue's class
  // patching and hydration never conflict with it. Observation starts only
  // after hydration (app:mounted).
  let hydrated = false
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.setAttribute('data-in', '')
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  const SEL = '[data-reveal]:not([data-in]), .split-ready:not([data-in])'
  const scan = () => {
    if (!hydrated) return
    if (reduced) {
      document.querySelectorAll(SEL).forEach(el => el.setAttribute('data-in', ''))
      return
    }
    document.querySelectorAll(SEL).forEach(el => io.observe(el))
  }

  // Catch elements rendered after navigation (filters, async sections, v-if)
  let pending = 0
  const mo = new MutationObserver(() => {
    cancelAnimationFrame(pending)
    pending = requestAnimationFrame(scan)
  })

  // ── Smooth scroll (lazy) ─────────────────────────────────────
  let lenis: Lenis | null = null
  let refresh: () => void = () => {}
  const startSmooth = async () => {
    if (reduced || lenis) return
    const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([import('lenis'), loadGsap()])
    lenis = new LenisCtor({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(time => lenis?.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    refresh = () => ScrollTrigger.refresh()
  }

  nuxtApp.hook('app:mounted', () => {
    hydrated = true
    mo.observe(document.body, { childList: true, subtree: true })
    requestAnimationFrame(scan)
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 1200))
    idle(startSmooth)
  })
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => {
      scan()
      refresh()
    })
  })
  nuxtApp.hook('page:transition:finish', () => {
    if (!location.hash) lenis?.scrollTo(0, { immediate: true })
  })

  root.classList.toggle('reduced-motion', reduced)

  return {
    provide: {
      lenis: {
        get instance() { return lenis },
        scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number }) => {
          if (lenis) return lenis.scrollTo(target as any, { offset: opts?.offset ?? -90 })
          if (typeof target === 'number') return window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
          const el = typeof target === 'string' ? document.querySelector(target) : target
          el?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' })
        },
        stop: () => lenis?.stop(),
        start: () => lenis?.start(),
        rescan: scan,
      },
    },
  }
})
