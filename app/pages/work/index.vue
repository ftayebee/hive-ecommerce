<script setup lang="ts">
import type { WorkCategory } from '~/types/content'
import { workItems, workCategoryLabel } from '~/data/work-meta'

usePageSeo({
  title: 'Our Work: Amazon Creative & A+ Content | Hive Ecommerce',
  description: 'Explore Hive Ecommerce creative work: Amazon listing images, A+ Content, Brand Stories, storefronts, packaging, product photography and eCommerce websites.',
  path: '/work/',
  breadcrumbs: [{ name: 'Our Work', path: '/work/' }],
})

const cats = Object.keys(workCategoryLabel) as WorkCategory[]
const active = ref<WorkCategory | 'all'>('all')
const list = computed(() => (active.value === 'all' ? workItems : workItems.filter(w => w.category === active.value)))
const countFor = (c: WorkCategory) => workItems.filter(w => w.category === c).length
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="Our work"
      title="Creative that earns|the *click.*"
      intro="Every image, module and store we design starts from search data and buyer questions. Below are demo concepts that show our approach. Client projects will be added with permission."
      :breadcrumbs="[{ name: 'Our Work', path: '/work/' }]"
    />
    <section class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x">
        <div class="flex gap-2 overflow-x-auto border-y border-paper-300 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter work by category">
          <button type="button" class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors" :class="active === 'all' ? 'bg-ink-900 text-paper-100' : 'shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'" :aria-pressed="active === 'all'" @click="active = 'all'">
            All <span class="ml-1 opacity-60">{{ workItems.length }}</span>
          </button>
          <button
            v-for="c in cats" :key="c" type="button" :disabled="!countFor(c)"
            class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40"
            :class="active === c ? 'bg-ink-900 text-paper-100' : 'shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'"
            :aria-pressed="active === c" @click="active = c"
          >
            {{ workCategoryLabel[c] }} <span class="ml-1 opacity-60">{{ countFor(c) }}</span>
          </button>
        </div>
        <h2 class="sr-only">Projects</h2>
        <p class="sr-only" aria-live="polite">{{ list.length }} projects shown</p>
        <TransitionGroup tag="div" class="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" move-class="transition-transform duration-700 ease-(--ease-out-expo)" enter-active-class="transition duration-700 ease-(--ease-out-expo)" enter-from-class="opacity-0 translate-y-6" leave-active-class="hidden">
          <BlocksWorkCard v-for="(w, i) in list" :key="w.slug" :item="w" :index="i" :class="i % 3 === 1 && 'lg:mt-20'" />
        </TransitionGroup>
      </div>
    </section>
    <BlocksCtaBand title="Want creative that|*converts?*" text="Tell us which products need attention. We’ll review your current images and content and show you where conversion is being lost." />
  </div>
</template>
