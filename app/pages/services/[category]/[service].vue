<script setup lang="ts">
import { getCategory, resolveServices, servicePath, categoryPath } from '~/data/catalog'
import { workItems } from '~/data/work-meta'
import { FORMS } from '~/webgl/forms'

const route = useRoute()
const c = String(route.params.category), s = String(route.params.service)
const { data } = await useAsyncData(`service-${c}-${s}`, () => import('~/data/services').then(m => m.getService(c, s) ?? null))
const category = getCategory(c)
const service = data.value
if (!category || !service) throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })

/* Visual storytelling: organism form = solution line; seed = this service.
   Archetype (Diagnostic / Blueprint / Exhibit) reorders and restyles chapters. */
const seed = seedFrom(`${c}/${s}`)
useStageContext({ form: (FORMS as any)[c] ?? 0, seed })
const archetype = (['diagnostic', 'blueprint', 'exhibit'] as const)[Math.floor(seed * 3)]!
const order = {
  diagnostic: ['problem', 'solution', 'process', 'deliverables'],
  blueprint: ['process', 'problem', 'solution', 'deliverables'],
  exhibit: ['solution', 'problem', 'process', 'deliverables'],
}[archetype]

const path = servicePath(service)
const related = resolveServices(service.related)
const work = workItems.filter(w => w.services.includes(`${c}/${s}`)).slice(0, 2)
const crumbs = [{ name: 'Services', path: '/services/' }, { name: category.navLabel, path: categoryPath(c) }, { name: service.navLabel || service.title, path }]

usePageSeo({ title: service.seo.title, description: service.seo.description, path, breadcrumbs: crumbs })
useSchemaOrg([{
  '@type': 'Service', name: service.title, description: service.intro, serviceType: service.title,
  provider: { '@id': '#identity' }, areaServed: ['US', 'GB', 'CA', 'EU', 'AU', 'AE'],
  audience: { '@type': 'BusinessAudience', audienceType: service.audience.join(', ') }, url: path,
}])
</script>

