<script setup lang="ts">
/** Manifesto: the category habit is struck through as the Hive alternative grows in. */
const lines = [
  { no: 'Thirty à-la-carte tasks', yes: 'One plan, one accountable team' },
  { no: 'ACoS at any cost', yes: 'Profit, rank and stock in balance' },
  { no: 'Screenshots as reports', yes: 'Dashboards you can reconcile' },
  { no: 'Template creative', yes: 'Creative briefed from buyer data' },
  { no: 'Full admin access, please', yes: 'Least-privilege access, always' },
  { no: 'Growth guarantees', yes: 'Honest forecasts and weekly proof' },
]
</script>

<template>
  <section data-stage="hxLight" data-index="Why Hive" class="hx-sy" aria-labelledby="why-h">
    <div class="mx-auto max-w-[1240px] px-6 sm:px-10">
      <div class="grid gap-6 md:grid-cols-12 md:items-end">
        <div class="md:col-span-7">
          <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Why Hive</p>
          <HomeHxTitle id="why-h" text="We Think Beyond|*the Ad Console.*" class="hx-h2 mt-6" />
        </div>
        <div class="md:col-span-5" data-reveal>
          <p class="hx-lede">Transparency, technology and long-term partnership aren’t slogans here. They’re operating rules.</p>
          <HomeHxBtn to="/about/" variant="secondary" class="mt-6">How we operate</HomeHxBtn>
        </div>
      </div>
      <ol class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
        <li v-for="(l, i) in lines" :key="l.no" class="why-line hx-card p-6" data-reveal :style="{ '--d': `${(i % 3) * 0.07}s` }">
          <span class="text-[.78rem] font-semibold tabular-nums text-leaf">0{{ i + 1 }}</span>
          <p class="relative mt-4 inline-block text-[.95rem] text-slate">
            {{ l.no }}<span class="strike absolute left-0 top-1/2 h-[1.5px] w-full origin-left bg-[#E0745A]" />
          </p>
          <p class="hx-h3 mt-1.5 text-navy">{{ l.yes }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.strike { transform: scaleX(0); transition: transform .9s var(--ease-organic) .45s; }
.why-line[data-in] .strike, html:not(.js-motion) .strike { transform: scaleX(1); }
</style>
