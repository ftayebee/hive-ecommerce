<script setup lang="ts">
import { categories, servicesIn, servicePath, categoryPath } from '~/data/catalog'
import { FORMS } from '~/webgl/forms'

/**
 * Service environments: a native horizontal gallery of the seven solution lines
 * (drag, arrows, keyboard, trackpad; no scroll-jacking). As a panel reaches the
 * centre, the organism morphs into that line's procedural form.
 */
const scroller = ref<HTMLElement | null>(null)
const active = ref(0)
const ctx = useState('stage-ctx', () => ({ form: 0, seed: 0 }))
const setForm = (i: number) => {
  active.value = i
  const slug = categories[i]?.slug as keyof typeof FORMS
  ctx.value = { form: FORMS[slug] ?? 0, seed: i / 7 }
}
let io: IntersectionObserver | null = null
onMounted(() => {
  setForm(0)
  const el = scroller.value
  if (!el) return
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setForm(Number((e.target as HTMLElement).dataset.i)) }), { root: el, rootMargin: '0px -45% 0px -45%' })
  el.querySelectorAll('[data-i]').forEach(p => io!.observe(p))
  // vertical wheel over the gallery scrolls it horizontally (trackpads already do)
  el.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
    const max = el.scrollWidth - el.clientWidth
    if ((e.deltaY > 0 && el.scrollLeft < max - 2) || (e.deltaY < 0 && el.scrollLeft > 2)) { e.preventDefault(); el.scrollLeft += e.deltaY }
  }, { passive: false })
})
onBeforeUnmount(() => { io?.disconnect(); ctx.value = { form: 0, seed: 0 } })

let down = false, sx = 0, sl = 0, moved = false
const onDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || !scroller.value) return; down = true; moved = false; sx = e.clientX; sl = scroller.value.scrollLeft }
const onMove = (e: PointerEvent) => { if (!down || !scroller.value) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; scroller.value.scrollLeft = sl - dx }
const onUp = () => { down = false }
const onClickCapture = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
const go = (dir: number) => {
  const el = scroller.value; if (!el) return
  const panel = el.querySelector<HTMLElement>('[data-i]')
  el.scrollBy({ left: dir * (panel?.offsetWidth ?? 400), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
</script>

<template>
  <section data-stage="services" data-index="Services" class="chapter-ink sy" aria-labelledby="svc-h">
    <div class="wrap flex flex-wrap items-end justify-between gap-6">
      <div>
        <p class="kicker mb-5 text-mute-d">04 / Services</p>
        <UiRise id="svc-h" text="Seven lines of *practice.*" class="d-lg" accent="text-chloro" />
      </div>
      <div class="flex items-center gap-4">
        <p class="meta tabular-nums text-mute-d" aria-live="polite">{{ String(active + 1).padStart(2, '0') }} / 0{{ categories.length }} · {{ categories[active]?.navLabel }}</p>
        <button type="button" class="grid size-12 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--color-rule-d)] hover:bg-bone hover:text-ink" aria-label="Previous solution line" @click="go(-1)"><UiIcon name="arrow" :size="18" class="rotate-180" /></button>
        <button type="button" class="grid size-12 place-items-center rounded-full bg-chloro text-ink" aria-label="Next solution line" @click="go(1)"><UiIcon name="arrow" :size="18" /></button>
      </div>
    </div>
    <ol
      ref="scroller" role="list" tabindex="0" aria-label="Solution lines, scroll horizontally"
      class="mt-14 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-(--gx) pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:cursor-grab"
      data-cursor="Drag" data-lenis-prevent-wheel
      @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointerleave="onUp" @click.capture="onClickCapture"
    >
      <li
        v-for="(c, i) in categories" :key="c.slug" :data-i="i"
        class="group flex min-h-[26rem] w-[min(84vw,540px)] shrink-0 snap-start flex-col justify-between border-l border-rule-d px-7 py-2 transition-opacity duration-500 md:px-10"
        :class="active === i ? 'opacity-100' : 'md:opacity-60'"
      >
        <div>
          <p class="meta tabular-nums text-mute-d">0{{ i + 1 }}</p>
          <h3 class="d-md mt-4 max-w-[12ch]">{{ c.navLabel }}</h3>
          <p class="mt-4 max-w-[38ch] text-mute-d">{{ c.short }}</p>
        </div>
        <div>
          <ul class="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-[.95rem]">
            <li v-for="s in servicesIn(c.slug)" :key="s.slug"><NuxtLink :to="servicePath(s)" class="underline-offset-4 hover:text-chloro hover:underline" draggable="false">{{ s.navLabel || s.title }}</NuxtLink></li>
          </ul>
          <NuxtLink :to="categoryPath(c.slug)" class="mt-8 inline-flex items-center gap-3 font-medium text-chloro" draggable="false">Enter {{ c.navLabel }} <UiIcon name="arrow" :size="18" class="transition-transform group-hover:translate-x-1" /></NuxtLink>
        </div>
      </li>
      <li class="w-[30vw] shrink-0" aria-hidden="true" />
    </ol>
  </section>
</template>
