<script setup lang="ts">
/**
 * Abstract, brand-owned SVG illustrations — one per solution line.
 * No third-party imagery; animates subtly (CSS), static under reduced motion.
 */
const props = withDefaults(defineProps<{ category: string; dark?: boolean }>(), { dark: true })
const stroke = computed(() => (props.dark ? '#34433A' : '#C9CEC0'))
const fill = computed(() => (props.dark ? '#19231D' : '#FFFFFF'))
const hex = (cx: number, cy: number, r: number) => {
  const p = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  })
  return p.join(' ')
}
const bars = [38, 62, 48, 86, 70, 112, 96, 140]
</script>

<template>
  <svg viewBox="0 0 400 300" fill="none" class="size-full" aria-hidden="true">
    <defs>
      <pattern :id="`grid-${category}`" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" :stroke="stroke" stroke-width=".5" />
      </pattern>
    </defs>
    <rect width="400" height="300" :fill="`url(#grid-${category})`" opacity=".6" />

    <!-- Amazon: growth bars on hex base -->
    <g v-if="category === 'amazon'">
      <g v-for="(h, i) in bars" :key="i">
        <rect :x="60 + i * 36" :y="250 - h" width="22" :height="h" rx="3" :fill="i === bars.length - 1 ? '#61CE70' : fill" :stroke="stroke" class="origin-bottom animate-[grow_3s_ease-in-out_infinite_alternate]" :style="{ animationDelay: `${i * .15}s`, transformBox: 'fill-box' }" />
      </g>
      <path d="M60 210 L132 180 L204 196 L276 140 L348 92" stroke="#61CE70" stroke-width="2" stroke-dasharray="4 6" />
      <circle cx="348" cy="92" r="6" fill="#61CE70" />
    </g>

    <!-- Walmart: radiating spokes -->
    <g v-else-if="category === 'walmart'" class="origin-center animate-[spin-slow_40s_linear_infinite]" style="transform-box: fill-box">
      <polygon v-for="i in 6" :key="i" :points="hex(200 + 90 * Math.cos(i * Math.PI / 3), 150 + 90 * Math.sin(i * Math.PI / 3), 26)" :fill="fill" :stroke="stroke" />
      <line v-for="i in 6" :key="`l${i}`" x1="200" y1="150" :x2="200 + 64 * Math.cos(i * Math.PI / 3)" :y2="150 + 64 * Math.sin(i * Math.PI / 3)" stroke="#61CE70" stroke-width="1.5" />
      <polygon :points="hex(200, 150, 34)" fill="#61CE70" />
    </g>

    <!-- Research & sourcing: magnifier over product grid -->
    <g v-else-if="category === 'product-research-sourcing'">
      <template v-for="r in 3" :key="r">
        <polygon v-for="c in 5" :key="c" :points="hex(80 + c * 60 + (r % 2) * 30, 60 + r * 52, 26)" :fill="r === 2 && c === 3 ? '#61CE70' : fill" :stroke="stroke" />
      </template>
      <circle cx="250" cy="165" r="56" stroke="#61CE70" stroke-width="2" class="animate-[float_5s_ease-in-out_infinite]" />
      <path d="M290 205 L330 245" stroke="#61CE70" stroke-width="6" stroke-linecap="round" class="animate-[float_5s_ease-in-out_infinite]" />
    </g>

    <!-- Creative: stacked cards / frames -->
    <g v-else-if="category === 'creative'">
      <rect x="90" y="70" width="170" height="170" rx="14" :fill="fill" :stroke="stroke" transform="rotate(-8 175 155)" />
      <rect x="130" y="60" width="170" height="170" rx="14" :fill="fill" :stroke="stroke" transform="rotate(4 215 145)" class="animate-[float_6s_ease-in-out_infinite]" />
      <polygon :points="hex(215, 140, 40)" fill="#61CE70" class="animate-[float_6s_ease-in-out_infinite]" />
      <rect x="160" y="196" width="110" height="8" rx="4" :fill="stroke" class="animate-[float_6s_ease-in-out_infinite]" />
    </g>

    <!-- Expansion: globe with orbit nodes -->
    <g v-else-if="category === 'marketplace-expansion'">
      <circle cx="200" cy="150" r="90" :stroke="stroke" />
      <ellipse cx="200" cy="150" rx="40" ry="90" :stroke="stroke" />
      <path d="M110 150h180M122 105h156M122 195h156" :stroke="stroke" />
      <g class="origin-center animate-[spin-slow_18s_linear_infinite]" style="transform-box: view-box; transform-origin: 200px 150px">
        <ellipse cx="200" cy="150" rx="150" ry="52" stroke="#61CE70" stroke-dasharray="3 7" />
        <polygon :points="hex(350, 150, 12)" fill="#61CE70" />
        <polygon :points="hex(50, 150, 9)" :fill="fill" :stroke="stroke" />
      </g>
    </g>

    <!-- Operations: flow pipeline -->
    <g v-else-if="category === 'operations'">
      <polygon v-for="(x, i) in [70, 160, 250, 340]" :key="x" :points="hex(x, 150, 34)" :fill="i === 3 ? '#61CE70' : fill" :stroke="stroke" />
      <path d="M104 150h22M194 150h22M284 150h22" stroke="#61CE70" stroke-width="2" />
      <circle r="5" fill="#61CE70">
        <animateMotion dur="4s" repeatCount="indefinite" path="M70 150 H340" />
      </circle>
      <path d="M70 210 C 140 260, 270 260, 340 210" :stroke="stroke" stroke-dasharray="4 6" />
    </g>

    <!-- Technology: code brackets & nodes -->
    <g v-else>
      <rect x="70" y="60" width="260" height="180" rx="14" :fill="fill" :stroke="stroke" />
      <circle cx="92" cy="80" r="4" :fill="stroke" /><circle cx="106" cy="80" r="4" :fill="stroke" /><circle cx="120" cy="80" r="4" :fill="stroke" />
      <path d="M150 125 L120 150 L150 175M250 125 L280 150 L250 175M215 115 L185 185" stroke="#61CE70" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="110" y="205" width="80" height="6" rx="3" :fill="stroke" class="animate-[pulse-dot_2.4s_ease-in-out_infinite]" />
    </g>
  </svg>
</template>

<style scoped>
@keyframes grow { from { transform: scaleY(.82); } to { transform: scaleY(1); } }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
</style>
