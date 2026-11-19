<script setup lang="ts">
import { site } from '~/data/site'
withDefaults(defineProps<{ title?: string; text?: string; cta?: string; to?: string; index?: string }>(), {
  title: 'Let’s build|something|*that grows.*',
  text: 'Tell us where you sell. We’ll audit your accounts and send a prioritised plan, with no obligation.',
  cta: 'Get a free growth audit', to: '/growth-audit/', index: 'Grow',
})
</script>

<template>
  <section data-stage="cta" :data-index="index" class="chapter-ink relative flex min-h-[92svh] flex-col justify-center wrap sy" aria-label="Get started">
    <UiRise :text="title" class="d-xl relative z-10" accent="text-chloro" />
    <div class="relative z-10 mt-14 grid gap-10 md:grid-cols-12 md:items-end">
      <p class="lede text-mute-d md:col-span-5" data-reveal>{{ text }} {{ site.contact.responseTime }}</p>
      <div class="flex flex-wrap gap-3 md:col-span-6 md:col-start-7 md:justify-end" data-reveal>
        <UiBtn :to="to" variant="chloro" size="lg">{{ cta }}</UiBtn>
        <UiBtn v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="line-light" size="lg" :arrow="false">Book a consultation</UiBtn>
        <UiBtn v-else to="/contact/" variant="line-light" size="lg" :arrow="false">Book a consultation</UiBtn>
      </div>
    </div>
  </section>
</template>
