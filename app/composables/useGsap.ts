import type { gsap as GsapType } from 'gsap'
import type { ScrollTrigger as STType } from 'gsap/ScrollTrigger'

/** Lazy GSAP + ScrollTrigger (kept out of the critical path). */
let promise: Promise<{ gsap: typeof GsapType; ScrollTrigger: typeof STType }> | null = null
export function loadGsap() {
  if (!promise) {
    promise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger)
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
    })
  }
  return promise
}
