<script setup lang="ts">
import { resolveServices } from '~/data/catalog'

const route = useRoute()
const slug = String(route.params.slug)
const { data } = await useAsyncData(`industry-${slug}`, () => import('~/data/industries').then(m => m.industries.find(i => i.slug === slug && i.approval === 'approved') ?? null))
const ind = data.value
if (!ind) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
useStageContext({ form: 'organism', seed: seedFrom(slug) })
const path = `/industries/${slug}/`
const services = resolveServices(ind.services)
const crumbs = [{ name: 'Industries', path: '/industries/' }, { name: ind.title, path }]
usePageSeo({ title: ind.seo.title, description: ind.seo.description, path, breadcrumbs: crumbs })
</script>

<template>
  <div>
    <BlocksPageHead :title="ind.h1" kicker="Industry" :intro="ind.intro" :crumbs="crumbs" display="sentence">
      <template #actions><UiBtn to="/growth-audit/">Get a free growth audit</UiBtn></template>
    </BlocksPageHead>
    <section data-stage="problem" data-index="Challenges" class="sy wrap" aria-label="Category challenges">
      <div class="md:ml-[41.66%]">
        <p class="kicker mb-6" data-reveal>What makes {{ ind.title.toLowerCase() }} different</p>
        <ol role="list">
          <li v-for="(c, i) in ind.challenges" :key="c.title" class="grid gap-3 border-t border-rule py-7 md:grid-cols-[3.5rem_1fr]" data-reveal>
            <span class="font-display text-3xl font-extrabold text-deep">{{ String(i + 1).padStart(2, '0') }}</span>
            <div><h2 class="d-sm">{{ c.title }}</h2><p class="mt-2 text-mute">{{ c.text }}</p></div>
          </li>
        </ol>
      </div>
    </section>
    <section data-stage="solution" data-index="Nuances" class="chapter-ink sy" aria-labelledby="nu-h">
      <div class="wrap md:w-[70%] md:ml-0">
        <UiRise id="nu-h" text="What we *plan* for" class="d-md" accent="text-chloro" />
        <p class="mt-4 max-w-[60ch] text-mute-d" data-reveal>Requirements change. Where specialist regulatory advice is needed, we coordinate with qualified providers. We don’t give legal advice.</p>
        <ul class="mt-10" role="list"><li v-for="n in ind.nuances" :key="n" class="flex gap-4 border-t border-rule-d py-4 text-[1.05rem]" data-reveal><span class="hexclip mt-[.45em] size-2.5 shrink-0 bg-chloro" />{{ n }}</li></ul>
      </div>
    </section>
    <section data-stage="quiet" data-index="Services" class="sy wrap" aria-label="Relevant services">
      <p class="kicker mb-4">Relevant services</p>
      <BlocksServiceRow v-for="(s, i) in services" :key="s.category + s.slug" :service="s" :n="i" />
    </section>
    <BlocksFaqChapter :items="ind.faqs" />
    <BlocksCtaGrow />
  </div>
</template>
