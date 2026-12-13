<script setup lang="ts">
/**
 * The idea (dark panel): a statement whose words light up as you scroll,
 * then the "equation" of what Hive connects. The hive glows behind it.
 */
const lineA = 'Your brand already sells in many places.'
const lineB = 'We run them as one system.'
const words = [...lineA.split(' ').map(w => ({ w, accent: false })), ...lineB.split(' ').map(w => ({ w, accent: true }))]
const lit = ref(0)
const box = ref<HTMLElement | null>(null)
let raf = 0
function onScroll() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const el = box.value
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.35)
    lit.value = Math.round(Math.min(1, Math.max(0, p)) * words.length)
  })
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lit.value = words.length; return }
  onScroll(); addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => removeEventListener('scroll', onScroll))

const parts = ['Listings', 'Advertising', 'Creative', 'Inventory', 'Data']
</script>

<template>
  <section data-stage="hxIdea" data-index="The idea" class="hx-panel overflow-hidden" aria-labelledby="idea-h">
    <div class="mx-auto max-w-[1240px] px-6 pb-[clamp(14rem,30vw,22rem)] pt-[clamp(5rem,10vw,9rem)] sm:px-10">
      <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>The idea</p>
      <h2 id="idea-h" ref="box" class="hx-scrub hx-h2 mt-8 max-w-[18ch] text-[clamp(2.3rem,5.6vw,5.4rem)]!" :aria-label="`${lineA} ${lineB}`">
        <template v-for="(w, i) in words" :key="i">
          <br v-if="i === lineA.split(' ').length" aria-hidden="true">
          <span class="sw" :class="w.accent ? 'text-chloro' : ''" :data-on="i < lit ? '' : undefined" aria-hidden="true">{{ w.w }}</span>{{ ' ' }}
        </template>
      </h2>

      <div class="mt-16 flex flex-wrap items-center gap-x-3 gap-y-4" data-reveal>
        <template v-for="(p, i) in parts" :key="p">
          <span class="hx-chip text-[1rem]!">{{ p }}</span>
          <span v-if="i < parts.length - 1" class="text-xl font-light text-chloro" aria-hidden="true">+</span>
        </template>
        <span class="mx-1 text-xl font-light text-chloro" aria-hidden="true">=</span>
        <span class="inline-flex items-center gap-2 rounded-full bg-chloro px-5 py-2.5 text-[1rem] font-semibold text-[#0E1B12]">
          <svg width="16" height="18" viewBox="0 0 22 25" aria-hidden="true"><path d="M11 1.2 20.5 6.6v11.8L11 23.8 1.5 18.4V6.6z" fill="none" stroke="currentColor" stroke-width="2.4" /><path d="M11 8 15.3 10.5v5L11 18l-4.3-2.5v-5z" fill="currentColor" /></svg>
          One growth system
        </span>
      </div>
      <p class="hx-lede mt-8 max-w-[52ch]" data-reveal>Ads feed rank, rank feeds content, content feeds conversion, and stock keeps it all alive. One team plans them together, so every change pushes the same way.</p>
    </div>
  </section>
</template>