<template>
  <div>
    <BlocksPageHead :title="service.h1" :kicker="`${category.navLabel} · Service`" :intro="service.intro" :crumbs="crumbs" display="sentence" index="Overview">
      <template #actions>
        <UiBtn to="/growth-audit/">{{ service.cta }}</UiBtn>
        <UiBtn href="#inquire" variant="line" :arrow="false">Ask a question</UiBtn>
      </template>
      <ul class="relative z-10 mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-rule pt-5 text-sm text-mute" data-reveal style="--d:.7s">
        <li class="kicker">Platforms</li>
        <li v-for="p in service.platforms" :key="p">{{ p }}</li>
      </ul>
    </BlocksPageHead>

    <template v-for="k in order" :key="k">
      <!-- THE PROBLEM -->
      <section v-if="k === 'problem'" data-stage="problem" data-index="Problem" class="sy wrap relative" :aria-label="service.problem.heading">
        <div class="grid gap-12 md:grid-cols-12">
          <div class="md:col-span-5 md:col-start-7">
            <p class="kicker mb-6" data-reveal>The problem</p>
            <UiRise :text="service.problem.heading" class="d-md" />
          </div>
          <ol v-if="archetype !== 'exhibit'" class="md:col-span-6 md:col-start-7 md:row-start-2" role="list">
            <li v-for="(p, i) in service.problem.points" :key="i" class="grid grid-cols-[3.5rem_1fr] border-t border-rule py-6" data-reveal :style="{ '--d': `${i * 0.06}s` }">
              <span class="font-display text-3xl font-extrabold text-deep">{{ String(i + 1).padStart(2, '0') }}</span>
              <p class="lede">{{ p }}</p>
            </li>
          </ol>
          <div v-else class="grid gap-10 md:col-span-12 md:grid-cols-3">
            <blockquote v-for="(p, i) in service.problem.points" :key="i" class="serif text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.15]" data-reveal :style="{ '--d': `${i * 0.08}s` }">“{{ p }}”</blockquote>
          </div>
        </div>
      </section>

      <!-- OUR SOLUTION + WHAT'S INCLUDED -->
      <section v-else-if="k === 'solution'" data-stage="solution" data-index="Solution" class="chapter-ink relative sy" :aria-label="service.solution.heading">
        <div class="wrap grid gap-10 md:grid-cols-12">
          <div class="md:col-span-7">
            <p class="kicker mb-6 text-chloro" data-reveal>Our approach</p>
            <UiRise :text="service.solution.heading" class="d-md" accent="text-chloro" />
            <p class="lede mt-6 max-w-[52ch] text-mute-d" data-reveal>{{ service.solution.text }}</p>
          </div>
        </div>
        <div class="wrap mt-16">
          <p class="kicker mb-6 text-mute-d">What’s included</p>
          <!-- Diagnostic: grid -->
          <ul v-if="archetype === 'diagnostic'" class="grid gap-px bg-rule-d sm:grid-cols-2 lg:grid-cols-3" role="list">
            <li v-for="(it, i) in service.included" :key="it.title" class="bg-ink p-7" data-reveal :style="{ '--d': `${(i % 3) * 0.06}s` }">
              <span class="hexclip block h-3.5 w-3 bg-chloro" />
              <p class="d-sm mt-6">{{ it.title }}</p><p class="mt-2 text-mute-d">{{ it.text }}</p>
            </li>
          </ul>
          <!-- Blueprint: specification rows -->
          <ol v-else-if="archetype === 'blueprint'" role="list">
            <li v-for="(it, i) in service.included" :key="it.title" class="grid gap-2 border-t border-rule-d py-5 md:grid-cols-[4rem_1fr_1.4fr]" data-reveal>
              <span class="meta text-mute-d">{{ String(i + 1).padStart(2, '0') }}</span><p class="d-sm">{{ it.title }}</p><p class="text-mute-d">{{ it.text }}</p>
            </li>
          </ol>
          <!-- Exhibit: horizontal specimen strip -->
          <ul v-else class="-mx-(--gx) flex snap-x gap-4 overflow-x-auto px-(--gx) pb-4 [scrollbar-width:thin]" role="list" data-lenis-prevent>
            <li v-for="(it, i) in service.included" :key="it.title" class="flex min-h-64 w-[min(78vw,320px)] shrink-0 snap-start flex-col justify-between border border-rule-d p-6">
              <span class="font-display text-5xl font-extrabold text-ink-3">{{ String(i + 1).padStart(2, '0') }}</span>
              <div><p class="d-sm">{{ it.title }}</p><p class="mt-2 text-mute-d">{{ it.text }}</p></div>
            </li>
          </ul>
        </div>
      </section>

      <!-- PROCESS -->
      <section v-else-if="k === 'process'" data-stage="steps" data-index="Process" class="sy wrap relative" aria-label="Our process">
        <p class="kicker mb-6" data-reveal>How we deliver it</p>
        <UiRise :text="`Four moves,|*one* outcome.`" class="d-md" accent="text-deep" />
        <ol class="mt-14 grid gap-10 md:grid-cols-4" role="list">
          <li v-for="(p, i) in service.process" :key="p.title" class="relative border-t-2 border-ink pt-6" data-reveal :style="{ '--d': `${i * 0.08}s` }">
            <span class="hexclip absolute -top-[8px] left-0 size-3.5 bg-chloro" />
            <p class="meta text-mute">Step {{ i + 1 }}</p><h3 class="d-sm mt-2">{{ p.title }}</h3><p class="mt-3 text-mute">{{ p.text }}</p>
          </li>
        </ol>
      </section>

      <!-- DELIVERABLES + BENEFITS + EXPERTISE -->
      <section v-else-if="k === 'deliverables'" data-stage="deliver" data-index="Deliverables" class="sy wrap relative grid gap-14 md:grid-cols-12" aria-label="Deliverables">
        <div class="md:col-span-5 md:col-start-6">
          <p class="kicker mb-6" data-reveal>What you receive</p>
          <ul class="divide-y divide-rule border-y border-rule" role="list">
            <li v-for="d in service.deliverables" :key="d" class="flex gap-4 py-4 text-[1.05rem]" data-reveal><span class="hexclip mt-[.45em] size-2.5 shrink-0 bg-deep" />{{ d }}</li>
          </ul>
        </div>
        <div class="grid gap-8 md:col-span-6 md:col-start-6 sm:grid-cols-2">
          <div v-for="(b, i) in service.benefits" :key="b.title" data-reveal :style="{ '--d': `${i * 0.06}s` }">
            <h3 class="d-sm">{{ b.title }}</h3><p class="mt-2 text-mute">{{ b.text }}</p>
          </div>
        </div>
        <div class="md:col-span-6 md:col-start-6" data-reveal>
          <p class="kicker mb-3">Relevant expertise</p>
          <p class="text-[1.05rem]">{{ service.expertise.join(' · ') }}</p>
          <p class="kicker mb-3 mt-8">Best for</p>
          <p class="text-mute">{{ service.audience.join(' · ') }}</p>
        </div>
      </section>
    </template>

    <section v-if="work.length" data-stage="work" data-index="Work" class="sy wrap" aria-label="Related work">
      <div class="flex items-end justify-between gap-6"><UiRise text="Related *work*" class="d-md" accent="text-deep" /><UiBtn to="/work/" variant="text">All work</UiBtn></div>
      <div class="mt-12 grid gap-8 md:grid-cols-2"><WorkTile v-for="(w, i) in work" :key="w.slug" :item="w" :index="i" /></div>
    </section>

    <BlocksFaqChapter :items="service.faqs" :title="`${service.navLabel || service.title}|*questions.*`" />

    <section v-if="related.length" data-stage="quiet" data-index="Pairs with" class="wrap pb-[var(--sy)]" aria-label="Works best with">
      <p class="kicker mb-4">Works best with</p>
      <BlocksServiceRow v-for="(r, i) in related" :key="r.category + r.slug" :service="r" :n="i" />
    </section>

    <section id="inquire" data-stage="quietInk" data-index="Ask" class="chapter-ink sy scroll-mt-10" aria-label="Ask a specialist">
      <div class="wrap grid gap-14 md:grid-cols-12">
        <div class="md:col-span-5">
          <UiRise :text="`Talk to us about|*${service.navLabel || service.title}.*`" class="d-md" accent="text-chloro" />
          <p class="lede mt-6 text-mute-d">Send a short note and a strategist will reply with next steps. Want the full picture? Request a free growth audit instead.</p>
          <UiBtn to="/growth-audit/" variant="line-light" class="mt-8">Free growth audit</UiBtn>
        </div>
        <div class="md:col-span-6 md:col-start-7"><FormLeadForm form-key="service-inquiry" :context="{ service: service.title }" compact light /></div>
      </div>
    </section>
  </div>
</template>
