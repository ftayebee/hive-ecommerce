<script setup lang="ts">
import { processSteps } from '~/data/process'

/** Lifecycle: a kinetic word strip driven by scroll + a five-phase cycle. */
const strip = ref<HTMLElement | null>(null)
const section = ref<HTMLElement | null>(null)
const active = ref(0)
function onScroll() {
  const s = section.value
  if (!s) return
  const r = s.getBoundingClientRect()
  const p = Math.min(1, Math.max(0, 1 - (r.bottom) / (innerHeight + r.height)))
  if (strip.value) strip.value.style.transform = `translate3d(${(0.1 - p) * 70}%,0,0)`
  active.value = Math.min(processSteps.length - 1, Math.max(0, Math.floor(((innerHeight * 0.5 - r.top) / r.height) * processSteps.length * 1.15)))
}
onMounted(() => { onScroll(); addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <section ref="section" data-stage="process" data-index="Lifecycle" class="sy relative overflow-hidden" aria-labelledby="proc-h">
    <div class="wrap">
      <p class="kicker mb-6" data-reveal>05 / How we work</p>
      <h2 id="proc-h" class="sr-only">Discover, strategize, execute, optimize, scale</h2>
    </div>
    <div ref="strip" class="flex gap-[3vw] whitespace-nowrap will-change-transform" aria-hidden="true">
      <template v-for="(s, i) in processSteps" :key="s.n">
        <span class="text-[clamp(3.6rem,11vw,12.5rem)] leading-none" :class="i % 2 ? 'serif text-deep' : 'd-xl text-[clamp(3.6rem,11vw,12.5rem)]!'">{{ s.title }}</span>
        <span v-if="i < processSteps.length - 1" class="self-center text-[clamp(2rem,5vw,5rem)] text-chloro">→</span>
      </template>
    </div>
    <ol class="wrap mt-16 grid gap-px md:grid-cols-5" role="list">
      <li v-for="(s, i) in processSteps" :key="s.n" class="relative border-t-2 pt-6 transition-colors duration-700 md:pr-6" :class="active >= i ? 'border-ink' : 'border-rule'" data-reveal :style="{ '--d': `${i * 0.06}s` }">
        <span class="absolute -top-[7px] left-0 size-3 hexclip transition-colors duration-700" :class="active >= i ? 'bg-chloro' : 'bg-rule'" />
        <p class="meta text-mute">{{ s.n }} · {{ s.verb }}</p>
        <h3 class="d-sm mt-2">{{ s.title }}</h3>
        <p class="mt-3 text-[.98rem] text-mute">{{ s.text }}</p>
        <ul class="mt-4 space-y-1 text-sm">
          <li v-for="o in s.outputs" :key="o" class="flex gap-2"><span class="mt-[.55em] size-1.5 shrink-0 hexclip bg-deep" />{{ o }}</li>
        </ul>
      </li>
    </ol>
  </section>
</template>
