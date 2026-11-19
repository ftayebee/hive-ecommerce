<script setup lang="ts">
import { getService, servicePath } from '~/data/catalog'

const route = useRoute()
const slug = String(route.params.slug)
const { data: post } = await useAsyncData(`insight-${slug}`, () => queryCollection('insights').path(`/insights/${slug}`).first())
if (!post.value || post.value.approval !== 'approved') throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const p = post.value
useStageContext({ form: 'organism', seed: seedFrom(slug) })
const path = `/insights/${slug}/`
const [cat, svc] = p.service.split('/')
const service = cat && svc ? getService(cat, svc) : undefined
const { data: related } = await useAsyncData(`insight-rel-${slug}`, () =>
  queryCollection('insights').where('approval', '=', 'approved').where('path', '<>', p.path).order('date', 'DESC').limit(3).select('path', 'title', 'category', 'readingTime').all())
const crumbs = [{ name: 'Insights', path: '/insights/' }, { name: p.category, path }]
usePageSeo({ title: p.title, description: p.description, path, type: 'article', breadcrumbs: crumbs })
useSchemaOrg([defineArticle({ '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated ?? p.date, author: { '@type': 'Organization', name: p.author } })])
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
const toc = computed(() => (p.body as any)?.toc?.links ?? [])
const { $smooth } = useNuxtApp()
</script>

<template>
  <article>
    <header data-hero data-stage="quiet" data-index="Article" class="wrap pb-14 pt-[calc(var(--bar)+4rem)]">
      <UiCrumbs :items="crumbs" class="mb-10" />
      <p class="kicker mb-6 text-deep" data-reveal style="--d:.2s">{{ p.category }}</p>
      <UiRise tag="h1" :text="p.title" class="max-w-[22ch] font-display text-[clamp(2.3rem,4.8vw,4.8rem)] font-extrabold leading-[.98] tracking-[-.035em]" />
      <p class="lede mt-6 max-w-[62ch] text-mute" data-reveal style="--d:.4s">{{ p.description }}</p>
      <p class="meta mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t border-rule pt-5 text-mute"><span>{{ p.author }}</span><span>Published <time :datetime="p.date">{{ fmt(p.date) }}</time></span><span v-if="p.updated">Updated <time :datetime="p.updated">{{ fmt(p.updated) }}</time></span><span>{{ p.readingTime }} min read</span></p>
    </header>
    <div data-stage="quiet" data-index="Read" class="wrap grid gap-12 pb-[var(--sy)] lg:grid-cols-12">
      <aside v-if="toc.length" class="lg:col-span-3" aria-label="Table of contents">
        <div class="lg:sticky lg:top-28">
          <p class="kicker text-mute">On this page</p>
          <ol class="mt-4 space-y-2 text-sm"><li v-for="l in toc" :key="l.id"><a :href="`#${l.id}`" class="text-mute hover:text-ink" @click.prevent="$smooth?.to(`#${l.id}`)">{{ l.text }}</a></li></ol>
          <NuxtLink v-if="service" :to="servicePath(service)" class="ink mt-10 hidden p-6 lg:block"><p class="kicker text-chloro">Related service</p><p class="d-sm mt-3">{{ service.title }}</p><p class="mt-3 text-sm text-chloro underline underline-offset-4">Explore {{ service.navLabel || service.title }}</p></NuxtLink>
        </div>
      </aside>
      <div class="prose-hive lg:col-span-7 lg:col-start-5">
        <ContentRenderer :value="p" />
        <hr>
        <p class="text-sm text-mute">General information, not legal, tax or financial advice. Marketplace policies change; always confirm details in official documentation.</p>
      </div>
    </div>
    <section v-if="related?.length" data-stage="quiet" data-index="More" class="wrap pb-[var(--sy)]" aria-label="Keep reading">
      <p class="kicker mb-4">Keep reading</p>
      <NuxtLink v-for="r in related" :key="r.path" :to="`${r.path}/`" class="group flex items-baseline justify-between gap-6 border-b border-rule py-6"><span class="d-sm group-hover:text-deep">{{ r.title }}</span><span class="meta shrink-0 text-mute">{{ r.readingTime }} min</span></NuxtLink>
    </section>
    <BlocksCtaGrow v-if="service" :title="`Want help with|*${(service.navLabel || service.title).toLowerCase()}?*`" :to="servicePath(service)" :cta="`Explore ${service.navLabel || service.title}`" />
    <BlocksCtaGrow v-else />
  </article>
</template>
