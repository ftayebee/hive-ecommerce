<script setup lang="ts">
import { industryList as list } from '~/data/catalog'
const scroller = ref<HTMLElement | null>(null)

// Drag-to-scroll on desktop (native swipe on touch)
let down = false, startX = 0, startLeft = 0, moved = false
const onDown = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || !scroller.value) return
  down = true; moved = false; startX = e.clientX; startLeft = scroller.value.scrollLeft
}
const onMove = (e: PointerEvent) => {
  if (!down || !scroller.value) return
  const dx = e.clientX - startX
  if (Math.abs(dx) > 4) moved = true
  scroller.value.scrollLeft = startLeft - dx
}
const onUp = () => { down = false }
const onClickCapture = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
const by = (dir: number) => scroller.value?.scrollBy({ left: dir * 380, behavior: 'smooth' })
</script>

<template>
  <section class="section-y overflow-hidden bg-paper-100" aria-labelledby="ind-title">
    <div class="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <p data-reveal class="eyebrow mb-6 text-signal-700">Industries we serve</p>
        <UiSplitText id="ind-title" tag="h2" text="Category knowledge|that *matters.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
      </div>
      <div class="flex gap-2">
        <button type="button" class="grid size-12 place-items-center rounded-full border border-ink-900 transition-colors hover:bg-ink-900 hover:text-paper-100" aria-label="Scroll industries left" @click="by(-1)"><UiIcon name="arrow-right" class="rotate-180" :size="20" /></button>
        <button type="button" class="grid size-12 place-items-center rounded-full bg-ink-900 text-paper-100 transition-colors hover:bg-ink-800" aria-label="Scroll industries right" @click="by(1)"><UiIcon name="arrow-right" :size="20" /></button>
      </div>
    </div>
    <div
      ref="scroller"
      class="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-(--gutter) pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:cursor-grab"
      data-cursor="Drag"
      @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointerleave="onUp" @click.capture="onClickCapture"
    >
      <NuxtLink
        v-for="(ind, i) in list" :key="ind.slug" :to="`/industries/${ind.slug}/`" draggable="false"
        class="group relative flex h-[420px] w-[min(82vw,360px)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-lg p-7 transition-colors duration-500"
        :class="i % 3 === 1 ? 'on-dark bg-ink-900 text-paper-100' : 'bg-paper-200 hover:bg-paper-300'"
      >
        <div class="flex items-start justify-between">
          <span class="eyebrow" :class="i % 3 === 1 ? 'text-mute-300' : 'text-mute-500'">0{{ i + 1 }}</span>
          <UiHexTile :icon="ind.icon" :tone="i % 3 === 1 ? 'signal' : 'ink'" size="lg" class="transition-transform duration-700 ease-(--ease-out-expo) group-hover:rotate-[30deg]" />
        </div>
        <div>
          <h3 class="text-[1.85rem] font-medium leading-[1.05] tracking-[-.035em]">{{ ind.title }}</h3>
          <p class="mt-3" :class="i % 3 === 1 ? 'text-mute-300' : 'text-mute-500'">{{ ind.short }}</p>
          <span class="mt-6 inline-flex items-center gap-2 font-medium" :class="i % 3 === 1 ? 'text-signal-400' : 'text-signal-700'">Learn more <UiIcon name="arrow-right" :size="16" class="transition-transform group-hover:translate-x-1" /></span>
        </div>
      </NuxtLink>
      <div class="w-px shrink-0" aria-hidden="true" />
    </div>
  </section>
</template>
