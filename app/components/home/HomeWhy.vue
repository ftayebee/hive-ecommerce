<script setup lang="ts">
const rows = [
  { topic: 'Ownership', typical: 'Tasks split across freelancers and tools, with no one accountable for the outcome.', hive: 'A named strategist owns your growth plan and coordinates every specialist.' },
  { topic: 'Advertising goal', typical: 'Optimizes ACoS in isolation, often at the expense of growth or margin.', hive: 'Plans around TACoS, contribution margin and organic rank together.' },
  { topic: 'Reporting', typical: 'Exports and screenshots with little context.', hive: 'A live dashboard plus a monthly business review in plain language.' },
  { topic: 'Creative', typical: 'Template images and copy produced in isolation from the ads.', hive: 'Listing, A+ and store creative briefed from search and conversion data.' },
  { topic: 'Scope', typical: 'Dozens of à-la-carte tasks and surprise add-ons.', hive: 'A defined scope after an audit, with three clear engagement models.' },
  { topic: 'Account access', typical: 'Asks for full admin access by default.', hive: 'Least-privilege user permissions. You stay in control of your account.' },
]
</script>

<template>
  <section class="section-y bg-paper-100" aria-labelledby="why-title">
    <div class="container-x">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <p data-reveal class="eyebrow mb-6 text-signal-700">Why Hive</p>
          <UiSplitText id="why-title" tag="h2" text="The difference is in|how the work *connects.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
        </div>
        <p data-reveal class="text-lead text-mute-500 lg:col-span-4 lg:col-start-9">A typical agency sells tasks. We run your marketplace business like an operator, with clear ownership, profit-level thinking and nothing hidden.</p>
      </div>

      <div class="mt-16 overflow-hidden rounded-lg border border-paper-300 bg-paper-50">
        <div class="hidden grid-cols-12 border-b border-paper-300 md:grid">
          <p class="eyebrow col-span-3 p-6 text-mute-500">Area</p>
          <p class="eyebrow col-span-4 border-l border-paper-300 p-6 text-mute-500">Typical agency</p>
          <p class="eyebrow col-span-5 flex items-center gap-2 bg-ink-900 p-6 text-signal-400"><span class="hex-clip h-3 w-2.5 bg-signal-400" />Hive Ecommerce</p>
        </div>
        <div v-for="(r, i) in rows" :key="r.topic" data-reveal :style="{ '--d': `${i * 0.05}s` }" class="grid border-b border-paper-300 last:border-b-0 md:grid-cols-12">
          <p class="col-span-3 px-6 pt-6 text-[1.15rem] font-medium tracking-[-.015em] md:py-7">{{ r.topic }}</p>
          <p class="col-span-4 px-6 pt-3 text-mute-500 md:border-l md:border-paper-300 md:py-7">
            <span class="eyebrow mb-1 block text-mute-400 md:hidden">Typical agency</span>{{ r.typical }}
          </p>
          <p class="on-dark col-span-5 mt-4 flex gap-3 bg-ink-900 px-6 py-6 text-paper-100 md:mt-0 md:py-7">
            <UiIcon name="check" :size="20" class="mt-0.5 shrink-0 text-signal-400" :stroke="2" />
            <span><span class="eyebrow mb-1 block text-signal-400 md:hidden">Hive</span>{{ r.hive }}</span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
