<script setup lang="ts">
import { getService, servicePath } from '~/data/catalog'

const route = useRoute()
const slug = String(route.params.slug)
const { data: post } = await useAsyncData(`insight-${slug}`, () => queryCollection('insights').path(`/insights/${slug}`).first())
if (!post.value || post.value.approval !== 'approved') throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })

const p = post.value
const path = `/insights/${slug}/`
const [cat, svc] = p.service.split('/')
const service = cat && svc ? getService(cat, svc) : undefined

const { data: related } = await useAsyncData(`insight-rel-${slug}`, () =>
  queryCollection('insights').where('approval', '=', 'approved').where('path', '<>', p.path).order('date', 'DESC').limit(2)
    .select('path', 'title', 'description', 'category', 'date', 'readingTime').all(),
)

usePageSeo({
  title: p.title,
  description: p.description,
  path,
  type: 'article',
  breadcrumbs: [{ name: 'Insights', path: '/insights/' }, { name: p.title, path }],
})
useSchemaOrg([
  defineArticle({
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: { '@type': 'Organization', name: p.author },
  }),
])
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
const toc = computed(() => (p.body as any)?.toc?.links ?? [])
const { $lenis } = useNuxtApp()
const go = (id: string) => $lenis?.scrollTo(`#${id}`)
</script>

<template>
  <article>
    <header data-hero class="bg-paper-100 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))] pb-12">
      <div class="container-x">
        <UiBreadcrumbs :items="[{ name: 'Insights', path: '/insights/' }, { name: p.category, path }]" class="mb-10" />
        <p class="eyebrow mb-6 text-signal-700">{{ p.category }}</p>
        <UiSplitText tag="h1" :text="p.title" class="max-w-[22ch] text-[clamp(2.25rem,4.6vw,4.5rem)] font-medium leading-[1.02] tracking-[-.04em]" />
        <p class="mt-6 max-w-[62ch] text-lead text-mute-500">{{ p.description }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-paper-300 pt-6 text-sm text-mute-500">
          <span class="flex items-center gap-2"><span class="hex-clip h-6 w-5 bg-ink-900" aria-hidden="true" />{{ p.author }}</span>
          <span>Published <time :datetime="p.date">{{ fmt(p.date) }}</time></span>
          <span v-if="p.updated">Updated <time :datetime="p.updated">{{ fmt(p.updated) }}</time></span>
          <span>{{ p.readingTime }} min read</span>
        </div>
      </div>
    </header>

    <div class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <aside v-if="toc.length" class="lg:col-span-3" aria-label="Table of contents">
          <div class="lg:sticky lg:top-28">
            <p class="eyebrow text-mute-500">On this page</p>
            <ol class="mt-4 space-y-2 border-l border-paper-300 text-sm">
              <li v-for="l in toc" :key="l.id"><a :href="`#${l.id}`" class="-ml-px block border-l border-transparent pl-4 text-mute-500 hover:border-ink-900 hover:text-ink-900" @click.prevent="go(l.id)">{{ l.text }}</a></li>
            </ol>
            <div v-if="service" class="mt-10 hidden rounded-lg bg-ink-900 p-6 text-paper-100 lg:block">
              <p class="eyebrow text-signal-400">Related service</p>
              <p class="mt-3 font-medium">{{ service.title }}</p>
              <NuxtLink :to="servicePath(service)" class="mt-4 inline-flex items-center gap-2 text-sm text-signal-400 hover:underline">Explore {{ service.navLabel || service.title }} <UiIcon name="arrow-right" :size="14" /></NuxtLink>
            </div>
          </div>
        </aside>
        <div class="prose-hive lg:col-span-8 lg:col-start-5">
          <ContentRenderer :value="p" />
          <hr>
          <p class="text-sm text-mute-500">This article is general information, not legal, tax or financial advice. Marketplace policies change; always confirm details in official documentation.</p>
        </div>
      </div>
    </div>

    <section v-if="service" class="on-dark bg-ink-900 py-16 text-paper-100">
      <div class="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="eyebrow text-signal-400">Want help with this?</p>
          <p class="mt-3 text-h3">{{ service.title }}: {{ service.short }}</p>
        </div>
        <UiButton :to="servicePath(service)" variant="signal">Explore the service</UiButton>
      </div>
    </section>

    <section v-if="related?.length" class="section-y bg-paper-200" aria-labelledby="rel-title">
      <div class="container-x">
        <h2 id="rel-title" class="text-h2">Keep reading</h2>
        <div class="mt-10 grid gap-5 md:grid-cols-2">
          <BlocksInsightCard v-for="r in related" :key="r.path" :post="r" />
        </div>
      </div>
    </section>
    <BlocksCtaBand />
  </article>
</template>
