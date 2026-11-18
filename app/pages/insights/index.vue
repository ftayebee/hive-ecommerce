<script setup lang="ts">
usePageSeo({
  title: 'Insights: Amazon & Marketplace Growth Guides | Hive Ecommerce',
  description: 'Practical guides for marketplace operators on Amazon PPC, listings, Walmart expansion, international compliance and FBA operations from Hive Ecommerce.',
  path: '/insights/',
  breadcrumbs: [{ name: 'Insights', path: '/insights/' }],
})

const { data: posts } = await useAsyncData('insights-all', () =>
  queryCollection('insights').where('approval', '=', 'approved').order('date', 'DESC')
    .select('path', 'title', 'description', 'category', 'date', 'readingTime').all(),
)
const cats = computed(() => ['All', ...new Set((posts.value ?? []).map(p => p.category))])
const active = ref('All')
const list = computed(() => (posts.value ?? []).filter(p => active.value === 'All' || p.category === active.value))
const featured = computed(() => list.value[0])
const rest = computed(() => list.value.slice(1))
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="Resources"
      title="Insights for marketplace|*operators.*"
      intro="Decision-stage guides written by practitioners: how to set the right targets, evaluate partners, expand safely and run tighter operations."
      :breadcrumbs="[{ name: 'Insights', path: '/insights/' }]"
    />
    <section class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x">
        <div class="flex gap-2 overflow-x-auto border-y border-paper-300 py-4 [scrollbar-width:none]" role="group" aria-label="Filter by topic">
          <button
            v-for="c in cats" :key="c" type="button"
            class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors"
            :class="active === c ? 'bg-ink-900 text-paper-100' : 'shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'"
            :aria-pressed="active === c" @click="active = c"
          >{{ c }}</button>
        </div>

        <NuxtLink v-if="featured" :to="`${featured.path}/`" class="on-dark group mt-12 grid overflow-hidden rounded-lg bg-ink-900 text-paper-100 lg:grid-cols-12">
          <div class="hex-texture relative min-h-[240px] lg:col-span-5">
            <svg viewBox="0 0 300 300" class="absolute inset-0 m-auto h-3/4 text-ink-700" fill="none" aria-hidden="true">
              <path d="M150 10 271 80v140l-121 70-121-70V80z" stroke="currentColor" />
              <path d="M150 90 202 120v60l-52 30-52-30v-60z" fill="#61CE70" class="origin-center transition-transform duration-700 group-hover:rotate-[30deg]" style="transform-box: fill-box" />
            </svg>
          </div>
          <div class="flex flex-col p-8 md:p-12 lg:col-span-7">
            <p class="eyebrow text-signal-400">Featured · {{ featured.category }}</p>
            <h2 class="mt-6 text-h2">{{ featured.title }}</h2>
            <p class="mt-4 max-w-[60ch] text-mute-300">{{ featured.description }}</p>
            <span class="mt-auto inline-flex items-center gap-2 pt-10 font-medium text-signal-400">Read article <UiIcon name="arrow-right" :size="18" class="transition-transform group-hover:translate-x-1" /></span>
          </div>
        </NuxtLink>

        <div class="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <BlocksInsightCard v-for="p in rest" :key="p.path" :post="p" />
        </div>
      </div>
    </section>
    <BlocksCtaBand />
  </div>
</template>
