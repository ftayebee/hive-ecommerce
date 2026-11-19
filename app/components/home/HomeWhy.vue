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
  <section data-stage="manifesto" data-index="Why Hive" class="sy wrap relative" aria-labelledby="why-h">
    <div class="grid gap-10 md:grid-cols-12">
      <div class="md:col-span-4 md:col-start-9 md:row-start-1">
        <p class="kicker mb-6" data-reveal>08 / Why Hive</p>
        <UiRise id="why-h" text="Expertise you can *see.*" class="d-md" accent="text-deep" />
        <p class="mt-6 text-mute" data-reveal>Transparency, technology and long-term partnership aren’t slogans here. They’re operating rules.</p>
      </div>
      <ol class="md:col-span-8 md:row-start-1" role="list">
        <li v-for="(l, i) in lines" :key="l.no" class="why-line border-b border-rule py-5 first:border-t" data-reveal :style="{ '--d': `${i * 0.07}s` }">
          <p class="relative inline-block text-[clamp(1rem,1.6vw,1.25rem)] text-mute">
            {{ l.no }}<span class="strike absolute left-0 top-1/2 h-[1.5px] w-full origin-left bg-deep" />
          </p>
          <p class="d-sm mt-1 text-[clamp(1.5rem,3vw,2.6rem)]!">{{ l.yes }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.strike { transform: scaleX(0); transition: transform .9s var(--ease-organic) .35s; }
.why-line[data-in] .strike, html:not(.js-motion) .strike { transform: scaleX(1); }
</style>
