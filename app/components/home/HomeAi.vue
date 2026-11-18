<script setup lang="ts">
const caps = [
  { icon: 'search' as const, t: 'Search & demand intelligence', d: 'AI-assisted keyword clustering and search-term mining, reviewed by specialists before anything goes live.' },
  { icon: 'message' as const, t: 'Review & voice-of-customer mining', d: 'Turn thousands of reviews and questions into product, listing and creative insights.' },
  { icon: 'layers' as const, t: 'Content operations at scale', d: 'Faster first drafts for listings and A+ modules, always edited for accuracy, compliance and brand voice.' },
  { icon: 'chart' as const, t: 'Bid & budget automation', d: 'Rules and tools handle routine bid changes, so strategists can focus on structure and testing.' },
  { icon: 'spark' as const, t: 'AI shopping readiness', d: 'Structured, complete product data that AI shopping assistants and agentic checkouts can understand.' },
]
</script>

<template>
  <section class="on-dark section-y relative overflow-hidden bg-ink-950 text-paper-100" aria-labelledby="ai-title">
    <div aria-hidden="true" class="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-signal-400/10 blur-[140px]" />
    <div class="container-x relative">
      <div class="mx-auto max-w-[900px] text-center">
        <p data-reveal class="eyebrow mb-6 text-signal-400">AI-powered commerce</p>
        <UiSplitText id="ai-title" tag="h2" text="AI does the heavy lifting.|*Experts* make the calls." class="text-h2 [&_.serif-accent]:text-signal-400" />
        <p data-reveal class="mx-auto mt-6 max-w-[58ch] text-lead text-mute-300">We use AI where it saves time and finds patterns, and keep experienced people in charge of strategy, quality and anything that touches your brand or account health.</p>
      </div>

      <div class="relative mx-auto mt-16 grid max-w-[1100px] gap-px overflow-hidden rounded-lg border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(c, i) in caps" :key="c.t" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="group relative bg-ink-950 p-8 transition-colors duration-500 hover:bg-ink-900" :class="i === 0 && 'lg:row-span-2 lg:flex lg:flex-col lg:justify-between'">
          <UiHexTile :icon="c.icon" tone="ink" class="group-hover:bg-signal-400! group-hover:text-ink-900!" />
          <div :class="i === 0 ? 'mt-10 lg:mt-0' : 'mt-8'">
            <h3 class="text-h3">{{ c.t }}</h3>
            <p class="mt-3 text-mute-300">{{ c.d }}</p>
          </div>
        </div>
        <NuxtLink to="/services/technology/ai-commerce/" class="group flex flex-col justify-between bg-signal-400 p-8 text-ink-900 lg:col-span-3 lg:flex-row lg:items-center">
          <p class="eyebrow">Explore</p>
          <p class="mt-8 flex items-end justify-between text-h3">AI Commerce Solutions <UiIcon name="arrow-up-right" :size="28" class="transition-transform duration-500 group-hover:rotate-45" /></p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
