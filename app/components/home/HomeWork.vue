<script setup lang="ts">
import { workItems } from '~/data/work-meta'
const picks = workItems.slice(0, 5)
</script>

<template>
  <section data-stage="work" data-index="Work" class="sy wrap relative" aria-labelledby="work-h">
    <div class="grid gap-8 md:grid-cols-12 md:items-end">
      <div class="md:col-span-8">
        <p class="kicker mb-6" data-reveal>06 / Work</p>
        <UiRise id="work-h" text="Creative grown|from *buyer data.*" class="d-lg" accent="text-deep" />
      </div>
      <p class="text-mute md:col-span-4" data-reveal>Listing images, A+ content, Brand Stores, packaging and storefronts. The projects shown are clearly labelled <strong class="font-bold text-ink">demo concepts</strong> until client work is published with permission.</p>
    </div>
    <div class="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-12">
      <WorkTile v-if="picks[0]" :item="picks[0]" :index="0" ratio="aspect-[4/5] md:aspect-[5/6]" class="md:col-span-6" data-reveal />
      <div class="grid gap-y-16 md:col-span-5 md:col-start-8 md:pt-40">
        <WorkTile v-if="picks[1]" :item="picks[1]" :index="1" data-reveal />
      </div>
      <WorkTile v-if="picks[2]" :item="picks[2]" :index="2" ratio="aspect-[16/11]" class="md:col-span-5 md:-mt-24" data-reveal />
      <WorkTile v-if="picks[3]" :item="picks[3]" :index="3" class="md:col-span-3 md:col-start-7" data-reveal />
      <WorkTile v-if="picks[4]" :item="picks[4]" :index="4" class="md:col-span-3 md:mt-32" data-reveal />
    </div>
    <div class="mt-16 flex justify-end"><UiBtn to="/work/" variant="line">All work</UiBtn></div>
  </section>
</template>
