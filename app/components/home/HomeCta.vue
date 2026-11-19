<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section data-stage="cta" data-index="Grow" class="chapter-ink relative flex min-h-[100svh] flex-col justify-center wrap sy" aria-labelledby="cta-h">
    <p class="kicker mb-8 text-chloro" data-reveal>09 / Grow</p>
    <UiRise id="cta-h" text="Let’s build|something|*that grows.*" class="d-xl relative z-10" accent="text-chloro" />
    <div class="relative z-10 mt-14 grid gap-10 md:grid-cols-12 md:items-end">
      <p class="lede text-mute-d md:col-span-5" data-reveal>Tell us where you sell. We’ll audit your accounts and send a prioritised plan, with no obligation. {{ site.contact.responseTime }}</p>
      <div class="flex flex-wrap gap-3 md:col-span-6 md:col-start-7 md:justify-end" data-reveal>
        <UiBtn to="/growth-audit/" variant="chloro" size="lg">Get a free growth audit</UiBtn>
        <UiBtn v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="line-light" size="lg" :arrow="false">Book a consultation</UiBtn>
        <UiBtn v-else to="/contact/" variant="line-light" size="lg" :arrow="false">Book a consultation</UiBtn>
      </div>
    </div>
  </section>
</template>
