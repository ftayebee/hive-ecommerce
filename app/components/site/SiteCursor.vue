<script setup lang="ts">
/**
 * Pollen cursor (fine pointers only): a hexagonal grain plus a lagging ring.
 * Elements with `data-cursor="View"` turn the ring into a labelled cell.
 */
const on = ref(false)
const grain = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)
const label = ref('')
const hot = ref(false)
onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  on.value = true
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0
  const move = (e: PointerEvent) => {
    x = e.clientX; y = e.clientY
    const t = (e.target as HTMLElement | null)?.closest?.('[data-cursor],a,button,input,textarea,select,label') as HTMLElement | null
    label.value = t?.dataset.cursor ?? ''
    hot.value = !!t
  }
  const loop = () => {
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16
    if (grain.value) grain.value.style.transform = `translate3d(${x}px,${y}px,0)`
    if (ring.value) ring.value.style.transform = `translate3d(${rx}px,${ry}px,0)`
    raf = requestAnimationFrame(loop)
  }
  addEventListener('pointermove', move, { passive: true })
  raf = requestAnimationFrame(loop)
  onBeforeUnmount(() => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) })
})
</script>

<template>
  <div v-if="on" aria-hidden="true" class="pointer-events-none fixed left-0 top-0 z-[80] mix-blend-difference">
    <div ref="grain" class="absolute"><span class="hexclip block size-2 -translate-x-1/2 -translate-y-1/2 bg-chloro transition-transform" :class="label && 'scale-0'" /></div>
    <div ref="ring" class="absolute">
      <span
        class="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-500 ease-(--ease-organic)"
        :class="label ? 'size-24 border-transparent bg-bone text-ink' : hot ? 'size-14 border-bone/80' : 'size-9 border-bone/40'"
      ><span v-if="label" class="kicker text-[.68rem]">{{ label }}</span></span>
    </div>
  </div>
</template>
