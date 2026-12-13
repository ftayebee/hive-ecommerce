<script setup lang="ts">
import { site } from '~/data/site'

/**
 * Hero: centred headline over the WebGL hive (rendered by the fixed stage).
 * Floating status cards drift with the pointer; a baked SVG honeycomb stands in
 * until WebGL boots (and stays when WebGL is unavailable).
 */
const root = ref<HTMLElement | null>(null)
let raf = 0
function onMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const el = root.value
    if (!el) return
    el.style.setProperty('--mx', String((e.clientX / innerWidth - 0.5) * 2))
    el.style.setProperty('--my', String((e.clientY / innerHeight - 0.5) * 2))
  })
}
onMounted(() => addEventListener('pointermove', onMove, { passive: true }))
onBeforeUnmount(() => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) })

const cards = [
  { k: 'listing', pos: 'left-[3%] top-[8%] max-sm:hidden lg:left-[9%]', depth: 14, fd: '0s', title: 'Listing optimised', sub: 'Amazon US', icon: 'check' },
  { k: 'order', pos: 'right-1/2 top-[6%] max-sm:translate-x-1/2 sm:right-[3%] sm:top-[2%] lg:right-[10%]', depth: 22, fd: '-2s', title: 'New order', sub: 'Walmart Marketplace', icon: 'bell' },
  { k: 'ads', pos: 'left-[14%] top-[48%] hidden md:flex', depth: 30, fd: '-4s', title: 'Bids tuned to margin', sub: 'Sponsored Products', icon: 'spark' },
  { k: 'stock', pos: 'right-[12%] top-[52%] hidden md:flex', depth: 26, fd: '-1s', title: 'Stock synced', sub: 'Every channel', icon: 'box' },
  { k: 'log', pos: 'left-1/2 top-[30%] -translate-x-1/2 hidden lg:flex', depth: 10, fd: '-3s', title: 'Weekly action log', sub: 'Updated today', icon: 'log' },
]
</script>

<template>
  <section ref="root" data-hero data-stage="hxHero" data-index="Home" class="relative flex min-h-[100svh] flex-col items-center px-5 pt-[clamp(7.5rem,15vh,10rem)] text-center" aria-labelledby="hero-h">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[78svh] bg-[radial-gradient(52%_58%_at_50%_34%,var(--color-cream)_38%,rgb(247_248_242/.7)_62%,transparent_100%)]" aria-hidden="true" />
    <p data-reveal style="--d:.05s" class="relative hx-eyebrow hx-eyebrow-dot rounded-full max-sm:text-[.62rem] max-sm:tracking-[.1em] bg-white/70 px-4 py-2 shadow-[0_0_0_1px_rgb(19_37_58/.07)] backdrop-blur">Amazon · Walmart · Global marketplaces</p>
    <HomeHxTitle id="hero-h" tag="h1" text="We Grow Brands on|*Amazon, Walmart* & Beyond." class="hx-h1 relative mt-7 max-w-[16ch] sm:max-w-none" />
    <p data-reveal style="--d:.45s" class="hx-lede relative mx-auto mt-6 max-w-[46ch]">Strategy, advertising, creative, technology and operations, run as one connected growth system.</p>
    <div data-reveal style="--d:.6s" class="relative mt-9 flex flex-wrap justify-center gap-3">
      <HomeHxBtn to="/growth-audit/" size="lg">Get a free growth audit</HomeHxBtn>
      <HomeHxBtn to="/services/" variant="secondary" size="lg" :arrow="false">Explore services</HomeHxBtn>
    </div>

    <!-- Hive area: WebGL renders behind; cards float above -->
    <div class="relative mt-6 w-full max-w-[1320px] flex-1 min-h-[clamp(240px,40vh,440px)]" aria-hidden="true">
      <div class="hive-poster pointer-events-none absolute inset-x-0 -bottom-10 top-[10%] [perspective:900px]">
        <svg class="absolute inset-0 size-full origin-bottom [transform:rotateX(58deg)] [mask-image:radial-gradient(60%_70%_at_50%_70%,#000_30%,transparent_75%)]">
          <defs>
            <pattern id="hexp" width="34.64" height="60" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
              <path d="M17.32 0 34.64 10v20L17.32 40 0 30V10zM17.32 40v20" fill="#fff" stroke="#13253A" stroke-opacity=".09" stroke-width="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexp)" />
        </svg>
      </div>
      <div
        v-for="c in cards" :key="c.k" class="absolute" :class="c.pos"
        :style="{ transform: `translate3d(calc(var(--mx,0) * ${c.depth}px), calc(var(--my,0) * ${c.depth * 0.6}px), 0)`, transition: 'transform .9s cubic-bezier(.16,1,.3,1)' }"
      >
        <div data-reveal :style="{ '--d': `${0.8 + cards.indexOf(c) * 0.12}s` }">
          <div class="hx-glass hx-float flex items-center gap-3 whitespace-nowrap py-2.5 pl-2.5 pr-4 text-left" :style="{ '--fd': c.fd }">
            <span class="relative grid size-9 shrink-0 place-items-center rounded-xl" :class="c.icon === 'bell' ? 'bg-navy text-white' : 'bg-chloro/15 text-leaf'">
              <svg v-if="c.icon === 'check'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              <svg v-else-if="c.icon === 'bell'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10 20a2 2 0 0 0 4 0" /></svg>
              <svg v-else-if="c.icon === 'spark'" width="20" height="14" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20 10 13l7 4 9-10 6 4 6-8" /></svg>
              <svg v-else-if="c.icon === 'box'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8" /></svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h8M4 6h.01M4 12h.01M4 18h.01" /></svg>
              <span v-if="c.icon === 'bell'" class="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-chloro"><span class="absolute inset-0 rounded-full bg-chloro [animation:hx-ping_1.8s_ease-out_infinite]" /></span>
            </span>
            <span>
              <span class="block text-[.86rem] font-semibold leading-tight text-navy">{{ c.title }}</span>
              <span class="block text-[.75rem] leading-tight text-slate">{{ c.sub }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="relative z-10 flex w-full max-w-[1240px] flex-col items-center gap-4 pb-7 pt-4 md:flex-row md:justify-between">
      <p class="text-[.78rem] font-medium tracking-[.14em] text-slate uppercase" aria-hidden="true"><span class="hidden lg:inline">Move to stir the hive · Click to send a growth wave</span><span class="lg:hidden">Scroll to explore</span></p>
      <ul class="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[.9rem] font-semibold text-navy/55" aria-label="Platforms we work on">
        <li v-for="p in site.platforms" :key="p">{{ p }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hive-poster { transition: opacity 1.4s ease; }
html.has-stage .hive-poster { opacity: 0; }
</style>
