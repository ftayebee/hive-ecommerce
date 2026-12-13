<script setup lang="ts">
/**
 * Before / after: scattered channels vs one system. Drag the handle (or use the
 * range input, which carries keyboard and screen-reader support).
 */
const pos = ref(50)
const box = ref<HTMLElement | null>(null)
let drag = false
function setFrom(x: number) {
  const r = box.value?.getBoundingClientRect()
  if (!r) return
  pos.value = Math.min(96, Math.max(4, ((x - r.left) / r.width) * 100))
}
const down = (e: PointerEvent) => { drag = true; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); setFrom(e.clientX) }
const move = (e: PointerEvent) => { if (drag) setFrom(e.clientX) }
const up = () => { drag = false }

// Hint: sweep once when first seen
const seen = ref(false)
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !box.value) return
  const io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting || seen.value) return
    seen.value = true; io.disconnect()
    const t0 = performance.now()
    const tick = (now: number) => {
      if (drag) return
      const t = Math.min(1, (now - t0) / 1800)
      pos.value = 50 + Math.sin(t * Math.PI * 2) * 22 * (1 - t)
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.5 })
  io.observe(box.value)
})

const before = [
  { t: 'Seller Central', x: 8, y: 14, r: -6 }, { t: 'Walmart Seller Center', x: 46, y: 9, r: 4 },
  { t: 'Spreadsheets', x: 18, y: 42, r: 5 }, { t: 'Agency emails', x: 58, y: 36, r: -4 },
  { t: 'Freelance PPC', x: 6, y: 70, r: 3 }, { t: 'Screenshot reports', x: 40, y: 64, r: -7 },
  { t: 'Separate creative', x: 66, y: 76, r: 6 }, { t: 'Stock in a notebook', x: 26, y: 86, r: -3 },
]
const nav = ['Plan', 'Channels', 'Advertising', 'Listings', 'Inventory', 'Reports']
</script>

