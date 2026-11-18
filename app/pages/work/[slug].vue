<script setup lang="ts">
import { getWork, workItems, workCategoryLabel } from '~/data/work-meta'
import { resolveServices } from '~/data/catalog'

const route = useRoute()
const item = getWork(String(route.params.slug))
if (!item) throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })

const path = `/work/${item.slug}/`
const services = resolveServices(item.services)
const idx = workItems.findIndex(w => w.slug === item.slug)
const next = workItems[(idx + 1) % workItems.length]!

usePageSeo({
  title: item.seo.title,
  description: item.seo.description,
  path,
  breadcrumbs: [{ name: 'Our Work', path: '/work/' }, { name: item.title, path }],
})
useSchemaOrg([{ '@type': 'CreativeWork', name: item.title, description: item.summary, creator: { '@id': '#identity' }, dateCreated: item.year }])

const lightbox = ref<number | null>(null)
</script>

<template>
  <div>
    <section data-hero class="bg-paper-100 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      <div class="container-x">
        <UiBreadcrumbs :items="[{ name: 'Our Work', path: '/work/' }, { name: item.title, path }]" class="mb-10" />
        <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-8">
            <p class="eyebrow mb-6 flex flex-wrap items-center gap-3 text-signal-700">
              {{ workCategoryLabel[item.category] }}
              <span v-if="item.kind === 'demo'" class="rounded-xs bg-ink-900 px-2 py-1 text-[.65rem] text-signal-400">Demo concept</span>
            </p>
            <UiSplitText tag="h1" :text="item.title" class="text-display-lg" />
          </div>
          <dl class="grid grid-cols-2 gap-6 lg:col-span-4">
            <div><dt class="eyebrow text-mute-500">Brand</dt><dd class="mt-1 font-medium">{{ item.client }}</dd></div>
            <div><dt class="eyebrow text-mute-500">Year</dt><dd class="mt-1 font-medium">{{ item.year }}</dd></div>
          </dl>
        </div>
        <p v-if="item.kind === 'demo'" class="mt-8 max-w-[70ch] rounded-md border border-dashed border-signal-700 bg-paper-50 p-4 text-sm text-mute-500">
          This is a <strong class="text-ink-900">demo concept</strong> created by Hive Ecommerce to show our design approach. The brand is fictional and no results are claimed.
        </p>
      </div>
    </section>

    <section class="bg-paper-100 py-12">
      <div class="container-x">
        <button type="button" class="block w-full overflow-hidden rounded-lg" data-cursor="Zoom" aria-label="Open image in full screen" @click="lightbox = 0">
          <div class="aspect-[4/5] md:aspect-[16/9]"><BlocksWorkArt :item="item" :variant="0" /></div>
        </button>
      </div>
    </section>

    <section class="section-y bg-paper-100 pt-8!">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="eyebrow text-mute-500">Overview</p>
          <p class="mt-4 text-lead">{{ item.summary }}</p>
          <div v-if="services.length" class="mt-10">
            <p class="eyebrow text-mute-500">Services</p>
            <ul class="mt-4 space-y-2">
              <li v-for="s in services" :key="s.slug"><NuxtLink :to="`/services/${s.category}/${s.slug}/`" class="font-medium text-signal-700 hover:underline">{{ s.title }}</NuxtLink></li>
            </ul>
          </div>
        </div>
        <div class="lg:col-span-7 lg:col-start-6">
          <h2 class="text-h3">The challenge</h2>
          <p class="mt-4 text-mute-500">{{ item.challenge }}</p>
          <h2 class="mt-12 text-h3">Our approach</h2>
          <ol class="mt-6 space-y-5">
            <li v-for="(a, i) in item.approach" :key="i" class="flex gap-5 border-t border-paper-300 pt-5">
              <span class="font-mono text-sm text-signal-700">0{{ i + 1 }}</span><span>{{ a }}</span>
            </li>
          </ol>
          <template v-if="item.outcome">
            <h2 class="mt-12 text-h3">Outcome</h2>
            <p class="mt-4 text-mute-500">{{ item.outcome }}</p>
          </template>
        </div>
      </div>
      <div class="container-x mt-16 grid gap-6 md:grid-cols-2">
        <button v-for="n in [1, 2]" :key="n" type="button" class="block overflow-hidden rounded-lg" data-cursor="Zoom" :aria-label="`Open image ${n + 1} in full screen`" @click="lightbox = n">
          <div class="aspect-[4/5]"><BlocksWorkArt :item="item" :variant="n" /></div>
        </button>
      </div>
    </section>

    <NuxtLink :to="`/work/${next.slug}/`" class="on-dark group block bg-ink-900 text-paper-100" data-cursor="Next">
      <div class="container-x flex items-end justify-between gap-6 py-[clamp(4rem,10vw,8rem)]">
        <div>
          <p class="eyebrow text-signal-400">Next project</p>
          <p class="mt-4 text-display-lg transition-colors duration-500 group-hover:text-signal-400">{{ next.title }}</p>
        </div>
        <UiIcon name="arrow-right" :size="56" class="shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
      </div>
    </NuxtLink>

    <Teleport to="body">
      <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <div v-if="lightbox !== null" class="fixed inset-0 z-[90] grid place-items-center bg-ink-950/95 p-4" role="dialog" aria-modal="true" aria-label="Image viewer" @click.self="lightbox = null" @keydown.esc="lightbox = null">
          <div class="h-[85vh] max-w-[90vw] overflow-hidden rounded-lg" style="aspect-ratio: 4/5"><BlocksWorkArt :item="item" :variant="lightbox" /></div>
          <button type="button" class="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-paper-100 text-ink-900" aria-label="Close image viewer" autofocus @click="lightbox = null"><UiIcon name="close" /></button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
