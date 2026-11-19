<script setup lang="ts">
import { servicesIn, categoryPath } from '~/data/catalog'
import { processSteps } from '~/data/process'
import { workItems } from '~/data/work-meta'
import { FORMS } from '~/webgl/forms'

const route = useRoute()
const slug = String(route.params.category)
const { data } = await useAsyncData(`category-${slug}`, () => import('~/data/services').then(m => m.getCategory(slug) ?? null))
const category = data.value
if (!category) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
useStageContext({ form: (FORMS as any)[slug] ?? 0, seed: seedFrom(slug) })

const list = servicesIn(slug)
const path = categoryPath(slug)
const work = workItems.filter(w => w.services.some(s => s.startsWith(`${slug}/`))).slice(0, 3)
usePageSeo({ title: category.seo.title, description: category.seo.description, path, breadcrumbs: [{ name: 'Services', path: '/services/' }, { name: category.navLabel, path }] })
useSchemaOrg([{
  '@type': 'Service', name: category.title, description: category.intro, provider: { '@id': '#identity' }, areaServed: ['US', 'GB', 'CA', 'EU', 'AU', 'AE'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: category.title, itemListElement: list.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.short } })) },
}])
</script>

<template>
  <div>
    <BlocksPageHead :title="category.h1" :kicker="`Solution line · ${category.navLabel}`" :intro="category.intro" :crumbs="[{ name: 'Services', path: '/services/' }, { name: category.navLabel, path }]" display="sentence">
      <template #actions><UiBtn to="/growth-audit/">{{ category.cta }}</UiBtn></template>
    </BlocksPageHead>

    <section data-stage="problem" data-index="Challenges" class="sy wrap" aria-label="Challenges we solve">
      <div class="md:ml-[41.66%]">
        <p class="kicker mb-6" data-reveal>What gets in the way</p>
        <ol role="list">
          <li v-for="(ch, i) in category.challenges" :key="ch.title" class="grid gap-3 border-t border-rule py-7 md:grid-cols-[3.5rem_1fr]" data-reveal :style="{ '--d': `${i * 0.06}s` }">
            <span class="font-display text-3xl font-extrabold text-deep">{{ String(i + 1).padStart(2, '0') }}</span>
            <div><h2 class="d-sm">{{ ch.title }}</h2><p class="mt-2 max-w-[56ch] text-mute">{{ ch.text }}</p></div>
          </li>
        </ol>
      </div>
    </section>

    <section data-stage="solution" data-index="Services" class="chapter-ink sy" aria-labelledby="list-h">
      <div class="wrap">
        <p class="kicker mb-6 text-chloro" data-reveal>{{ list.length }} services</p>
        <UiRise id="list-h" :text="`The *${category.navLabel}* line`" class="d-lg" accent="text-chloro" />
        <div class="mt-14 md:w-[66%]"><BlocksServiceRow v-for="(s, i) in list" :key="s.slug" :service="s" :n="i" light /></div>
      </div>
    </section>

    <section data-stage="steps" data-index="System" class="sy wrap grid gap-12 md:grid-cols-12" aria-labelledby="sys-h">
      <div class="md:col-span-5">
        <p class="kicker mb-6" data-reveal>The connected system</p>
        <UiRise id="sys-h" :text="category.system.heading" class="d-md" accent="text-deep" />
        <p class="lede mt-6 text-mute" data-reveal>{{ category.system.text }}</p>
      </div>
      <ol class="md:col-span-6 md:col-start-7" role="list">
        <li v-for="p in processSteps" :key="p.n" class="grid grid-cols-[3rem_9rem_1fr] items-baseline gap-3 border-t border-rule py-4" data-reveal>
          <span class="meta text-mute">{{ p.n }}</span><span class="d-sm">{{ p.title }}</span><span class="text-[.95rem] text-mute">{{ p.text }}</span>
        </li>
      </ol>
    </section>

    <section v-if="work.length" data-stage="work" data-index="Work" class="sy wrap" aria-label="Related work">
      <UiRise text="Related *work*" class="d-md" accent="text-deep" />
      <div class="mt-12 grid gap-8 md:grid-cols-3"><WorkTile v-for="(w, i) in work" :key="w.slug" :item="w" :index="i" /></div>
    </section>

    <BlocksFaqChapter :items="category.faqs" :title="`${category.navLabel}|*questions.*`" />
    <BlocksCtaGrow />
  </div>
</template>