<template>
  <section data-stage="hxLight" data-index="Before / after" class="hx-sy" aria-labelledby="cmp-h">
    <div class="mx-auto max-w-[1240px] px-6 sm:px-10">
      <div class="grid gap-6 md:grid-cols-12 md:items-end">
        <div class="md:col-span-7">
          <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Before / after</p>
          <HomeHxTitle id="cmp-h" text="From Scattered Channels|to *One System.*" class="hx-h2 mt-6" />
        </div>
        <p class="hx-lede md:col-span-5" data-reveal>Most brands we meet run each marketplace, tool and vendor on its own. We bring them under one plan, one team and one report.</p>
      </div>

      <div
        ref="box" class="relative mt-14 aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[28px] shadow-[0_0_0_1px_rgb(19_37_58/.08),0_40px_80px_-40px_rgb(19_37_58/.35)] sm:aspect-[16/10] lg:aspect-[16/8]"
        data-reveal data-no-shock data-cursor="Drag" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up"
      >
        <!-- AFTER (base layer) -->
        <div class="absolute inset-0 bg-[#EEF3EC] p-4 sm:p-6" aria-hidden="true">
          <div class="flex size-full overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgb(19_37_58/.06)]">
            <div class="hidden w-48 shrink-0 flex-col gap-1 border-r border-line p-4 sm:flex">
              <div class="mb-4 flex items-center gap-2 text-[.95rem] font-bold text-navy">
                <svg width="16" height="18" viewBox="0 0 22 25"><path d="M11 1.2 20.5 6.6v11.8L11 23.8 1.5 18.4V6.6z" fill="none" stroke="currentColor" stroke-width="2" /><path d="M11 8 15.3 10.5v5L11 18l-4.3-2.5v-5z" fill="#61CE70" /></svg>hive
              </div>
              <span v-for="(n, i) in nav" :key="n" class="rounded-lg px-3 py-2 text-[.85rem] font-medium" :class="i === 0 ? 'bg-chloro/15 text-leaf' : 'text-slate'">{{ n }}</span>
            </div>
            <div class="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-6">
              <div class="flex items-center justify-between">
                <p class="text-[1.05rem] font-semibold text-navy">Growth plan · this quarter</p>
                <span class="rounded-full bg-chloro/15 px-3 py-1 text-[.72rem] font-semibold text-leaf">All channels connected</span>
              </div>
              <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div v-for="c in ['Amazon', 'Walmart', 'Shopify', 'TikTok Shop']" :key="c" class="rounded-xl border border-line p-3">
                  <p class="text-[.78rem] text-slate">{{ c }}</p>
                  <div class="mt-3 flex h-10 items-end gap-1">
                    <i v-for="b in 7" :key="b" class="flex-1 rounded-sm bg-chloro/70" :style="{ height: `${30 + ((b * 37 + c.length * 13) % 60)}%` }" />
                  </div>
                </div>
              </div>
              <div class="grid min-h-0 flex-1 gap-3 lg:grid-cols-3">
                <div class="rounded-xl border border-line p-4 lg:col-span-2">
                  <p class="text-[.85rem] font-semibold text-navy">Weekly action log</p>
                  <ul class="mt-3 space-y-2 text-[.8rem] text-slate">
                    <li v-for="l in ['Bids moved to profitable terms', 'Main image test launched', 'Restock planned before peak', 'Walmart listing quality fixed']" :key="l" class="flex items-center gap-2"><span class="size-1.5 rounded-full bg-chloro" />{{ l }}</li>
                  </ul>
                </div>
                <div class="hidden rounded-xl bg-navy p-4 text-white lg:block">
                  <p class="text-[.85rem] font-semibold">One team</p>
                  <p class="mt-2 text-[.8rem] text-white/70">Strategy, ads, creative and ops on one plan.</p>
                  <div class="mt-4 flex -space-x-2"><span v-for="k in 5" :key="k" class="size-7 rounded-full border-2 border-navy" :class="['bg-chloro', 'bg-[#8BDE96]', 'bg-white', 'bg-[#3FB35F]', 'bg-[#CFE9D3]'][k - 1]" /></div>
                </div>
              </div>
            </div>
          </div>
          <span class="absolute bottom-5 right-5 rounded-full bg-navy px-3 py-1.5 text-[.72rem] font-bold tracking-[.14em] text-white">AFTER</span>
        </div>

        <!-- BEFORE (clipped layer) -->
        <div class="absolute inset-0 bg-[#F1EFE8]" :style="{ clipPath: `inset(0 ${100 - pos}% 0 0)` }" aria-hidden="true">
          <div class="absolute inset-0 [background-image:radial-gradient(rgb(19_37_58/.13)_1px,transparent_1px)] [background-size:18px_18px]" />
          <svg class="absolute inset-0 size-full text-navy/25" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M14 18 52 13M24 46 62 40M12 74 46 68M30 88 70 80M52 13 62 40M24 46 12 74M46 68 70 80" stroke="currentColor" stroke-width=".25" stroke-dasharray="1 1" fill="none" vector-effect="non-scaling-stroke" /></svg>
          <span
            v-for="b in before" :key="b.t" class="absolute rounded-xl bg-white px-3 py-2 text-[.8rem] font-medium text-navy/80 shadow-[0_0_0_1px_rgb(19_37_58/.1),0_8px_18px_-12px_rgb(19_37_58/.4)] sm:text-[.9rem]"
            :style="{ left: `${b.x}%`, top: `${b.y}%`, transform: `rotate(${b.r}deg)` }"
          ><span class="mr-2 inline-block size-1.5 rounded-full bg-[#E0745A] align-middle" />{{ b.t }}</span>
          <span class="absolute bottom-5 left-5 rounded-full bg-white px-3 py-1.5 text-[.72rem] font-bold tracking-[.14em] text-navy shadow-[0_0_0_1px_rgb(19_37_58/.12)]">BEFORE</span>
        </div>

        <!-- handle -->
        <div class="pointer-events-none absolute inset-y-0 w-0" :style="{ left: `${pos}%` }" aria-hidden="true">
          <div class="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgb(19_37_58/.12)]" />
          <div class="absolute left-0 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-[0_10px_24px_-8px_rgb(19_37_58/.45)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
          </div>
        </div>
        <label class="sr-only" for="cmp-range">Compare before and after</label>
        <input id="cmp-range" v-model.number="pos" type="range" min="4" max="96" class="peer sr-only">
        <span class="pointer-events-none absolute inset-0 rounded-[28px] peer-focus-visible:shadow-[inset_0_0_0_3px_var(--color-leaf)]" aria-hidden="true" />
      </div>
      <p class="mt-4 text-center text-[.8rem] font-medium tracking-[.14em] text-slate uppercase">Drag to compare · Illustration, not client data</p>
    </div>
  </section>
</template>
