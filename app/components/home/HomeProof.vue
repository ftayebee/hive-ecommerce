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
  <section data-stage="hxLight" data-index="Proof" class="hx-sy" aria-labelledby="proof-h">
    <div class="mx-auto grid max-w-[1240px] gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-5">
        <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Results</p>
        <HomeHxTitle id="proof-h" text="Evidence,|*or It Didn’t Happen.*" class="hx-h2 mt-6" />
        <ol class="mt-10 space-y-6">
          <li v-for="(r, i) in rules" :key="r.t" data-reveal :style="{ '--d': `${i * 0.08}s` }" class="grid grid-cols-[2.75rem_1fr] gap-3">
            <span class="grid size-9 place-items-center rounded-full bg-chloro/15 text-[.8rem] font-bold text-leaf">0{{ i + 1 }}</span>
            <div><h3 class="hx-h3 text-[1.15rem]! text-navy">{{ r.t }}</h3><p class="mt-1.5 text-slate">{{ r.d }}</p></div>
          </li>
        </ol>
        <p class="mt-8 text-[.9rem] text-slate" data-reveal>Published case studies will appear here once clients approve them. We don’t invent statistics, logos or testimonials.</p>
      </div>
      <figure class="lg:col-span-7" data-reveal>
        <div class="relative overflow-hidden rounded-[28px] bg-panel p-6 text-white shadow-[0_40px_80px_-40px_rgb(11_19_16/.7)] md:p-8">
          <div class="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-chloro/20 blur-3xl" />
          <div class="relative flex flex-wrap items-center justify-between gap-3">
            <p class="font-semibold">Brand performance · 12 weeks</p>
            <span class="rounded-full bg-chloro px-3 py-1 text-[.68rem] font-bold tracking-[.08em] text-[#0E1B12] uppercase">Sample · illustrative data</span>
          </div>
          <div class="relative mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div v-for="m in [['TACoS', '11.1%'], ['Contribution', '24.6%'], ['Organic share', '61%'], ['Buy Box', '98%']]" :key="m[0]" class="rounded-2xl bg-white/[.05] p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/.07)]">
              <p class="text-[.78rem] text-white/60">{{ m[0] }}</p><p class="mt-2 text-[1.7rem] font-semibold tracking-tight tabular-nums">{{ m[1] }}</p>
            </div>
          </div>
          <div class="relative mt-6 h-48 rounded-2xl bg-white/[.03] p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/.06)]">
            <div class="relative size-full">
              <div class="absolute inset-0 flex items-end gap-[3%]"><div v-for="(w, i) in weeks" :key="i" class="flex-1 rounded-t-md bg-white/10" :style="{ height: `${(w / max) * 100}%` }" /></div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full overflow-visible" aria-hidden="true"><path :d="path" fill="none" stroke="#61CE70" stroke-width="2.5" vector-effect="non-scaling-stroke" /></svg>
            </div>
          </div>
          <div class="relative mt-4 flex gap-5 text-[.78rem] text-white/60"><span class="flex items-center gap-2"><i class="size-2.5 rounded-sm bg-white/20" />Total sales</span><span class="flex items-center gap-2"><i class="h-0.5 w-4 bg-chloro" />TACoS</span></div>
        </div>
        <figcaption class="mt-3 text-[.9rem] text-slate">The reporting format every client receives. Figures shown are sample data, not client results.</figcaption>
      </figure>
    </div>
  </section>
</template>
