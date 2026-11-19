<script setup lang="ts">
import type { WorkCategory } from '~/types/content'
import { workItems, workCategoryLabel } from '~/data/work-meta'
useStageContext({ form: 'creative', seed: 0.4 })
usePageSeo({
  title: 'Our Work: Amazon Creative & A+ Content | Hive Ecommerce',
  description: 'Explore Hive Ecommerce creative work: Amazon listing images, A+ Content, Brand Stories, storefronts, packaging, product photography and eCommerce websites.',
  path: '/work/', breadcrumbs: [{ name: 'Work', path: '/work/' }],
})
const cats = Object.keys(workCategoryLabel) as WorkCategory[]
const active = ref<WorkCategory | 'all'>('all')
const list = computed(() => (active.value === 'all' ? workItems : workItems.filter(w => w.category === active.value)))
const countFor = (c: WorkCategory) => workItems.filter(w => w.category === c).length
const spans = ['md:col-span-7', 'md:col-span-5 md:mt-32', 'md:col-span-4', 'md:col-span-4 md:mt-24', 'md:col-span-4']
</script>

<template>
  <div>
    <BlocksPageHead title="Creative that|earns the *click.*" kicker="Work" intro="Every image, module and store we design starts from search data and buyer questions. The projects below are demo concepts that show our approach; client work will be added with permission." :crumbs="[{ name: 'Work', path: '/work/' }]" />
    <section data-stage="work" data-index="Projects" class="wrap pb-[var(--sy)]" aria-label="Projects">
      <h2 class="sr-only">Projects</h2>
      <div class="flex flex-wrap gap-x-6 gap-y-2 border-y border-rule py-4" role="group" aria-label="Filter by category">
        <button type="button" class="text-sm font-medium transition-opacity" :class="active === 'all' ? 'underline decoration-2 underline-offset-8' : 'text-mute hover:text-ink'" :aria-pressed="active === 'all'" @click="active = 'all'">All <sup>{{ workItems.length }}</sup></button>
        <button v-for="c in cats" :key="c" type="button" :disabled="!countFor(c)" class="text-sm font-medium transition-opacity disabled:opacity-40" :class="active === c ? 'underline decoration-2 underline-offset-8' : 'text-mute hover:text-ink'" :aria-pressed="active === c" @click="active = c">{{ workCategoryLabel[c] }} <sup>{{ countFor(c) }}</sup></button>
      </div>
      <p class="sr-only" aria-live="polite">{{ list.length }} projects shown</p>
      <TransitionGroup tag="div" class="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-12" move-class="transition-transform duration-700 ease-(--ease-organic)" enter-active-class="transition duration-700" enter-from-class="opacity-0 translate-y-6" leave-active-class="hidden">
        <WorkTile v-for="(w, i) in list" :key="w.slug" :item="w" :index="i" :class="spans[i % spans.length]" />
      </TransitionGroup>
    </section>
    <BlocksCtaGrow title="Want creative|that *converts?*" text="Tell us which products need attention. We’ll review your images and content and show you where conversion is being lost." />
  </div>
</template>
