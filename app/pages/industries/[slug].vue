<script setup lang="ts">
import { resolveServices } from '~/data/catalog'

definePageMeta({ theme: 'dark' })
const route = useRoute()
const slug = String(route.params.slug)
const { data } = await useAsyncData(`industry-${slug}`, () =>
  import('~/data/industries').then(m => m.industries.find(i => i.slug === slug && i.approval === 'approved') ?? null),
)
const ind = data.value
if (!ind) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const path = `/industries/${ind.slug}/`
const services = resolveServices(ind.services)
usePageSeo({
  title: ind.seo.title,
  description: ind.seo.description,
  path,
  breadcrumbs: [{ name: 'Industries', path: '/industries/' }, { name: ind.title, path }],
})
</script>

<template>
  <div>
    <BlocksPageHero
      dark eyebrow="Industry" :title="ind.h1" :intro="ind.intro"
      :breadcrumbs="[{ name: 'Industries', path: '/industries/' }, { name: ind.title, path }]"
    >
      <template #actions><UiButton to="/growth-audit/" variant="signal">Get a Free Growth Audit</UiButton></template>
    </BlocksPageHero>

    <section class="section-y bg-paper-100" aria-labelledby="ich-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">Category challenges</p>
        <h2 id="ich-title" class="text-h2">What makes {{ ind.title.toLowerCase() }} different</h2>
        <div class="mt-14 grid gap-5 md:grid-cols-3">
          <div v-for="(c, i) in ind.challenges" :key="c.title" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-lg border border-paper-300 bg-paper-50 p-8">
            <p class="eyebrow text-mute-500">0{{ i + 1 }}</p>
            <h3 class="mt-8 text-h3">{{ c.title }}</h3>
            <p class="mt-3 text-mute-500">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="on-dark section-y bg-ink-900 text-paper-100" aria-labelledby="nu-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="eyebrow mb-6 text-signal-400">What we plan for</p>
          <h2 id="nu-title" class="text-h2">Category nuances</h2>
          <p class="mt-6 text-mute-300">Compliance requirements change. Where specialist regulatory advice is needed, we coordinate with qualified providers. We do not give legal advice.</p>
        </div>
        <ul class="grid gap-3 lg:col-span-7 lg:col-start-6" role="list">
          <li v-for="(n, i) in ind.nuances" :key="i" data-reveal class="flex gap-4 rounded-md border border-ink-700 bg-ink-800 p-5">
            <span class="hex-clip mt-1 h-4 w-3.5 shrink-0 bg-signal-400" aria-hidden="true" />{{ n }}
          </li>
        </ul>
      </div>
    </section>

    <section class="section-y bg-paper-200" aria-labelledby="isv-title">
      <div class="container-x">
        <h2 id="isv-title" class="text-h2">Relevant services</h2>
        <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <BlocksServiceCard v-for="s in services" :key="s.category + s.slug" :service="s" />
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-100" aria-labelledby="ifaq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4"><h2 id="ifaq-title" class="text-h2">FAQs</h2></div>
        <div class="lg:col-span-8"><UiFaqList :items="ind.faqs" /></div>
      </div>
    </section>
    <BlocksCtaBand />
  </div>
</template>
