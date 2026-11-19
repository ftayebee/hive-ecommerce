import type Lenis from 'lenis'

/**
 * Motion system
 *  - Reveal observer: marks [data-reveal] and .rise elements with [data-in] (after hydration)
 *  - Lenis smooth scroll + GSAP ScrollTrigger, loaded lazily after first paint
 */
export default defineNuxtPlugin((nuxtApp) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  ;(window as any).__hiveMotion = true
  let hydrated = false

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 })
  const SEL = '[data-reveal]:not([data-in]), .rise:not([data-in])'
  const scan = () => {
    if (!hydrated) return
    document.querySelectorAll(SEL).forEach(el => (reduced ? el.setAttribute('data-in', '') : io.observe(el)))
  }
  let pending = 0
  const mo = new MutationObserver(() => { cancelAnimationFrame(pending); pending = requestAnimationFrame(scan) })

  let lenis: Lenis | null = null
  let refresh = () => {}
  const startSmooth = async () => {
    if (reduced || lenis || matchMedia('(pointer: coarse)').matches) return
    const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([import('lenis'), loadGsap()])
    lenis = new LenisCtor({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(time => lenis?.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    refresh = () => ScrollTrigger.refresh()
  }

  nuxtApp.hook('app:mounted', () => {
    hydrated = true
    mo.observe(document.body, { childList: true, subtree: true })
    requestAnimationFrame(scan)
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 1800 }) : setTimeout(cb, 1000))
    idle(startSmooth)
  })
  nuxtApp.hook('page:finish', () => { requestAnimationFrame(() => { scan(); refresh() }) })

  return {
    provide: {
      smooth: {
        to: (target: string | number | HTMLElement, offset = -90) => {
          if (lenis) return lenis.scrollTo(target as any, { offset })
          if (typeof target === 'number') return scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
          const el = typeof target === 'string' ? document.querySelector(target) : target
          el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        },
        top: () => { lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0) },
        stop: () => lenis?.stop(),
        start: () => lenis?.start(),
      },
    },
  }
})
