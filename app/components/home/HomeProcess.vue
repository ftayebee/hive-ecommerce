<script setup lang="ts">
import { processSteps } from '~/data/process'

/**
 * Pinned horizontal scroller (desktop ≥1024px, motion allowed).
 * Falls back to a normal vertical stack on mobile / reduced motion.
 */
const section = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const progress = ref(0)
let ctx: { revert: () => void } | null = null
let mm: { revert: () => void } | null = null

onMounted(async () => {
  if (!matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return
  const { gsap } = await loadGsap()
  if (!section.value) return
  const media = gsap.matchMedia()
  mm = media
  media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    ctx = gsap.context(() => {
      const el = track.value!
      const dist = () => el.scrollWidth - el.clientWidth
      gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.value,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: self => (progress.value = self.progress),
        },
      })
    }, section.value!)
    return () => ctx?.revert()
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="section" class="on-dark relative overflow-hidden bg-ink-900 text-paper-100" aria-labelledby="process-title">
    <div class="flex min-h-svh flex-col justify-center py-[clamp(5rem,10vw,8rem)] lg:h-svh lg:py-0">
      <div class="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="eyebrow mb-6 text-signal-400">How we work</p>
          <UiSplitText id="process-title" tag="h2" text="Four stages.|*Zero* guesswork." class="text-h2 [&_.serif-accent]:text-signal-400" />
        </div>
        <div class="hidden w-64 lg:block" aria-hidden="true">
          <div class="flex justify-between eyebrow text-mute-400"><span>Audit</span><span>Amplify</span></div>
          <div class="mt-3 h-px bg-ink-700"><div class="h-px origin-left bg-signal-400" :style="{ transform: `scaleX(${progress})` }" /></div>
        </div>
      </div>

      <div class="mt-14 lg:mt-16 lg:overflow-visible">
        <ol ref="track" class="container-x flex flex-col gap-5 lg:w-max lg:max-w-none lg:flex-row lg:gap-6 lg:pr-[30vw]" role="list">
          <li
            v-for="(s, i) in processSteps" :key="s.n"
            data-reveal :style="{ '--d': `${i * 0.06}s` }"
            class="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-ink-700 bg-ink-800 p-7 md:p-9 lg:h-[56vh] lg:min-h-[420px] lg:w-[min(36vw,520px)]"
          >
            <div class="flex items-start justify-between">
              <span class="text-[clamp(4rem,8vw,7.5rem)] font-medium leading-none tracking-[-.06em] text-ink-700 transition-colors duration-500 group-hover:text-signal-400">{{ s.n }}</span>
              <UiHexTile :icon="s.icon" tone="ink" />
            </div>
            <div class="mt-10">
              <p class="eyebrow text-signal-400">{{ s.kicker }}</p>
              <h3 class="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-.035em]">{{ s.title }}</h3>
              <p class="mt-4 max-w-[42ch] text-mute-300">{{ s.text }}</p>
              <ul class="mt-6 flex flex-wrap gap-2">
                <li v-for="o in s.outputs" :key="o" class="rounded-full border border-ink-700 px-3 py-1 text-sm text-mute-300">{{ o }}</li>
              </ul>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
