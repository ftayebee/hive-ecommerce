<script setup lang="ts">
import { industryList as list } from '~/data/catalog'
useStageContext({ form: 'organism', seed: 0.18 })
usePageSeo({
  title: 'Industries We Serve | Hive Ecommerce',
  description: 'Hive Ecommerce supports marketplace brands in beauty, supplements, home and kitchen, pet, baby and sports categories, with category-specific know-how.',
  path: '/industries/', breadcrumbs: [{ name: 'Industries', path: '/industries/' }],
})
</script>

<template>
  <div>
    <BlocksPageHead title="Every category|has its own *rules.*" kicker="Industries" intro="Gating, compliance documents, seasonality and buyer expectations differ by category. We plan around them from day one." :crumbs="[{ name: 'Industries', path: '/industries/' }]" />
    <section data-stage="quiet" data-index="Categories" class="wrap pb-[var(--sy)]" aria-label="Industries">
      <ol role="list" class="border-t border-rule">
        <li v-for="(ind, i) in list" :key="ind.slug">
          <NuxtLink :to="`/industries/${ind.slug}/`" class="group grid items-baseline gap-4 border-b border-rule py-8 md:grid-cols-[4rem_1fr_1fr_auto]" data-cursor="Open">
            <span class="meta text-mute">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="d-md transition-transform duration-700 ease-(--ease-organic) group-hover:translate-x-3">{{ ind.title }}</span>
            <span class="text-mute">{{ ind.short }}</span>
            <UiIcon name="arrow-ne" :size="22" class="transition-transform duration-500 group-hover:rotate-45" />
          </NuxtLink>
        </li>
      </ol>
    </section>
    <BlocksCtaGrow />
  </div>
</template>
