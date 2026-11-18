<script setup lang="ts">
import { industryList as list } from '~/data/catalog'

usePageSeo({
  title: 'Industries We Serve | Hive Ecommerce',
  description: 'Hive Ecommerce supports marketplace brands in beauty, supplements, home and kitchen, pet, baby and sports categories, with category-specific know-how.',
  path: '/industries/',
  breadcrumbs: [{ name: 'Industries', path: '/industries/' }],
})
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="Industries"
      title="Every category has its|own *rules.*"
      intro="Gating, compliance documents, seasonality and buyer expectations differ by category. We plan around them from day one."
      :breadcrumbs="[{ name: 'Industries', path: '/industries/' }]"
    />
    <section class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="(ind, i) in list" :key="ind.slug" :to="`/industries/${ind.slug}/`" data-reveal :style="{ '--d': `${(i % 3) * 0.06}s` }"
          class="group flex min-h-[340px] flex-col justify-between rounded-lg border border-paper-300 bg-paper-50 p-8 transition-colors duration-500 hover:border-ink-900 hover:bg-ink-900 hover:text-paper-100"
        >
          <div class="flex items-start justify-between">
            <UiHexTile :icon="ind.icon" size="lg" class="transition-colors duration-500 group-hover:bg-signal-400! group-hover:text-ink-900!" />
            <UiIcon name="arrow-up-right" :size="24" class="transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div>
            <h2 class="text-h3">{{ ind.title }}</h2>
            <p class="mt-2 text-mute-500 transition-colors group-hover:text-mute-300">{{ ind.short }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>
    <BlocksCtaBand />
  </div>
</template>
