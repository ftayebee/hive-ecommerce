<script setup lang="ts">
import { site } from '~/data/site'
import { categories, services } from '~/data/catalog'

/**
 * Key facts band. Shows ONLY verifiable figures:
 *  - Facts derived from the published offering itself (always true)
 *  - Business metrics from `site.metrics`, each with a mandatory source
 * Counters animate from 0 only after hydration; SSR outputs the real value.
 */
const facts = computed(() => [
  ...site.metrics.map(m => ({ ...m, note: m.source })),
  { value: categories.length, label: 'Connected solution lines', note: 'See all services' },
  { value: services.length, label: 'Specialist services under one plan', note: 'Each with a defined scope' },
  { value: site.platforms.length, label: 'Marketplaces & platforms we work on', note: site.platforms.slice(0, 4).join(', ') + '…' },
  { value: 4, label: 'Stage operating model', note: 'Audit · Architect · Activate · Amplify' },
].slice(0, 4))

const shown = ref<number[]>(facts.value.map(f => f.value))
const root = ref<HTMLElement | null>(null)
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.value) return
  shown.value = facts.value.map(() => 0)
  const io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    io.disconnect()
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400)
      const ease = 1 - Math.pow(1 - p, 4)
      shown.value = facts.value.map(f => Math.round(f.value * ease))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  io.observe(root.value)
})
</script>

<template>
  <section ref="root" class="bg-signal-400 text-ink-900" aria-label="Key facts">
    <div class="container-x grid grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(f, i) in facts" :key="f.label"
        class="border-ink-900/15 py-10 md:py-14"
        :class="[i % 2 === 1 && 'border-l pl-5 md:pl-8', i >= 2 && 'border-t lg:border-t-0', i === 2 && 'lg:border-l lg:pl-8', i > 0 && 'lg:border-l lg:pl-8']"
      >
        <p class="text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-.05em] tabular-nums">
          {{ (f as any).prefix ?? '' }}{{ shown[i] }}{{ (f as any).suffix ?? '' }}
        </p>
        <p class="mt-3 max-w-[22ch] font-medium leading-snug">{{ f.label }}</p>
        <p class="eyebrow mt-2 text-ink-900/75">{{ f.note }}</p>
      </div>
    </div>
  </section>
</template>
