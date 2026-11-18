<script setup lang="ts">
import { getCategory, resolveServices, servicePath, categoryPath } from '~/data/catalog'
import { workItems } from '~/data/work-meta'

definePageMeta({ theme: 'dark' })
const route = useRoute()
const c = String(route.params.category)
const s = String(route.params.service)
// Full copy is loaded at prerender time and shipped via the page payload only.
const { data } = await useAsyncData(`service-${c}-${s}`, () =>
  import('~/data/services').then(m => m.getService(c, s) ?? null),
)
const category = getCategory(c)
const service = data.value
if (!category || !service) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

const path = servicePath(service)
const related = resolveServices(service.related)
const relatedWork = workItems.filter(w => w.services.includes(`${service.category}/${service.slug}`)).slice(0, 2)

usePageSeo({
  title: service.seo.title,
  description: service.seo.description,
  path,
  breadcrumbs: [
    { name: 'Services', path: '/services/' },
    { name: category.navLabel, path: categoryPath(category.slug) },
    { name: service.title, path },
  ],
})
useSchemaOrg([
  {
    '@type': 'Service',
    name: service.title,
    description: service.intro,
    serviceType: service.title,
    provider: { '@id': '#identity' },
    areaServed: ['US', 'GB', 'CA', 'EU', 'AU'],
    audience: { '@type': 'BusinessAudience', audienceType: service.audience.join(', ') },
    url: path,
  },
])
</script>

