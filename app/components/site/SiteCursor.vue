<script setup lang="ts">
/**
 * Desktop-only cursor: small dot + trailing ring. Elements can set
 * `data-cursor="View"` (or any short label) to morph the ring into a labelled bubble.
 * Disabled for coarse pointers and reduced motion; native cursor remains visible.
 */
const enabled = ref(false)
const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)
const label = ref('')
const hovering = ref(false)

onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  enabled.value = true
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0
  const move = (e: PointerEvent) => {
    x = e.clientX; y = e.clientY
    const t = (e.target as HTMLElement | null)?.closest?.('[data-cursor], a, button, [role="button"], input, textarea, select') as HTMLElement | null
    label.value = t?.dataset.cursor ?? ''
    hovering.value = !!t
  }
  const loop = () => {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
    if (dot.value) dot.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
    if (ring.value) ring.value.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
    raf = requestAnimationFrame(loop)
  }
  addEventListener('pointermove', move, { passive: true })
  raf = requestAnimationFrame(loop)
  onBeforeUnmount(() => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) })
})
</script>

<template>
  <div v-if="enabled" aria-hidden="true" class="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-normal">
    <div ref="dot" class="absolute -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-signal-400 transition-opacity" :class="label && 'opacity-0'" />
    <div ref="ring" class="absolute">
      <div
        class="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-500 ease-(--ease-out-expo)"
        :class="label
          ? 'size-24 border-transparent bg-signal-400 text-ink-900'
          : hovering ? 'size-12 border-signal-400/70 bg-signal-400/10' : 'size-8 border-mute-400/40'"
      >
        <span v-if="label" class="eyebrow text-[.7rem] font-medium">{{ label }}</span>
      </div>
    </div>
  </div>
</template>
