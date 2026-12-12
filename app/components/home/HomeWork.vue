<script setup lang="ts">
import { workItems } from '~/data/work-meta'
const picks = workItems.slice(0, 4)
</script>

<template>
  <section data-stage="hxPanel" data-index="Work" class="hx-panel" aria-labelledby="work-h">
    <div class="mx-auto max-w-[1240px] px-6 pb-[clamp(5rem,9vw,8rem)] pt-[clamp(5rem,10vw,8.5rem)] sm:px-10">
      <div class="grid gap-6 md:grid-cols-12 md:items-end">
        <div class="md:col-span-7">
          <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Selected work</p>
          <HomeHxTitle id="work-h" text="Creative Grown from|*Buyer Data.*" class="hx-h2 mt-6 [&_.hx-accent]:bg-[linear-gradient(92deg,#61CE70,#A6E58B)]" />
        </div>
        <p class="hx-lede md:col-span-5" data-reveal>Listing images, A+ Content, Brand Stores, packaging and storefronts. Projects shown are clearly labelled <strong class="font-semibold text-white">demo concepts</strong> until client work is published with permission.</p>
      </div>
      <div class="hx-work mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2">
        <WorkTile v-for="(w, i) in picks" :key="w.slug" :item="w" :index="i" ratio="aspect-[16/11]" data-reveal :style="{ '--d': `${(i % 2) * 0.1}s` }" :class="i % 2 ? 'md:translate-y-16' : ''" />
      </div>
      <div class="mt-24 flex justify-center"><HomeHxBtn to="/work/" variant="dark">See all work</HomeHxBtn></div>
    </div>
  </section>
</template>

<style scoped>
.hx-work :deep(.relative.overflow-hidden) { border-radius: 1.25rem; box-shadow: 0 0 0 1px rgb(255 255 255 / .08); }
.hx-work :deep(h3) { color: #F4F7F2; }
</style>
