<script setup lang="ts">
import { servicesIn, categoryPath } from '~/data/catalog'
import { processSteps } from '~/data/process'
import { workItems } from '~/data/work-meta'

definePageMeta({ theme: 'dark' })
const route = useRoute()
const slug = String(route.params.category)
const { data } = await useAsyncData(`category-${slug}`, () =>
  import('~/data/services').then(m => m.getCategory(slug) ?? null),
)
const category = data.value
if (!category) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const list = servicesIn(category.slug)
const path = categoryPath(category.slug)
const work = workItems.filter(w => w.services.some(s => s.startsWith(`${category.slug}/`))).slice(0, 3)

usePageSeo({
  title: category.seo.title,
  description: category.seo.description,
  path,
  breadcrumbs: [{ name: 'Services', path: '/services/' }, { name: category.navLabel, path }],
})
useSchemaOrg([
  {
    '@type': 'Service',
    name: category.title,
    description: category.intro,
    provider: { '@id': '#identity' },
    areaServed: ['US', 'GB', 'CA', 'EU', 'AU'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: category.title,
      itemListElement: list.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.short } })),
    },
  },
])
</script>

<template>
  <div>
    <BlocksPageHero
      dark :eyebrow="category.title" :title="category.h1" :intro="category.intro"
      :breadcrumbs="[{ name: 'Services', path: '/services/' }, { name: category.navLabel, path }]"
    >
      <template #actions>
        <UiButton to="/growth-audit/" variant="signal">{{ category.cta }}</UiButton>
      </template>
      <div data-reveal style="--d:.3s" class="mt-14 hidden aspect-[21/7] overflow-hidden rounded-lg border border-ink-700 bg-ink-950 md:block">
        <BlocksCategoryArt :category="category.slug" class="mx-auto h-full w-auto" />
      </div>
    </BlocksPageHero>

    <!-- Challenges -->
    <section class="section-y bg-paper-100" aria-labelledby="ch-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">What gets in the way</p>
        <UiSplitText id="ch-title" tag="h2" text="Challenges we *solve.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
        <div class="mt-14 grid gap-px overflow-hidden rounded-lg border border-paper-300 bg-paper-300 md:grid-cols-2" :class="category.challenges.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
          <div v-for="(c, i) in category.challenges" :key="c.title" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="bg-paper-50 p-8">
            <p class="eyebrow text-mute-500">0{{ i + 1 }}</p>
            <h3 class="mt-8 text-h3">{{ c.title }}</h3>
            <p class="mt-3 text-mute-500">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section-y bg-paper-200" aria-labelledby="list-title">
      <div class="container-x">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal class="eyebrow mb-6 text-signal-700">{{ list.length }} services</p>
            <UiSplitText id="list-title" tag="h2" :text="`${category.navLabel} *services*`" class="text-h2 [&_.serif-accent]:text-signal-700" />
          </div>
          <p data-reveal class="max-w-[42ch] text-mute-500">Start with one, or combine several into a single plan with one team and one report.</p>
        </div>
        <div class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <BlocksServiceCard v-for="(s, i) in list" :key="s.slug" :service="s" :index="i" data-reveal :style="{ '--d': `${(i % 3) * 0.06}s` }" />
        </div>
      </div>
    </section>

    <!-- Connected system -->
    <section class="on-dark section-y bg-ink-900 text-paper-100" aria-labelledby="sys-title">
      <div class="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-5">
          <p data-reveal class="eyebrow mb-6 text-signal-400">The connected system</p>
          <UiSplitText id="sys-title" tag="h2" :text="category.system.heading" class="text-h2" />
          <p data-reveal class="mt-6 text-lead text-mute-300">{{ category.system.text }}</p>
        </div>
        <ol class="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7" role="list">
          <li v-for="(s, i) in processSteps" :key="s.n" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-lg border border-ink-700 bg-ink-800 p-6">
            <div class="flex items-center justify-between">
              <span class="eyebrow text-signal-400">{{ s.n }} · {{ s.kicker }}</span>
              <UiIcon :name="s.icon" :size="20" class="text-mute-300" />
            </div>
            <p class="mt-6 text-h3">{{ s.title }}</p>
            <p class="mt-2 text-sm text-mute-300">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="work.length" class="section-y bg-paper-100" aria-labelledby="hw-title">
      <div class="container-x">
        <div class="flex items-end justify-between gap-6">
          <h2 id="hw-title" class="text-h2">Related work</h2>
          <NuxtLink to="/work/" class="font-medium text-signal-700 hover:underline">All work →</NuxtLink>
        </div>
        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <BlocksWorkCard v-for="(w, i) in work" :key="w.slug" :item="w" :index="i" />
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-100" :class="work.length ? 'pt-0!' : ''" aria-labelledby="hfaq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="eyebrow mb-6 text-signal-700">FAQs</p>
          <h2 id="hfaq-title" class="text-h2">{{ category.navLabel }} questions</h2>
        </div>
        <div class="lg:col-span-8"><UiFaqList :items="category.faqs" /></div>
      </div>
    </section>

    <BlocksCtaBand />
  </div>
</template>
