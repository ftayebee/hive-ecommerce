<script setup lang="ts">
import { processSteps } from '~/data/process'

/**
 * How we work: a five-step stepper. Advances on its own while in view (paused on
 * hover/focus or after a manual pick); tabs follow the WAI-ARIA tabs pattern.
 */
const active = ref(0)
const progress = ref(0)
const sec = ref<HTMLElement | null>(null)
const tabs = ref<HTMLElement[]>([])
const DURATION = 6000
let visible = false, paused = false, manual = false, last = 0, raf = 0
const pause = (v: boolean) => { paused = v }
function loop(now: number) {
  const dt = last ? now - last : 0
  last = now
  if (visible && !paused && !manual) {
    progress.value += dt / DURATION
    if (progress.value >= 1) { progress.value = 0; active.value = (active.value + 1) % processSteps.length }
  }
  raf = requestAnimationFrame(loop)
}
function pick(i: number, focus = false) {
  active.value = i; progress.value = 1; manual = true
  if (focus) nextTick(() => tabs.value[i]?.focus())
}
function onKey(e: KeyboardEvent) {
  const n = processSteps.length
  if (e.key === 'ArrowRight') { e.preventDefault(); pick((active.value + 1) % n, true) }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); pick((active.value - 1 + n) % n, true) }
  else if (e.key === 'Home') { e.preventDefault(); pick(0, true) }
  else if (e.key === 'End') { e.preventDefault(); pick(n - 1, true) }
}
let io: IntersectionObserver | null = null
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) manual = true
  io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting }, { threshold: 0.35 })
  if (sec.value) io.observe(sec.value)
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(raf) })
const cur = computed(() => processSteps[active.value]!)
</script>

<template>
  <section ref="sec" data-stage="hxLight" data-index="How we work" class="hx-sy" aria-labelledby="proc-h">
    <div class="mx-auto max-w-[1240px] px-6 sm:px-10">
      <div class="max-w-3xl">
        <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>How we work</p>
        <HomeHxTitle id="proc-h" text="From Audit to Scale,|*Without the Guesswork.*" class="hx-h2 mt-6" />
      </div>

      <div class="hx-card mt-14 p-3 sm:p-4" data-reveal @mouseenter="pause(true)" @mouseleave="pause(false)" @focusin="pause(true)" @focusout="pause(false)">
        <div role="tablist" aria-label="Process steps" class="grid grid-cols-5 gap-1.5 rounded-[1.1rem] bg-cream p-1.5" @keydown="onKey">
          <button
            v-for="(s, i) in processSteps" :id="`pt-${i}`" :key="s.n" ref="tabs" type="button" role="tab"
            :aria-selected="active === i" :aria-controls="`pp-${i}`" :tabindex="active === i ? 0 : -1"
            class="relative overflow-hidden rounded-xl px-2 py-3 text-left transition-colors duration-300 sm:px-4 sm:py-4"
            :class="active === i ? 'bg-white shadow-[0_0_0_1px_rgb(19_37_58/.06),0_8px_20px_-14px_rgb(19_37_58/.4)]' : 'hover:bg-white/60'"
            @click="pick(i)"
          >
            <span class="block text-center text-[1rem] font-semibold tabular-nums sm:text-left sm:text-[.75rem]" :class="active >= i ? 'text-leaf' : 'text-slate/70'">{{ s.n }}</span>
            <span class="mt-0.5 hidden truncate text-[1.02rem] font-semibold text-navy sm:block">{{ s.title }}</span>
            <span class="absolute inset-x-0 bottom-0 h-[3px] bg-line/70">
              <span class="block h-full origin-left bg-chloro" :style="{ transform: `scaleX(${i < active ? 1 : i === active ? progress : 0})` }" />
            </span>
          </button>
        </div>

        <div :id="`pp-${active}`" role="tabpanel" :aria-labelledby="`pt-${active}`" class="grid gap-8 p-5 sm:p-8 md:grid-cols-12 md:items-center">
          <Transition mode="out-in" enter-active-class="transition duration-500 ease-(--ease-organic)" enter-from-class="opacity-0 translate-y-3" leave-active-class="transition duration-200" leave-to-class="opacity-0">
            <div :key="cur.n" class="md:col-span-7">
              <p class="text-[.85rem] font-semibold text-slate"><span class="text-leaf">{{ cur.n }}</span> / 0{{ processSteps.length }} · {{ cur.verb }}</p>
              <p class="hx-h2 mt-3 text-[clamp(2rem,3.6vw,3.2rem)]!">{{ cur.title }}</p>
              <p class="hx-lede mt-4 max-w-[48ch]">{{ cur.text }}</p>
              <ul class="mt-6 flex flex-wrap gap-2">
                <li v-for="o in cur.outputs" :key="o" class="hx-chip text-navy"><span class="size-1.5 rounded-full bg-chloro" />{{ o }}</li>
              </ul>
            </div>
          </Transition>
          <div class="relative hidden aspect-square md:col-span-5 md:block" aria-hidden="true">
            <svg viewBox="0 0 200 200" class="size-full">
              <circle cx="100" cy="100" r="78" fill="none" stroke="#E3E6DD" stroke-width="10" />
              <circle cx="100" cy="100" r="78" fill="none" stroke="#61CE70" stroke-width="10" stroke-linecap="round" :stroke-dasharray="`${((active + Math.min(1, progress)) / processSteps.length) * 490} 490`" transform="rotate(-90 100 100)" class="transition-[stroke-dasharray] duration-300" />
              <g v-for="(s, i) in processSteps" :key="s.n" :transform="`rotate(${(i / processSteps.length) * 360 - 90} 100 100)`">
                <circle cx="178" cy="100" r="9" :fill="active >= i ? '#13253A' : '#fff'" stroke="#13253A" stroke-opacity=".15" />
              </g>
              <text x="100" y="96" text-anchor="middle" font-size="30" font-weight="650" fill="#13253A" font-family="Inter Variable, Inter, sans-serif">{{ cur.n }}</text>
              <text x="100" y="120" text-anchor="middle" font-size="8.5" font-weight="600" letter-spacing="1.4" fill="#5B6560" font-family="Inter Variable, Inter, sans-serif">REPEATS QUARTERLY</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
