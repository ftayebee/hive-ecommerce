<script setup lang="ts">
useStageContext({ form: 'organism', seed: 0.77 })
usePageSeo({
  title: 'Insights: Amazon & Marketplace Growth Guides | Hive Ecommerce',
  description: 'Practical guides for marketplace operators on Amazon PPC, listings, Walmart expansion, international compliance and FBA operations from Hive Ecommerce.',
  path: '/insights/', breadcrumbs: [{ name: 'Insights', path: '/insights/' }],
})
const { data: posts } = await useAsyncData('insights-all', () =>
  queryCollection('insights').where('approval', '=', 'approved').order('date', 'DESC').select('path', 'title', 'description', 'category', 'date', 'readingTime').all())
const cats = computed(() => ['All', ...new Set((posts.value ?? []).map(p => p.category))])
const active = ref('All')
const list = computed(() => (posts.value ?? []).filter(p => active.value === 'All' || p.category === active.value))
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
</script>

<template>
  <div>
    <BlocksPageHead title="Field notes for|marketplace *operators.*" kicker="Insights" intro="Decision-stage guides: how to set the right targets, evaluate partners, expand safely and run tighter operations." :crumbs="[{ name: 'Insights', path: '/insights/' }]" />
    <section data-stage="quiet" data-index="Articles" class="wrap pb-[var(--sy)]" aria-label="Articles">
      <div class="flex flex-wrap gap-x-6 gap-y-2 border-y border-rule py-4" role="group" aria-label="Filter by topic">
        <button v-for="c in cats" :key="c" type="button" class="text-sm font-medium" :class="active === c ? 'underline decoration-2 underline-offset-8' : 'text-mute hover:text-ink'" :aria-pressed="active === c" @click="active = c">{{ c }}</button>
      </div>
      <ol role="list">
        <li v-for="(p, i) in list" :key="p.path">
          <NuxtLink :to="`${p.path}/`" class="group grid gap-3 border-b border-rule py-9 md:grid-cols-[4rem_10rem_1fr_auto] md:items-baseline" data-cursor="Read">
            <span class="meta text-mute">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="kicker text-deep">{{ p.category }}</span>
            <span>
              <span class="d-sm block transition-transform duration-700 ease-(--ease-organic) group-hover:translate-x-2 md:text-[clamp(1.4rem,2.4vw,2.3rem)]!">{{ p.title }}</span>
              <span class="mt-2 block max-w-[70ch] text-mute">{{ p.description }}</span>
            </span>
            <span class="meta whitespace-nowrap text-mute"><time :datetime="p.date">{{ fmt(p.date) }}</time> · {{ p.readingTime }} min</span>
          </NuxtLink>
        </li>
      </ol>
    </section>
    <BlocksCtaGrow />
  </div>
</template>
