<script setup lang="ts">
import type { WorkItem } from '~/types/content'

/**
 * Brand-owned generated artwork for DEMO projects (no third-party imagery):
 * a product form on a cellular field, recoloured per project. Real project
 * images (item.images) replace it automatically. Hover: SVG displacement ripple.
 */
const props = defineProps<{ item: Pick<WorkItem, 'art' | 'category' | 'client' | 'images'>; variant?: number }>()
const photo = computed(() => props.item.images?.[props.variant ?? 0] ?? props.item.images?.[0])
const id = useId()
const h = computed(() => props.item.art.hue)
const bg = computed(() => `hsl(${h.value} 18% ${(props.variant ?? 0) % 2 ? 86 : 90}%)`)
const mid = computed(() => `hsl(${h.value} 22% 70%)`)
const deep = computed(() => `hsl(${h.value} 30% 18%)`)
const acc = computed(() => `hsl(${h.value} 50% 42%)`)
const cellsPath = computed(() => {
  // deterministic voronoi-ish cells: jittered hex grid outlines
  let d = '', s = 0
  for (const ch of props.item.client) s = (s * 31 + ch.charCodeAt(0)) % 9973
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
  for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) {
    const cx = c * 64 + (r % 2) * 32 + (rnd() - .5) * 14, cy = r * 56 + (rnd() - .5) * 14, R = 30 + rnd() * 6
    d += 'M' + Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}` }).join('L') + 'Z'
  }
  return d
})
</script>

<template>
  <div class="work-visual relative size-full overflow-hidden" :style="{ background: bg }">
    <NuxtImg v-if="photo" :src="photo.src" :alt="photo.alt" class="size-full object-cover" loading="lazy" sizes="sm:100vw md:50vw lg:40vw" />
    <svg v-else viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" class="size-full" role="img" :aria-label="`Concept artwork for ${item.client}: ${item.art.label}`">
      <defs>
        <filter :id="`ripple-${id}`" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" class="wv-disp" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g :filter="`url(#ripple-${id})`">
        <path :d="cellsPath" fill="none" :stroke="mid" stroke-width="1" opacity=".55" />
        <ellipse cx="200" cy="420" rx="120" ry="18" :fill="deep" opacity=".18" />
        <g v-if="item.category === 'packaging'">
          <path d="M125 160 L205 120 L290 160 L290 395 L205 435 L125 395 Z" :fill="deep" />
          <path d="M205 120 L290 160 L290 395 L205 435 Z" :fill="acc" />
          <path d="M160 260 l20 -11.5 l20 11.5 v23 l-20 11.5 l-20 -11.5z" fill="#F6F5EF" />
        </g>
        <g v-else-if="item.category === 'storefronts' || item.category === 'ecommerce-websites'">
          <rect x="62" y="110" width="276" height="320" fill="#F6F5EF" />
          <rect x="62" y="110" width="276" height="30" :fill="deep" />
          <rect x="80" y="156" width="240" height="112" :fill="acc" />
          <rect v-for="k in 3" :key="k" :x="80 + (k - 1) * 82" y="284" width="72" height="72" :fill="mid" />
          <rect x="80" y="372" width="150" height="10" :fill="deep" opacity=".6" />
        </g>
        <g v-else-if="item.category === 'a-plus-content' || item.category === 'brand-stories'">
          <rect x="44" y="130" width="312" height="118" :fill="deep" />
          <rect x="44" y="262" width="150" height="150" fill="#F6F5EF" />
          <rect x="206" y="262" width="150" height="150" :fill="acc" />
          <rect x="66" y="166" width="150" height="14" fill="#F6F5EF" />
          <circle cx="296" cy="190" r="36" :fill="acc" />
        </g>
        <g v-else>
          <rect x="170" y="112" width="60" height="42" :fill="deep" />
          <path d="M142 168 Q142 154 158 154 H242 Q258 154 258 168 V396 Q258 420 236 420 H164 Q142 420 142 396 Z" :fill="(variant ?? 0) % 2 ? acc : deep" />
          <rect x="152" y="236" width="96" height="118" fill="#F6F5EF" />
          <path d="M184 270 l16 -9 l16 9 v18 l-16 9 l-16 -9z" :fill="acc" />
          <g v-if="item.category === 'listing-images'">
            <rect x="280" y="190" width="96" height="30" rx="15" fill="#F6F5EF" /><rect x="24" y="300" width="96" height="30" rx="15" fill="#F6F5EF" />
          </g>
        </g>
      </g>
      <text x="22" y="478" :fill="deep" font-size="12" letter-spacing="1.2" font-family="Satoshi, sans-serif" font-weight="500">{{ item.art.label.toUpperCase() }}</text>
    </svg>
  </div>
</template>

<style scoped>
.work-visual .wv-disp { transition: none; }
</style>