<template>
  <div>
    <!-- Hero -->
    <BlocksPageHero
      dark
      :eyebrow="category.navLabel"
      :title="service.h1"
      :intro="service.intro"
      :breadcrumbs="[{ name: 'Services', path: '/services/' }, { name: category.navLabel, path: categoryPath(category.slug) }, { name: service.title, path }]"
    >
      <template #actions>
        <UiButton to="/growth-audit/" variant="signal">{{ service.cta }}</UiButton>
        <UiButton href="#inquire" variant="outline-dark" :icon="false">Ask a question</UiButton>
      </template>
      <div data-reveal style="--d:.4s" class="mt-14 flex flex-wrap gap-2 border-t border-ink-700 pt-8">
        <span class="eyebrow mr-3 self-center text-mute-400">Platforms</span>
        <span v-for="p in service.platforms" :key="p" class="rounded-full border border-ink-700 px-3.5 py-1.5 text-sm text-mute-300">{{ p }}</span>
      </div>
    </BlocksPageHero>

    <!-- Problem -->
    <section class="section-y bg-paper-100" aria-labelledby="problem-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p data-reveal class="eyebrow mb-6 text-signal-700">The problem</p>
          <UiSplitText id="problem-title" tag="h2" :text="service.problem.heading" class="text-h2" />
        </div>
        <ul class="grid gap-4 lg:col-span-6 lg:col-start-7" role="list">
          <li v-for="(p, i) in service.problem.points" :key="i" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="flex gap-5 border-b border-paper-300 pb-5">
            <span class="eyebrow mt-1.5 text-mute-500">0{{ i + 1 }}</span>
            <p class="text-[1.15rem] leading-relaxed">{{ p }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Solution + included -->
    <section class="on-dark section-y relative overflow-hidden bg-ink-900 text-paper-100" aria-labelledby="solution-title">
      <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-60" />
      <div class="container-x relative">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p data-reveal class="eyebrow mb-6 text-signal-400">Our solution</p>
            <UiSplitText id="solution-title" tag="h2" :text="service.solution.heading" class="text-h2" />
          </div>
          <p data-reveal class="text-lead text-mute-300 lg:col-span-5">{{ service.solution.text }}</p>
        </div>
        <h3 class="eyebrow mb-6 mt-20 text-mute-400">What’s included</h3>
        <ul class="grid gap-px overflow-hidden rounded-lg border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-3" role="list">
          <li v-for="(it, i) in service.included" :key="it.title" data-reveal :style="{ '--d': `${(i % 3) * 0.06}s` }" class="bg-ink-900 p-7 transition-colors duration-500 hover:bg-ink-800">
            <UiIcon name="check" :size="20" class="text-signal-400" :stroke="2" />
            <p class="mt-5 text-[1.2rem] font-medium tracking-[-.015em]">{{ it.title }}</p>
            <p class="mt-2 text-mute-300">{{ it.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Process -->
    <section class="section-y bg-paper-100" aria-labelledby="sp-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">Our process</p>
        <UiSplitText id="sp-title" tag="h2" text="How we *deliver* it." class="text-h2 [&_.serif-accent]:text-signal-700" />
        <ol class="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4" role="list">
          <li v-for="(s, i) in service.process" :key="s.title" data-reveal :style="{ '--d': `${i * 0.08}s` }" class="relative">
            <div class="flex items-center gap-4">
              <span class="hex-clip grid h-14 w-12 place-items-center bg-ink-900 font-mono text-sm text-signal-400">0{{ i + 1 }}</span>
              <span v-if="i < service.process.length - 1" aria-hidden="true" class="hidden h-px flex-1 bg-paper-300 lg:block" />
            </div>
            <h3 class="mt-6 text-h3">{{ s.title }}</h3>
            <p class="mt-3 text-mute-500">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Deliverables + benefits -->
    <section class="section-y bg-paper-200" aria-labelledby="del-title">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p data-reveal class="eyebrow mb-6 text-signal-700">Deliverables</p>
          <UiSplitText id="del-title" tag="h2" text="What you *receive.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
          <ul class="mt-10 space-y-4" role="list">
            <li v-for="d in service.deliverables" :key="d" data-reveal class="flex gap-4 rounded-md bg-paper-50 p-5">
              <span class="hex-clip mt-0.5 h-5 w-[18px] shrink-0 bg-signal-400" aria-hidden="true" />
              <span>{{ d }}</span>
            </li>
          </ul>
        </div>
        <div class="lg:col-span-6 lg:col-start-7">
          <p data-reveal class="eyebrow mb-6 text-signal-700">Key benefits</p>
          <div class="grid gap-5">
            <div v-for="(b, i) in service.benefits" :key="b.title" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="border-t border-paper-300 pt-6">
              <h3 class="text-h3">{{ b.title }}</h3>
              <p class="mt-2 text-mute-500">{{ b.text }}</p>
            </div>
          </div>
          <div class="mt-12 rounded-lg border border-paper-300 bg-paper-50 p-7">
            <p class="eyebrow text-mute-500">Relevant expertise</p>
            <ul class="mt-4 flex flex-wrap gap-2" role="list">
              <li v-for="e in service.expertise" :key="e" class="rounded-full bg-paper-200 px-3.5 py-1.5 text-sm">{{ e }}</li>
            </ul>
            <p class="eyebrow mt-7 text-mute-500">Best for</p>
            <ul class="mt-3 space-y-1.5 text-mute-500" role="list">
              <li v-for="a in service.audience" :key="a" class="flex gap-2"><UiIcon name="check" :size="18" class="mt-0.5 shrink-0 text-signal-700" />{{ a }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Related work -->
    <section v-if="relatedWork.length" class="section-y bg-paper-100" aria-labelledby="rw-title">
      <div class="container-x">
        <div class="flex items-end justify-between gap-6">
          <h2 id="rw-title" class="text-h2">Related work</h2>
          <NuxtLink to="/work/" class="hidden font-medium text-signal-700 hover:underline sm:inline">All work →</NuxtLink>
        </div>
        <div class="mt-12 grid gap-8 md:grid-cols-2">
          <BlocksWorkCard v-for="(w, i) in relatedWork" :key="w.slug" :item="w" :index="i" />
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-y bg-paper-100" :class="relatedWork.length ? 'pt-0!' : ''" aria-labelledby="sfaq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p data-reveal class="eyebrow mb-6 text-signal-700">FAQs</p>
          <h2 id="sfaq-title" class="text-h2">{{ service.title }} questions</h2>
        </div>
        <div class="lg:col-span-8"><UiFaqList :items="service.faqs" /></div>
      </div>
    </section>

    <!-- Works best with -->
    <section v-if="related.length" class="bg-paper-200 py-[clamp(4rem,8vw,7rem)]" aria-labelledby="wbw-title">
      <div class="container-x">
        <h2 id="wbw-title" class="text-h3">Works best with</h2>
        <div class="mt-8 grid gap-5 md:grid-cols-3">
          <BlocksServiceCard v-for="r in related" :key="r.slug + r.category" :service="r" />
        </div>
      </div>
    </section>

    <!-- Inline inquiry -->
    <section id="inquire" class="on-dark section-y scroll-mt-20 bg-ink-900 text-paper-100" aria-labelledby="inq-title">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="eyebrow mb-6 text-signal-400">Talk to a specialist</p>
          <UiSplitText id="inq-title" tag="h2" :text="`Let’s talk about|*${service.navLabel || service.title}.*`" class="text-h2 [&_.serif-accent]:text-signal-400" />
          <p class="mt-6 text-lead text-mute-300">Send a short note and a strategist will reply with next steps. Prefer a full review? Request a free growth audit instead.</p>
          <UiButton to="/growth-audit/" variant="outline-dark" class="mt-8">Get a Free Growth Audit</UiButton>
        </div>
        <div class="lg:col-span-6 lg:col-start-7">
          <FormContactForm :service="service.title" form-type="service-inquiry" compact dark />
        </div>
      </div>
    </section>
  </div>
</template>
