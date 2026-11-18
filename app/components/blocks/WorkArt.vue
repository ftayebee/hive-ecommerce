<script setup lang="ts">
import type { WorkItem } from '~/types/content'

/**
 * Generated, brand-owned artwork for DEMO portfolio items (no third-party imagery).
 * Each demo renders an abstract product composition from its `art` recipe.
 * Replace with real project media once genuine client work is supplied.
 */
const props = defineProps<{ item: Pick<WorkItem, 'art' | 'category' | 'client' | 'images'>; variant?: number }>()
const photo = computed(() => props.item.images?.[props.variant ?? 0] ?? props.item.images?.[0])
const h = computed(() => props.item.art.hue)
const bg = computed(() => `hsl(${h.value} 22% 90%)`)
const mid = computed(() => `hsl(${h.value} 26% 72%)`)
const deep = computed(() => `hsl(${h.value} 32% 22%)`)
const accent = computed(() => `hsl(${h.value} 48% 46%)`)
const v = computed(() => props.variant ?? 0)
const id = useId()
const hex = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
</script>

<template>
  <NuxtImg v-if="photo" :src="photo.src" :alt="photo.alt" class="size-full object-cover" loading="lazy" sizes="sm:100vw md:50vw lg:33vw" />
  <svg v-else viewBox="0 0 400 500" class="size-full" preserveAspectRatio="xMidYMid slice" role="img" :aria-label="`Concept artwork for ${item.client} (${item.art.label})`">
    <defs>
      <linearGradient :id="`g-${id}`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="bg" />
        <stop offset="1" :stop-color="mid" />
      </linearGradient>
      <radialGradient :id="`s-${id}`" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28" /><stop offset="1" stop-color="#000" stop-opacity="0" /></radialGradient>
    </defs>
    <rect width="400" height="500" :fill="`url(#g-${id})`" />

    <!-- background motif -->
    <g opacity=".35">
      <template v-if="item.art.motif === 'hex'">
        <polygon v-for="i in 9" :key="i" :points="hex(40 + ((i * 97) % 340), 40 + ((i * 53) % 220), 28)" fill="none" :stroke="deep" />
      </template>
      <template v-else-if="item.art.motif === 'wave'">
        <path v-for="i in 8" :key="i" :d="`M0 ${40 + i * 30} C 100 ${10 + i * 30}, 300 ${70 + i * 30}, 400 ${40 + i * 30}`" fill="none" :stroke="deep" />
      </template>
      <template v-else-if="item.art.motif === 'grid'">
        <path v-for="i in 10" :key="i" :d="`M${i * 40} 0V300M0 ${i * 30}H400`" :stroke="deep" stroke-width=".6" />
      </template>
      <template v-else-if="item.art.motif === 'orbit'">
        <circle v-for="i in 5" :key="i" cx="200" cy="170" :r="i * 34" fill="none" :stroke="deep" />
      </template>
      <template v-else-if="item.art.motif === 'bars'">
        <rect v-for="i in 9" :key="i" :x="i * 44 - 20" :y="300 - i * 22" width="26" :height="i * 22" :fill="deep" opacity=".4" />
      </template>
      <template v-else>
        <rect v-for="i in 6" :key="i" x="60" :y="40 + i * 36" width="280" height="22" rx="11" fill="none" :stroke="deep" />
      </template>
    </g>

    <!-- shadow -->
    <ellipse cx="200" cy="418" rx="118" ry="20" :fill="`url(#s-${id})`" />

    <!-- product form varies by category -->
    <g v-if="item.category === 'packaging'">
      <path d="M120 170 L200 130 L290 170 L290 400 L200 440 L120 400 Z" :fill="deep" />
      <path d="M200 130 L290 170 L290 400 L200 440 Z" :fill="accent" opacity=".85" />
      <path d="M120 170 L200 210 L290 170" fill="none" stroke="#fff" stroke-opacity=".25" />
      <polygon :points="hex(160, 290, 22)" fill="#fff" opacity=".85" />
    </g>
    <g v-else-if="item.category === 'storefronts' || item.category === 'ecommerce-websites'">
      <rect x="60" y="110" width="280" height="320" rx="14" fill="#fff" />
      <rect x="60" y="110" width="280" height="34" rx="14" :fill="deep" />
      <rect x="80" y="160" width="240" height="110" rx="8" :fill="accent" />
      <rect v-for="i in 3" :key="i" :x="80 + (i - 1) * 82" y="286" width="72" height="72" rx="6" :fill="mid" />
      <rect x="80" y="372" width="140" height="10" rx="5" :fill="mid" /><rect x="80" y="392" width="90" height="10" rx="5" :fill="mid" />
    </g>
    <g v-else-if="item.category === 'a-plus-content' || item.category === 'brand-stories'">
      <rect x="40" y="140" width="320" height="110" rx="10" :fill="deep" />
      <rect x="40" y="262" width="154" height="150" rx="10" fill="#fff" />
      <rect x="206" y="262" width="154" height="150" rx="10" :fill="accent" />
      <rect x="62" y="170" width="150" height="12" rx="6" fill="#fff" opacity=".85" /><rect x="62" y="194" width="100" height="10" rx="5" fill="#fff" opacity=".5" />
      <circle cx="300" cy="195" r="34" :fill="accent" />
    </g>
    <g v-else>
      <!-- bottle / jar product for listing images & photography -->
      <rect x="168" y="118" width="64" height="40" rx="8" :fill="deep" />
      <path d="M140 170 Q140 156 156 156 H244 Q260 156 260 170 V398 Q260 420 238 420 H162 Q140 420 140 398 Z" :fill="v % 2 ? accent : deep" />
      <rect x="150" y="240" width="100" height="118" rx="6" fill="#fff" opacity=".92" />
      <polygon :points="hex(200, 280, 16)" :fill="accent" />
      <rect x="170" y="310" width="60" height="7" rx="3.5" :fill="deep" opacity=".6" /><rect x="180" y="326" width="40" height="6" rx="3" :fill="deep" opacity=".35" />
      <g v-if="item.category === 'listing-images'">
        <rect x="282" y="190" width="92" height="30" rx="15" fill="#fff" /><circle cx="298" cy="205" r="6" :fill="accent" />
        <rect x="26" y="300" width="92" height="30" rx="15" fill="#fff" /><circle cx="42" cy="315" r="6" :fill="accent" />
      </g>
    </g>

    <text x="24" y="476" class="font-mono text-[12px] uppercase tracking-[.12em]" :fill="deep" opacity=".75">{{ item.art.label }}</text>
  </svg>
</template>
