<script setup lang="ts">
import { getWork, workItems, workCategoryLabel } from '~/data/work-meta'
import { resolveServices } from '~/data/catalog'

const route = useRoute()
const item = getWork(String(route.params.slug))
if (!item) throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
useStageContext({ form: 'creative', seed: seedFrom(item.slug) })
const path = `/work/${item.slug}/`
const services = resolveServices(item.services)
const next = workItems[(workItems.findIndex(w => w.slug === item.slug) + 1) % workItems.length]!
const crumbs = [{ name: 'Work', path: '/work/' }, { name: item.client, path }]
usePageSeo({ title: item.seo.title, description: item.seo.description, path, breadcrumbs: crumbs })
useSchemaOrg([{ '@type': 'CreativeWork', name: item.title, description: item.summary, creator: { '@id': '#identity' }, dateCreated: item.year }])
const lightbox = ref<number | null>(null)
</script>

<template>
  <div>
    <section data-hero data-stage="quiet" data-index="Project" class="wrap pt-[calc(var(--bar)+4rem)]" aria-labelledby="w-h">
      <UiCrumbs :items="crumbs" class="mb-10" />
      <div class="grid gap-10 md:grid-cols-12 md:items-end">
        <div class="md:col-span-8">
          <p class="kicker mb-6 flex items-center gap-3 text-deep" data-reveal style="--d:.2s">{{ workCategoryLabel[item.category] }}<span v-if="item.kind === 'demo'" class="bg-ink px-2 py-1 text-[.62rem] text-chloro">Demo concept</span></p>
          <UiRise id="w-h" tag="h1" :text="item.client" class="d-xl" />
          <p class="lede mt-6 max-w-[52ch] text-mute" data-reveal style="--d:.4s">{{ item.title }}</p>
        </div>
        <dl class="grid grid-cols-2 gap-6 md:col-span-4">
          <div><dt class="kicker text-mute">Year</dt><dd class="mt-1 font-bold">{{ item.year }}</dd></div>
          <div><dt class="kicker text-mute">Type</dt><dd class="mt-1 font-bold">{{ item.kind === 'demo' ? 'Concept' : 'Client' }}</dd></div>
        </dl>
      </div>
      <p v-if="item.kind === 'demo'" class="mt-8 max-w-[70ch] border-l-2 border-deep pl-4 text-sm text-mute">A <strong class="text-ink">demo concept</strong> created by Hive Ecommerce to show our design approach. The brand is fictional and no results are claimed.</p>
      <button type="button" class="mt-12 block w-full" data-cursor="Zoom" aria-label="Open image full screen" @click="lightbox = 0"><div class="aspect-[4/5] md:aspect-[16/9]"><WorkVisual :item="item" :variant="0" /></div></button>
    </section>
    <section data-stage="deliver" data-index="Story" class="sy wrap grid gap-14 md:grid-cols-12" aria-label="Project story">
      <div class="md:col-span-6 md:col-start-6">
        <p class="kicker mb-4">Overview</p><p class="essay text-[clamp(1.5rem,2.6vw,2.6rem)]!">{{ item.summary }}</p>
        <h2 class="d-sm mt-14">The challenge</h2><p class="mt-3 text-mute">{{ item.challenge }}</p>
        <h2 class="d-sm mt-12">Our approach</h2>
        <ol class="mt-4"><li v-for="(a, i) in item.approach" :key="i" class="grid grid-cols-[3rem_1fr] border-t border-rule py-4"><span class="meta text-mute">0{{ i + 1 }}</span><span>{{ a }}</span></li></ol>
        <template v-if="item.outcome"><h2 class="d-sm mt-12">Outcome</h2><p class="mt-3 text-mute">{{ item.outcome }}</p></template>
        <template v-if="services.length"><p class="kicker mb-3 mt-12">Services</p><BlocksServiceRow v-for="(s, i) in services" :key="s.slug" :service="s" :n="i" /></template>
      </div>
      <div class="grid gap-6 md:col-span-12 md:grid-cols-2">
        <button v-for="n in [1, 2]" :key="n" type="button" class="block" data-cursor="Zoom" :aria-label="`Open image ${n + 1} full screen`" @click="lightbox = n"><div class="aspect-[4/5]"><WorkVisual :item="item" :variant="n" /></div></button>
      </div>
    </section>
    <NuxtLink :to="`/work/${next.slug}/`" data-stage="quietInk" data-index="Next" class="chapter-ink group block" data-cursor="Next">
      <div class="wrap flex items-end justify-between gap-6 py-[clamp(5rem,12vw,10rem)]">
        <div><p class="kicker text-chloro">Next project</p><p class="d-xl mt-4 transition-colors group-hover:text-chloro">{{ next.client }}</p></div>
        <UiIcon name="arrow" :size="64" class="shrink-0 transition-transform duration-500 group-hover:translate-x-3" />
      </div>
    </NuxtLink>
    <Teleport to="body">
      <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <div v-if="lightbox !== null" class="fixed inset-0 z-[95] grid place-items-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label="Image viewer" @click.self="lightbox = null" @keydown.esc="lightbox = null">
          <div class="aspect-[4/5] h-[85vh] max-w-[90vw]"><WorkVisual :item="item" :variant="lightbox" /></div>
          <button type="button" class="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-bone text-ink" aria-label="Close image viewer" autofocus @click="lightbox = null"><UiIcon name="close" /></button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
