<script setup lang="ts">
import { site } from '~/data/site'
import { categories, categoryPath } from '~/data/catalog'

/**
 * Interactive marketplace ecosystem: marketplaces orbit the Hive core; hovering or
 * focusing a marketplace lights up the solution lines that connect to it.
 */
const links: Record<string, string[]> = {
  'Amazon': ['amazon', 'product-research-sourcing', 'creative', 'operations', 'marketplace-expansion'],
  'Walmart': ['walmart', 'creative', 'operations'],
  'Shopify': ['technology', 'creative', 'operations'],
  'TikTok Shop': ['marketplace-expansion', 'creative', 'operations'],
  'eBay': ['marketplace-expansion', 'operations'],
  'Etsy': ['marketplace-expansion', 'creative'],
  'WooCommerce': ['technology', 'operations'],
}
const active = ref<string>('Amazon')
const markets = site.platforms
const W = 640, H = 640, cx = W / 2, cy = H / 2
const mPos = markets.map((m, i) => {
  const a = (i / markets.length) * Math.PI * 2 - Math.PI / 2
  return { m, x: cx + Math.cos(a) * 250, y: cy + Math.sin(a) * 250 }
})
const cPos = categories.map((c, i) => {
  const a = (i / categories.length) * Math.PI * 2 - Math.PI / 2 + 0.45
  return { c, x: cx + Math.cos(a) * 128, y: cy + Math.sin(a) * 128 }
})
const isLit = (slug: string) => links[active.value]?.includes(slug)
const hex = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
const litCats = computed(() => categories.filter(c => isLit(c.slug)))
</script>

<template>
  <section class="section-y bg-paper-200" aria-labelledby="eco-title">
    <div class="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-5">
        <p data-reveal class="eyebrow mb-6 text-signal-700">The ecosystem</p>
        <UiSplitText id="eco-title" tag="h2" text="Every marketplace|*connected* to one plan." class="text-h2 [&_.serif-accent]:text-signal-700" />
        <p data-reveal class="mt-6 max-w-[46ch] text-lead text-mute-500">Choose a marketplace to see which Hive solution lines work together to grow it.</p>
        <div data-reveal class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a marketplace">
          <button
            v-for="m in markets" :key="m" type="button"
            class="rounded-full px-4 py-2 text-sm font-medium transition-colors"
            :class="active === m ? 'bg-ink-900 text-paper-100' : 'bg-paper-50 text-ink-900 shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'"
            :aria-pressed="active === m"
            @click="active = m" @mouseenter="active = m"
          >{{ m }}</button>
        </div>
        <div class="mt-8 min-h-[150px] rounded-md border border-paper-300 bg-paper-50 p-6" aria-live="polite">
          <p class="eyebrow text-mute-500">Connected for {{ active }}</p>
          <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <li v-for="c in litCats" :key="c.slug">
              <NuxtLink :to="categoryPath(c.slug)" class="inline-flex items-center gap-1.5 font-medium text-signal-700 hover:underline">{{ c.navLabel }}<UiIcon name="arrow-up-right" :size="14" /></NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="lg:col-span-7">
        <svg :viewBox="`0 0 ${W} ${H}`" class="mx-auto w-full max-w-[640px]" role="img" :aria-label="`Diagram: ${active} connected to ${litCats.map(c => c.navLabel).join(', ')}`">
          <circle :cx="cx" :cy="cy" r="250" fill="none" stroke="#DDE1D5" stroke-dasharray="2 6" />
          <circle :cx="cx" :cy="cy" r="128" fill="none" stroke="#DDE1D5" />
          <!-- links -->
          <g v-for="p in mPos" :key="`l-${p.m}`">
            <line
              v-for="cp in cPos.filter(cp => links[p.m]?.includes(cp.c.slug))" :key="cp.c.slug"
              :x1="p.x" :y1="p.y" :x2="cp.x" :y2="cp.y"
              :stroke="active === p.m ? '#237A38' : '#DDE1D5'" :stroke-width="active === p.m ? 1.6 : 1"
              :stroke-dasharray="active === p.m ? '0' : '3 5'" class="transition-all duration-500"
            />
          </g>
          <!-- core -->
          <polygon :points="hex(cx, cy, 52)" fill="#111713" />
          <polygon :points="hex(cx, cy, 20)" fill="#61CE70" />
          <text :x="cx" :y="cy + 80" text-anchor="middle" class="fill-ink-900 font-mono text-[11px] uppercase tracking-[.1em]">Hive core</text>
          <!-- categories -->
          <g v-for="cp in cPos" :key="cp.c.slug" class="transition-all duration-500">
            <polygon :points="hex(cp.x, cp.y, 26)" :fill="isLit(cp.c.slug) ? '#61CE70' : '#FFFFFF'" :stroke="isLit(cp.c.slug) ? '#61CE70' : '#DDE1D5'" class="transition-all duration-500" />
            <text :x="cp.x" :y="cp.y + 44" text-anchor="middle" class="font-sans text-[12px] font-medium transition-all" :class="isLit(cp.c.slug) ? 'fill-ink-900' : 'fill-mute-400'">{{ cp.c.navLabel.split(' ')[0] }}</text>
          </g>
          <!-- marketplaces -->
          <g
            v-for="p in mPos" :key="p.m" class="cursor-pointer" tabindex="-1"
            @mouseenter="active = p.m" @click="active = p.m"
          >
            <rect :x="p.x - 56" :y="p.y - 20" width="112" height="40" rx="20" :fill="active === p.m ? '#111713' : '#FFFFFF'" :stroke="active === p.m ? '#111713' : '#DDE1D5'" class="transition-all duration-300" />
            <text :x="p.x" :y="p.y + 5" text-anchor="middle" class="font-sans text-[14px] font-medium" :class="active === p.m ? 'fill-paper-100' : 'fill-ink-900'">{{ p.m }}</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
