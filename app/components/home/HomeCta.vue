<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section data-stage="hxCta" data-index="Start" class="hx-panel mb-[clamp(8px,1.2vw,18px)] overflow-hidden" aria-labelledby="cta-h">
    <div class="mx-auto flex min-h-[88svh] max-w-[1240px] flex-col items-center justify-start px-6 pb-[32svh] pt-[clamp(5rem,11vw,9rem)] text-center sm:px-10">
      <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Free growth audit</p>
      <HomeHxTitle id="cta-h" text="Have a Marketplace|*Worth Growing?*" class="hx-h1 mt-7 [&_.hx-accent]:bg-[linear-gradient(92deg,#61CE70,#A6E58B)]" />
      <p class="hx-lede mt-6 max-w-[48ch]" data-reveal>Tell us where you sell. We’ll audit your accounts and send a prioritised plan, with no obligation. {{ site.contact.responseTime }}</p>
      <div class="mt-9 flex flex-wrap justify-center gap-3" data-reveal>
        <HomeHxBtn to="/growth-audit/" size="lg">Get a free growth audit</HomeHxBtn>
        <HomeHxBtn v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" variant="dark" size="lg" :arrow="false">Book a consultation</HomeHxBtn>
        <HomeHxBtn v-else to="/contact/" variant="dark" size="lg" :arrow="false">Talk to us</HomeHxBtn>
      </div>
      <ol class="mt-12 flex flex-wrap items-center justify-center gap-2 text-[.85rem] font-medium text-white/70" data-reveal>
        <li v-for="(s, i) in ['Audit', 'Plan', 'Grow']" :key="s" class="flex items-center gap-2">
          <span class="hx-chip">{{ s }}</span><span v-if="i < 2" class="text-chloro" aria-hidden="true">→</span>
        </li>
      </ol>
    </div>
  </section>
</template>
