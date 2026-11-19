<script setup lang="ts">
/** Results: genuine evidence only. Until case studies exist, explain the standard
 *  and show the reporting format with clearly-labelled illustrative data. */
const weeks = [42, 47, 44, 52, 58, 55, 63, 66, 71, 69, 76, 82]
const tacos = [14.2, 13.9, 14.1, 13.4, 12.9, 13.1, 12.4, 12.1, 11.8, 12, 11.4, 11.1]
const max = Math.max(...weeks)
const path = tacos.map((t, i) => `${i ? 'L' : 'M'}${(i / (tacos.length - 1)) * 100} ${100 - ((t - 10) / 5) * 100}`).join(' ')
const rules = [
  { t: 'Every number has a source', d: 'Client results appear only with written permission, a date range and the account data behind them.' },
  { t: 'Profit before vanity', d: 'We report TACoS, contribution margin, organic share and stock health, not just ACoS and clicks.' },
  { t: 'You can check our work', d: 'A weekly log of every change, and dashboards that reconcile with your own Seller Central data.' },
]
</script>

<template>
  <section data-stage="proof" data-index="Proof" class="sy wrap relative grid gap-14 md:grid-cols-12" aria-labelledby="proof-h">
    <div class="md:col-span-5">
      <p class="kicker mb-6" data-reveal>07 / Results</p>
      <UiRise id="proof-h" text="Evidence,|*or it didn’t happen.*" class="d-lg" accent="text-deep" />
      <ol class="mt-12 space-y-8">
        <li v-for="(r, i) in rules" :key="r.t" data-reveal :style="{ '--d': `${i * 0.08}s` }" class="grid grid-cols-[2.5rem_1fr]">
          <span class="meta pt-1 text-mute">0{{ i + 1 }}</span>
          <div><h3 class="d-sm">{{ r.t }}</h3><p class="mt-2 text-mute">{{ r.d }}</p></div>
        </li>
      </ol>
      <p class="mt-10 text-sm text-mute" data-reveal>Published case studies will appear here once clients approve them. We don’t invent statistics, logos or testimonials.</p>
    </div>
    <figure class="self-center md:col-span-6 md:col-start-7" data-reveal>
      <div class="ink p-6 md:p-8">
        <div class="flex items-center justify-between gap-4">
          <p class="font-medium">Brand performance · 12 weeks</p>
          <span class="kicker bg-chloro px-2 py-1 text-[.62rem] text-ink">Sample · illustrative data</span>
        </div>
        <div class="mt-6 grid grid-cols-2 gap-px bg-rule-d md:grid-cols-4">
          <div v-for="m in [['TACoS', '11.1%'], ['Contribution', '24.6%'], ['Organic share', '61%'], ['Buy Box', '98%']]" :key="m[0]" class="bg-ink p-4">
            <p class="meta text-mute-d">{{ m[0] }}</p><p class="mt-2 font-display text-3xl font-extrabold tabular-nums">{{ m[1] }}</p>
          </div>
        </div>
        <div class="relative mt-6 h-44">
          <div class="absolute inset-0 flex items-end gap-[3%]"><div v-for="(w, i) in weeks" :key="i" class="flex-1 bg-ink-3" :style="{ height: `${(w / max) * 100}%` }" /></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full overflow-visible" aria-hidden="true"><path :d="path" fill="none" stroke="#61CE70" stroke-width="2" vector-effect="non-scaling-stroke" /></svg>
        </div>
        <div class="mt-3 flex gap-5 text-xs text-mute-d"><span class="flex items-center gap-2"><i class="size-2.5 bg-ink-3" />Total sales</span><span class="flex items-center gap-2"><i class="h-0.5 w-4 bg-chloro" />TACoS</span></div>
      </div>
      <figcaption class="mt-3 text-sm text-mute">The reporting format every client receives. Figures shown are sample data, not client results.</figcaption>
    </figure>
  </section>
</template>
