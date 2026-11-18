<script setup lang="ts">
import { categories, servicesIn, categoryPath, servicePath, services } from '~/data/catalog'

usePageSeo({
  title: 'eCommerce Growth Services for Marketplace Brands | Hive Ecommerce',
  description: 'Explore Hive Ecommerce services: Amazon and Walmart management, PPC, listings, creative, sourcing, marketplace expansion, operations and eCommerce technology.',
  path: '/services/',
  breadcrumbs: [{ name: 'Services', path: '/services/' }],
})

const q = ref('')
const activeCat = ref<string>('all')
const filtered = computed(() => {
  const term = q.value.trim().toLowerCase()
  return categories
    .filter(c => activeCat.value === 'all' || c.slug === activeCat.value)
    .map(c => ({
      c,
      items: servicesIn(c.slug).filter(s => !term || `${s.title} ${s.short} ${s.expertise.join(' ')} ${s.platforms.join(' ')}`.toLowerCase().includes(term)),
    }))
    .filter(g => g.items.length)
})
const count = computed(() => filtered.value.reduce((n, g) => n + g.items.length, 0))
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="Services"
      title="Everything your brand needs|to *grow,* in one place."
      :intro="`${services.length} specialist services across ${categories.length} solution lines, all connected by one plan, one team and one report.`"
      :breadcrumbs="[{ name: 'Services', path: '/services/' }]"
    >
      <template #actions>
        <UiButton to="/growth-audit/">Not sure? Get a free audit</UiButton>
      </template>
    </BlocksPageHero>

    <section class="bg-paper-100 pb-[var(--section-y)]" aria-label="Service directory">
      <div class="container-x">
        <!-- Category navigation + search -->
        <div class="sticky top-[calc(var(--header-h)-1px)] z-20 -mx-(--gutter) border-y border-paper-300 bg-paper-100/90 px-(--gutter) py-4 backdrop-blur-xl">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter by solution line">
              <button
                type="button" class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors"
                :class="activeCat === 'all' ? 'bg-ink-900 text-paper-100' : 'shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'"
                :aria-pressed="activeCat === 'all'" @click="activeCat = 'all'"
              >All</button>
              <button
                v-for="c in categories" :key="c.slug" type="button"
                class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors"
                :class="activeCat === c.slug ? 'bg-ink-900 text-paper-100' : 'shadow-[inset_0_0_0_1px_var(--color-paper-300)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-900)]'"
                :aria-pressed="activeCat === c.slug" @click="activeCat = c.slug"
              >{{ c.navLabel }}</button>
            </div>
            <label class="relative block lg:w-72">
              <span class="sr-only">Search services</span>
              <UiIcon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute-400" />
              <input v-model="q" type="search" placeholder="Search services, e.g. PPC" class="h-11 w-full rounded-full border border-paper-300 bg-paper-50 pl-11 pr-4 text-sm outline-none focus:border-ink-900">
            </label>
          </div>
        </div>
        <p class="sr-only" aria-live="polite">{{ count }} services shown</p>

        <div v-for="g in filtered" :key="g.c.slug" class="grid gap-10 border-b border-paper-300 py-16 last:border-b-0 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <div class="lg:sticky lg:top-44">
              <UiHexTile :icon="g.c.icon" tone="signal" size="lg" />
              <h2 class="mt-6 text-h2">{{ g.c.navLabel }}</h2>
              <p class="mt-4 max-w-[38ch] text-mute-500">{{ g.c.short }}</p>
              <UiButton :to="categoryPath(g.c.slug)" variant="outline" size="sm" class="mt-6">Overview</UiButton>
            </div>
          </div>
          <ul class="lg:col-span-8" role="list">
            <li v-for="s in g.items" :key="s.slug" class="border-b border-paper-300 first:border-t">
              <NuxtLink :to="servicePath(s)" class="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 transition-[padding] duration-500 ease-(--ease-out-expo) hover:pl-3">
                <UiHexTile :icon="s.icon" size="sm" class="transition-colors group-hover:bg-ink-900! group-hover:text-signal-400!" />
                <span>
                  <span class="block text-[1.25rem] font-medium tracking-[-.02em]">{{ s.title }}</span>
                  <span class="mt-1 block text-mute-500">{{ s.short }}</span>
                </span>
                <UiIcon name="arrow-up-right" :size="22" class="text-mute-400 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-ink-900" />
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div v-if="!filtered.length" class="py-24 text-center">
          <p class="text-h3">No services match “{{ q }}”.</p>
          <button type="button" class="mt-4 font-medium text-signal-700 underline underline-offset-4" @click="q = ''; activeCat = 'all'">Clear filters</button>
        </div>
      </div>
    </section>

    <BlocksCtaBand title="Not sure which|service you *need?*" text="Most brands need two or three working together. Our free audit tells you where to start and what to leave for later." />
  </div>
</template>
