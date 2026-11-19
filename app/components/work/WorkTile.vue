<script setup lang="ts">
import type { WorkItem } from '~/types/content'
import { workCategoryLabel } from '~/data/work-meta'

/** Portfolio tile with an animated displacement ripple on hover (SVG filter). */
const props = defineProps<{ item: WorkItem; index?: number; ratio?: string }>()
const el = ref<HTMLElement | null>(null)
let raf = 0
function animate(to: number) {
  const root = ((el.value as any)?.$el ?? el.value) as HTMLElement | null
  const disp = root?.querySelector('.wv-disp') as SVGFEDisplacementMapElement | null
  if (!disp || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  cancelAnimationFrame(raf)
  const from = Number(disp.getAttribute('scale') || 0), start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 700), e = 1 - Math.pow(1 - t, 3)
    const v = from + (to - from) * e
    disp.setAttribute('scale', String(to > 0 ? v * (1 + Math.sin(t * Math.PI) * 0.6) : v))
    if (t < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}
</script>

<template>
  <NuxtLink ref="el" :to="`/work/${item.slug}/`" class="group block" data-cursor="View" @mouseenter="animate(28)" @mouseleave="animate(0)" @focus="animate(28)" @blur="animate(0)">
    <div class="relative overflow-hidden" :class="ratio || 'aspect-[4/5]'">
      <div class="size-full transition-transform duration-[1.4s] ease-(--ease-organic) group-hover:scale-[1.035]">
        <WorkVisual :item="item" :variant="index" />
      </div>
      <span v-if="item.kind === 'demo'" class="kicker absolute left-3 top-3 bg-ink px-2 py-1 text-[.62rem] text-chloro">Demo concept</span>
    </div>
    <div class="mt-4 flex items-start justify-between gap-4">
      <div>
        <h3 class="d-sm">{{ item.client }}</h3>
        <p class="mt-1 text-[.95rem] text-mute">{{ item.title }}</p>
      </div>
      <span class="meta mt-1 shrink-0 uppercase text-mute">{{ workCategoryLabel[item.category] }}</span>
    </div>
  </NuxtLink>
</template>
