<script setup lang="ts">
import { categories, servicesIn, servicePath, categoryPath } from '~/data/catalog'

/**
 * Services: numbered solution lines on the left; a sticky detail card on the
 * right follows the active line (hover, focus, or the row nearest mid-screen).
 */
const active = ref(0)
const rows = ref<HTMLElement[]>([])
let hovering = false
const hover = (v: boolean) => { hovering = v }
let raf = 0
function onScroll() {
  if (hovering || innerWidth < 1024) return
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const c = innerHeight * 0.5
    let best = active.value, dist = Infinity
    rows.value.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      const d = Math.abs(r.top + r.height / 2 - c)
      if (d < dist) { dist = d; best = i }
    })
    active.value = best
  })
}
onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
const cur = computed(() => categories[active.value]!)
const glyph: Record<string, string> = {
  amazon: 'M4 15c4.5 3 11.5 3 16 0M17 17.5l3-2.5-1-3.5M8 4h8l2 7H6z',
  walmart: 'M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M5.6 18.4l3.5-3.5M14.9 9.1l3.5-3.5',
  'product-research-sourcing': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  creative: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  'marketplace-expansion': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  operations: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  technology: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16',
}
</script>

<template>
  <section data-stage="hxLight" data-index="Services" class="hx-sy" aria-labelledby="svc-h">
    <div class="mx-auto max-w-[1240px] px-6 sm:px-10">
      <div class="max-w-3xl">
        <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Services</p>
        <HomeHxTitle id="svc-h" text="We Grow More Than|*Rankings.*" class="hx-h2 mt-6" />
        <p class="hx-lede mt-5 max-w-[50ch]" data-reveal>Seven solution lines, from the listing a shopper sees to the operations running behind it. Use one, or run them together.</p>
      </div>

      <div class="mt-16 grid gap-10 lg:grid-cols-12">
        <ol class="lg:col-span-7" role="list" @mouseenter="hover(true)" @mouseleave="hover(false)">
          <li
            v-for="(c, i) in categories" :key="c.slug" ref="rows"
            class="group border-t border-line last:border-b" data-reveal :style="{ '--d': `${i * 0.05}s` }"
            @mouseenter="active = i" @focusin="active = i"
          >
            <NuxtLink :to="categoryPath(c.slug)" class="grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[4rem_1fr_auto]">
              <span class="pt-1 text-[.85rem] font-semibold tabular-nums transition-colors" :class="active === i ? 'text-leaf' : 'text-slate/70'">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>
                <span class="hx-h3 block transition-colors duration-300" :class="active === i ? 'text-navy' : 'text-navy/55'">{{ c.navLabel }}</span>
                <span class="mt-2 block max-w-[48ch] text-[.98rem] text-slate">{{ c.short }}</span>
              </span>
              <span class="mt-1 grid size-10 place-items-center rounded-full transition-all duration-300" :class="active === i ? 'bg-chloro text-[#0E1B12]' : 'text-navy/40 shadow-[inset_0_0_0_1px_rgb(19_37_58/.12)]'">
                <UiIcon name="arrow-ne" :size="17" :stroke="2" />
              </span>
            </NuxtLink>
          </li>
        </ol>

        <aside class="hidden lg:col-span-5 lg:block" aria-label="Selected solution line">
          <div class="sticky top-28">
            <div class="hx-card relative overflow-hidden p-8">
              <div class="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-chloro/15 blur-3xl" />
              <Transition mode="out-in" enter-active-class="transition duration-500 ease-(--ease-organic)" enter-from-class="opacity-0 translate-y-3" leave-active-class="transition duration-200" leave-to-class="opacity-0 -translate-y-2">
                <div :key="cur.slug" class="relative">
                  <div class="flex items-center justify-between">
                    <span class="grid size-14 place-items-center rounded-2xl bg-navy text-chloro">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="glyph[cur.slug] ?? glyph.technology" /></svg>
                    </span>
                    <span class="text-[.8rem] font-semibold tabular-nums text-slate">{{ String(active + 1).padStart(2, '0') }} / {{ String(categories.length).padStart(2, '0') }}</span>
                  </div>
                  <p class="hx-h3 mt-6 text-navy">{{ cur.title }}</p>
                  <p class="mt-2 text-slate">{{ cur.short }}</p>
                  <ul class="mt-6 space-y-2.5">
                    <li v-for="s in servicesIn(cur.slug).slice(0, 6)" :key="s.slug">
                      <NuxtLink :to="servicePath(s)" class="group/s flex items-center gap-3 text-[.95rem] text-navy hover:text-leaf">
                        <span class="grid size-5 place-items-center rounded-full bg-chloro/20 text-leaf"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                        {{ s.navLabel || s.title }}
                      </NuxtLink>
                    </li>
                  </ul>
                  <NuxtLink :to="categoryPath(cur.slug)" class="mt-8 inline-flex items-center gap-2 font-semibold text-leaf">Explore {{ cur.navLabel }} <UiIcon name="arrow" :size="16" :stroke="2" /></NuxtLink>
                </div>
              </Transition>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
