<script setup lang="ts">
import { site } from '~/data/site'
useStageContext({ form: 'organism', seed: 0.9 })
usePageSeo({ title: 'Thank You: Your Growth Audit Request | Hive Ecommerce', description: 'Thanks for requesting a Hive Ecommerce growth audit. Here is what happens next.', path: '/growth-audit/thank-you/', noindex: true })
</script>

<template>
  <section data-hero data-stage="cta" data-index="Received" class="chapter-ink relative flex min-h-[100svh] flex-col justify-center wrap">
    <UiRise tag="h1" text="Request|*received.*" class="d-xl relative z-10" accent="text-chloro" />
    <p class="lede relative z-10 mt-8 max-w-[50ch] text-mute-d" data-reveal style="--d:.5s">Thank you. A strategist will review your details and reply by email to confirm scope and next steps. {{ site.contact.responseTime }}</p>
    <div class="relative z-10 mt-10 flex flex-wrap gap-3" data-reveal style="--d:.6s">
      <UiBtn v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="chloro" data-track="booking_click">Book your walkthrough call</UiBtn>
      <UiBtn to="/insights/" variant="line-light" :arrow="false">Read our insights</UiBtn>
      <UiBtn to="/" variant="line-light" :arrow="false">Back home</UiBtn>
    </div>
  </section>
</template>
