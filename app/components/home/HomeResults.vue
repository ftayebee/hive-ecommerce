<script setup lang="ts">
/**
 * "How we measure" — a SAMPLE reporting dashboard with clearly-labelled illustrative data.
 * This is not a result claim. Replace with genuine (permissioned) case-study data later.
 */
const weeks = [42, 47, 44, 52, 58, 55, 63, 66, 71, 69, 76, 82]
const tacos = [14.2, 13.9, 14.1, 13.4, 12.9, 13.1, 12.4, 12.1, 11.8, 12, 11.4, 11.1]
const max = Math.max(...weeks)
const path = tacos.map((t, i) => `${i === 0 ? 'M' : 'L'}${(i / (tacos.length - 1)) * 100} ${100 - ((t - 10) / 5) * 100}`).join(' ')
const metrics = [
  { k: 'TACoS', v: '11.1%', d: 'Total ad spend ÷ total sales' },
  { k: 'Contribution margin', v: '24.6%', d: 'After fees, COGS & ads' },
  { k: 'Organic share', v: '61%', d: 'Sales not from ads' },
  { k: 'Buy Box', v: '98%', d: 'Featured Offer share' },
]
</script>

<template>
  <section class="section-y bg-paper-200" aria-labelledby="results-title">
    <div class="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-5">
        <p data-reveal class="eyebrow mb-6 text-signal-700">Measurable results</p>
        <UiSplitText id="results-title" tag="h2" text="We report on *profit,*|not vanity metrics." class="text-h2 [&_.serif-accent]:text-signal-700" />
        <p data-reveal class="mt-6 text-lead text-mute-500">Every engagement gets a live dashboard and a monthly business review. We track the numbers that decide whether growth is healthy: TACoS, contribution margin, organic share and inventory health.</p>
        <ul data-reveal class="mt-8 space-y-3">
          <li v-for="t in ['Shared dashboard, updated automatically', 'Monthly review with decisions and next steps', 'Weekly log of every change we make']" :key="t" class="flex gap-3">
            <UiIcon name="check" :size="20" class="mt-0.5 shrink-0 text-signal-700" :stroke="2" />{{ t }}
          </li>
        </ul>
        <p data-reveal class="mt-8 text-sm text-mute-500">Case studies with verified client results will appear here once published with client permission.</p>
      </div>

      <figure data-reveal class="lg:col-span-7">
        <div class="on-dark overflow-hidden rounded-lg bg-ink-900 p-5 text-paper-100 shadow-(--shadow-float) md:p-7">
          <div class="flex items-center justify-between">
            <p class="font-medium">Brand performance · Last 12 weeks</p>
            <span class="eyebrow rounded-xs bg-signal-400 px-2 py-1 text-[.65rem] text-ink-900">Sample · illustrative data</span>
          </div>
          <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div v-for="m in metrics" :key="m.k" class="rounded-md border border-ink-700 bg-ink-800 p-4">
              <p class="eyebrow text-[.65rem] text-mute-400">{{ m.k }}</p>
              <p class="mt-2 text-2xl font-medium tracking-[-.03em] tabular-nums">{{ m.v }}</p>
              <p class="mt-1 text-xs text-mute-400">{{ m.d }}</p>
            </div>
          </div>
          <div class="mt-4 rounded-md border border-ink-700 bg-ink-800 p-5">
            <div class="flex items-center gap-5 text-xs text-mute-300">
              <span class="flex items-center gap-2"><span class="size-2.5 rounded-sm bg-ink-600" />Total sales</span>
              <span class="flex items-center gap-2"><span class="h-0.5 w-4 bg-signal-400" />TACoS</span>
            </div>
            <div class="relative mt-4 h-48">
              <div class="absolute inset-0 flex items-end gap-[3%]">
                <div v-for="(w, i) in weeks" :key="i" class="flex-1 rounded-t-sm bg-ink-600 transition-colors hover:bg-ink-700" :style="{ height: `${(w / max) * 100}%` }" />
              </div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                <path :d="path" fill="none" stroke="#61CE70" stroke-width="2" vector-effect="non-scaling-stroke" />
              </svg>
            </div>
            <div class="mt-2 flex justify-between font-mono text-[10px] text-mute-400"><span>W1</span><span>W6</span><span>W12</span></div>
          </div>
        </div>
        <figcaption class="mt-3 text-sm text-mute-500">Illustration of Hive’s reporting format. Figures are sample data, not client results.</figcaption>
      </figure>
    </div>
  </section>
</template>
