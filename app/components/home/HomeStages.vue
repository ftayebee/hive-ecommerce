<script setup lang="ts">
const stages = [
  { k: 'A', t: 'Launching brands', d: 'Get the first listings, ads and creative right before money is spent at scale.', from: 'Idea', to: 'First sales' },
  { k: 'B', t: 'Growing sellers', d: 'Replace the freelancers and spreadsheets that stopped keeping up.', from: 'One channel', to: 'Many channels' },
  { k: 'C', t: 'Established brands', d: 'Bring every marketplace, vendor and report under one accountable plan.', from: 'Fragmented', to: 'Integrated' },
]
</script>

<template>
  <section data-stage="hxLight" data-index="Who we help" class="hx-sy" aria-labelledby="stg-h">
    <div class="mx-auto max-w-[1240px] px-6 sm:px-10">
      <div class="mx-auto max-w-3xl text-center">
        <p class="hx-eyebrow hx-eyebrow-dot justify-center" data-reveal>Who we work with</p>
        <HomeHxTitle id="stg-h" text="Built for Every Stage|of *Marketplace Growth.*" class="hx-h2 mt-6" />
      </div>
      <ul class="mt-14 grid gap-5 md:grid-cols-3" role="list">
        <li v-for="(s, i) in stages" :key="s.k" class="hx-card group relative overflow-hidden p-7 transition-transform duration-500 ease-(--ease-organic) hover:-translate-y-1.5" data-reveal :style="{ '--d': `${i * 0.08}s` }">
          <div class="pointer-events-none absolute -bottom-24 -right-24 size-56 rounded-full bg-chloro/0 blur-3xl transition-colors duration-700 group-hover:bg-chloro/25" />
          <span class="grid size-11 place-items-center rounded-xl bg-navy text-[1rem] font-bold text-chloro">{{ s.k }}</span>
          <h3 class="hx-h3 mt-6 text-navy">{{ s.t }}</h3>
          <p class="mt-2 text-slate">{{ s.d }}</p>
          <div class="mt-8 flex items-center gap-3 border-t border-line pt-5 text-[.9rem] font-semibold">
            <span class="text-slate">{{ s.from }}</span>
            <span class="relative h-px flex-1 bg-line"><span class="absolute inset-y-0 left-0 w-0 bg-chloro transition-[width] duration-700 ease-(--ease-organic) group-hover:w-full" /><span class="absolute -right-1 -top-[5px] size-[11px] rotate-45 border-r-2 border-t-2 border-chloro" /></span>
            <span class="text-leaf">{{ s.to }}</span>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
