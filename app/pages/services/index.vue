<script setup lang="ts">
import { categories, servicesIn, categoryPath, services } from '~/data/catalog'
import { FORMS } from '~/webgl/forms'

useStageContext({ form: 'organism' })
usePageSeo({
  title: 'eCommerce Growth Services for Marketplace Brands | Hive Ecommerce',
  description: 'Explore Hive Ecommerce services: Amazon and Walmart management, PPC, listings, creative, sourcing, marketplace expansion, operations and eCommerce technology.',
  path: '/services/', breadcrumbs: [{ name: 'Services', path: '/services/' }],
})
const q = ref('')
const filtered = computed(() => {
  const t = q.value.trim().toLowerCase()
  return categories.map(c => ({ c, items: servicesIn(c.slug).filter(s => !t || `${s.title} ${s.short} ${s.expertise.join(' ')} ${s.platforms.join(' ')}`.toLowerCase().includes(t)) })).filter(g => g.items.length)
})
const count = computed(() => filtered.value.reduce((n, g) => n + g.items.length, 0))
const ctx = useState('stage-ctx', () => ({ form: 0, seed: 0 }))
const hover = (slug: string) => { ctx.value = { form: (FORMS as any)[slug] ?? 0, seed: seedFrom(slug) } }
</script>

<template>
  <div>
    <BlocksPageHead title="Everything a brand|needs *to grow.*" kicker="Services" :intro="`${services.length} specialist services across ${categories.length} solution lines, connected by one plan, one team and one report.`" :crumbs="[{ name: 'Services', path: '/services/' }]">
      <template #actions><UiBtn to="/growth-audit/">Not sure? Get a free audit</UiBtn></template>
    </BlocksPageHead>

    <section data-stage="quiet" data-index="Directory" class="wrap pb-[var(--sy)]" aria-label="Service directory">
      <div class="sticky top-(--bar) z-20 -mx-(--gx) border-y border-rule bg-bone/85 px-(--gx) py-3 backdrop-blur-md">
        <label class="flex items-center gap-4">
          <span class="kicker shrink-0">Search</span>
          <input v-model="q" type="search" placeholder="e.g. PPC, A+ content, Walmart, sourcing" class="h-10 w-full border-0 bg-transparent text-[1.1rem] outline-none placeholder:text-mute">
          <span class="meta shrink-0 tabular-nums text-mute" aria-live="polite">{{ count }} services</span>
        </label>
      </div>
      <div v-for="g in filtered" :key="g.c.slug" class="grid gap-8 border-b border-rule py-14 md:grid-cols-12" @mouseenter="hover(g.c.slug)">
        <div class="md:col-span-4">
          <div class="md:sticky md:top-44">
            <h2 class="d-md">{{ g.c.navLabel }}</h2>
            <p class="mt-3 max-w-[34ch] text-mute">{{ g.c.short }}</p>
            <UiBtn :to="categoryPath(g.c.slug)" variant="text" class="mt-5">Overview</UiBtn>
          </div>
        </div>
        <div class="md:col-span-8"><BlocksServiceRow v-for="(s, i) in g.items" :key="s.slug" :service="s" :n="i" /></div>
      </div>
      <div v-if="!filtered.length" class="py-24 text-center">
        <p class="d-sm">Nothing matches “{{ q }}”.</p>
        <UiBtn variant="text" :arrow="false" class="mt-4" @click="q = ''">Clear search</UiBtn>
      </div>
    </section>
    <BlocksCtaGrow title="Not sure which|*you need?*" text="Most brands need two or three services working together. The free audit tells you where to start and what to leave for later." />
  </div>
</template>
