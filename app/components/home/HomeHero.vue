<script setup lang="ts">
import { site } from '~/data/site'

const glReady = ref(false)
const loadGl = ref(false)
onMounted(() => {
  // WebGL never competes with first paint: it loads on the first user interaction,
  // or once the page has fully loaded and the main thread is idle.
  let started = false
  const evts = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'] as const
  const go = () => {
    if (started) return
    started = true
    evts.forEach(e => removeEventListener(e, go))
    loadGl.value = true
  }
  evts.forEach(e => addEventListener(e, go, { passive: true, once: true }))
  const idle = () => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(go, { timeout: 2500 }) : go())
  const later = () => setTimeout(idle, 3500)
  document.readyState === 'complete' ? later() : addEventListener('load', later, { once: true })
})
</script>

<template>
  <section data-hero class="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-900 text-paper-100" aria-labelledby="hero-title">
    <!-- Static poster (SSR, no-JS, reduced-motion and WebGL fallback) -->
    <div aria-hidden="true" class="absolute inset-0 -z-20 transition-opacity duration-[1.6s]" :class="glReady ? 'opacity-0' : 'opacity-100'">
      <div class="hex-texture absolute inset-0 opacity-90" />
      <svg class="absolute right-[-8%] top-1/2 h-[120%] -translate-y-1/2 text-ink-700 md:right-[2%]" viewBox="0 0 600 640" fill="none">
        <g stroke="currentColor">
          <path d="M300 10 570 165v310L300 630 30 475V165z" />
          <path d="M300 110 483 215.5v211L300 532 117 426.5v-211z" />
          <path d="M300 210 396 265.5v111L300 432l-96-55.5v-111z" />
        </g>
        <path d="M300 270 344 295.5v51L300 372l-44-25.5v-51z" fill="#61CE70" />
      </svg>
    </div>
    <div aria-hidden="true" class="absolute inset-0 -z-10">
      <HomeHeroLattice v-if="loadGl" class="transition-opacity duration-[1.6s]" :class="glReady ? 'opacity-100' : 'opacity-0'" @ready="glReady = true" />
    </div>
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(17_23_19/.92)_0%,rgb(17_23_19/.6)_38%,transparent_72%),linear-gradient(0deg,rgb(17_23_19/.95)_0%,transparent_32%)] max-md:bg-[linear-gradient(0deg,rgb(17_23_19/.96)_30%,rgb(17_23_19/.55)_70%,rgb(17_23_19/.3)_100%)]" />

    <div class="container-x relative mt-auto pb-[clamp(2.5rem,7vh,6rem)] pt-[calc(var(--header-h)+3rem)]">
      <p data-reveal class="eyebrow mb-7 flex items-center gap-3 text-signal-400">
        <span class="size-1.5 animate-[pulse-dot_2s_ease-in-out_infinite] rounded-full bg-signal-400" />
        eCommerce growth partner · Amazon · Walmart · Global marketplaces
      </p>
      <UiSplitText
        id="hero-title" tag="h1"
        text="Built to Scale.|*Engineered* for|eCommerce Growth."
        class="text-display-xl max-w-[13ch] [&_.serif-accent]:text-signal-400"
      />
      <div class="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
        <div data-reveal style="--d:.3s" class="flex flex-wrap gap-3 md:col-span-6">
          <UiButton to="/growth-audit/" variant="signal" data-track="cta_click">Get a Free Growth Audit</UiButton>
          <UiButton to="/services/" variant="outline-dark" :icon="false">Explore Our Services</UiButton>
        </div>
        <p class="max-w-[46ch] text-lead text-mute-300 md:col-span-5 md:col-start-8 md:justify-self-end">
          Hive helps brands grow across global marketplaces by running strategy, technology, creative and performance marketing as one connected system.
        </p>
      </div>
    </div>

    <!-- Marketplace ecosystem marquee -->
    <div class="relative border-t border-ink-700 py-5">
      <div class="container-x flex items-center gap-8">
        <p class="eyebrow hidden shrink-0 text-mute-400 md:block">Marketplaces we work on</p>
        <div class="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul class="flex w-max animate-[marquee_38s_linear_infinite] gap-14 pr-14 text-[1.05rem] font-medium tracking-[-.01em] text-mute-300" aria-label="Marketplaces and platforms">
            <li v-for="(p, i) in [...site.platforms, ...site.platforms]" :key="i" :aria-hidden="i >= site.platforms.length" class="flex items-center gap-14">
              {{ p }}<span class="hex-clip h-2.5 w-2 bg-ink-600" aria-hidden="true" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
