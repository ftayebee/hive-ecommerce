<script setup lang="ts">
import { stageRef } from '~/composables/useStage'
/** HTML labels pinned to the globe's market pins (projected each frame). */
const cards = ref<{ x: number; y: number; o: number; name: string; mk: string }[]>([])
let off: (() => boolean) | undefined
let tries = 0
function attach() {
  const st = stageRef.get()
  if (!st) { if (tries++ < 60) setTimeout(attach, 250); return }
  off = st.onFrame((s) => {
    const ga = s.cur?.g.a ?? 0
    cards.value = [0, 1, 2, 3, 4, 5].map((i) => {
      const p = s.projectMarket(i)
      return p ? { x: p.x, y: p.y, o: Math.max(0, Math.min(1, (p.facing + 0.1) * 3)) * Math.max(0, (ga - 0.6) / 0.4), name: p.name, mk: p.mk } : { x: 0, y: 0, o: 0, name: '', mk: '' }
    })
  })
}
onMounted(attach)
onBeforeUnmount(() => off?.())
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-10">
    <div
      v-for="(c, i) in cards" :key="i" class="absolute -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-xl bg-white/90 px-3 py-2 shadow-[0_0_0_1px_rgb(19_37_58/.08),0_14px_30px_-16px_rgb(15_18_16/.45)] backdrop-blur transition-opacity duration-300"
      :style="{ left: `${c.x}px`, top: `${c.y}px`, opacity: c.o }"
    >
      <p class="text-[.8rem] font-bold leading-tight">{{ c.name }}</p>
      <p class="text-[.72rem] text-mute">{{ c.mk }}</p>
    </div>
  </div>
</template>
