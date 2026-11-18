<script setup lang="ts">
/** Brand statement with scroll-scrubbed word highlighting (GSAP loaded lazily). */
const statement = 'Most brands don’t need more vendors. They need one team that connects advertising, listings, creative and operations, and is accountable for profit, not just clicks. That’s how Hive works.'
const words = statement.split(' ')
const root = ref<HTMLElement | null>(null)
let ctx: { revert: () => void } | null = null

onMounted(async () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.value) return
  const { gsap } = await loadGsap()
  if (!root.value) return
  ctx = gsap.context(() => {
    // Muted → ink color sweep (muted state still meets WCAG AA contrast)
    gsap.fromTo('.intro-word', { color: '#7F877F' }, {
      color: '#111713', stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: '.intro-statement', start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
    })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="section-y bg-paper-100" aria-labelledby="intro-title">
    <div class="container-x grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-3">
        <p id="intro-title" class="eyebrow flex items-center gap-3 text-signal-700"><span class="hex-clip h-3 w-2.5 bg-signal-700" />Why Hive exists</p>
      </div>
      <div class="lg:col-span-9">
        <p class="intro-statement text-[clamp(1.75rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-.035em]">
          <template v-for="(w, i) in words" :key="i"><span class="intro-word">{{ w }}</span>{{ ' ' }}</template>
        </p>
        <div class="mt-14 grid gap-8 border-t border-paper-300 pt-10 sm:grid-cols-3">
          <div v-for="(p, i) in [
            { t: 'Connected', d: 'PPC, SEO, creative and operations planned together, around one set of goals.' },
            { t: 'Accountable', d: 'A named strategist owns your plan. You always know who is doing what, and why.' },
            { t: 'Transparent', d: 'Profit-level reporting and a monthly business review, in plain language.' },
          ]" :key="p.t" data-reveal :style="{ '--d': `${i * 0.08}s` }">
            <p class="eyebrow text-mute-500">0{{ i + 1 }}</p>
            <p class="mt-3 text-h3">{{ p.t }}</p>
            <p class="mt-2 text-mute-500">{{ p.d }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
