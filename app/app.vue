<script setup lang="ts">
import { site } from '~/data/site'

useHead({
  // Append the brand only when it keeps the title within ~65 characters.
  titleTemplate: (t?: string) => {
    if (!t) return 'Hive Ecommerce'
    const base = t.replace(/\s*\|\s*Hive Ecommerce$/, '')
    if (t.includes('Hive Ecommerce') && t.length <= 65) return t
    return `${base} | Hive Ecommerce`.length <= 65 ? `${base} | Hive Ecommerce` : base
  },
  script: [{
    key: 'motion-flag', tagPosition: 'head',
    innerHTML: "(function(d){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__hiveMotion){d.classList.remove('js-motion')}},4000)}}catch(e){}})(document.documentElement)",
  }],
})
useSchemaOrg([
  defineOrganization({ name: site.name, description: site.description, ...(site.contact.email ? { email: site.contact.email } : {}), sameAs: Object.values(site.social).filter(Boolean) as string[] }),
  defineWebSite({ name: site.name, description: site.description }),
])

/* ── Membrane page transition ──────────────────────────────────────────────
   An ink cell grows from the last click point, covers the page, the route swaps,
   then the cell recedes. CSS clip-path only (no layout cost); skipped for reduced motion. */
const wipe = ref<HTMLElement | null>(null)
let ox = 50, oy = 50
if (import.meta.client) addEventListener('pointerdown', (e: PointerEvent) => { ox = (e.clientX / innerWidth) * 100; oy = (e.clientY / innerHeight) * 100 }, { capture: true, passive: true })
const reduced = () => import.meta.client && matchMedia('(prefers-reduced-motion: reduce)').matches
const { $smooth } = useNuxtApp()
const ms = 620
const transition = {
  name: 'membrane',
  mode: 'out-in' as const,
  css: false,
  onLeave(_el: Element, done: () => void) {
    const w = wipe.value
    if (!w || reduced()) return done()
    w.style.transition = 'none'
    w.style.clipPath = `circle(0% at ${ox}% ${oy}%)`
    w.getBoundingClientRect()
    w.style.transition = `clip-path ${ms}ms cubic-bezier(.83,0,.17,1)`
    w.style.clipPath = `circle(150% at ${ox}% ${oy}%)`
    setTimeout(done, ms)
  },
  onEnter(_el: Element, done: () => void) {
    $smooth?.top()
    const w = wipe.value
    if (!w || reduced()) return done()
    requestAnimationFrame(() => {
      w.style.transition = `clip-path ${ms + 120}ms cubic-bezier(.83,0,.17,1)`
      w.style.clipPath = `circle(0% at 50% 120%)`
      setTimeout(done, ms + 120)
    })
  },
}
</script>

<template>
  <NuxtLayout>
    <NuxtPage :transition="transition" />
  </NuxtLayout>
  <div ref="wipe" aria-hidden="true" class="pointer-events-none fixed inset-0 z-[90] bg-ink [clip-path:circle(0%_at_50%_50%)]">
    <div class="absolute inset-0 grid place-items-center">
      <svg width="44" height="50" viewBox="0 0 22 25" class="text-chloro"><path d="M11 1.2 20.5 6.6v11.8L11 23.8 1.5 18.4V6.6z" fill="none" stroke="currentColor" stroke-width="1.6" /><path d="M11 8 15.3 10.5v5L11 18l-4.3-2.5v-5z" fill="currentColor" /></svg>
    </div>
  </div>
</template>
