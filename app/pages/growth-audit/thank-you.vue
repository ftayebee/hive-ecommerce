<script setup lang="ts">
import { site } from '~/data/site'

definePageMeta({ theme: 'dark' })
usePageSeo({
  title: 'Thank You: Your Growth Audit Request | Hive Ecommerce',
  description: 'Thanks for requesting a Hive Ecommerce growth audit. Here is what happens next.',
  path: '/growth-audit/thank-you/',
  noindex: true,
})
</script>

<template>
  <section class="on-dark relative flex min-h-[90svh] items-center overflow-hidden bg-ink-900 pt-(--header-h) text-paper-100">
    <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-80" />
    <div class="container-x relative max-w-[920px] py-24 text-center">
      <span class="hex-clip mx-auto grid h-20 w-[70px] place-items-center bg-signal-400 text-ink-900"><UiIcon name="check" :size="32" :stroke="2" /></span>
      <h1 class="mt-10 text-display-lg">Request <span class="serif-accent text-signal-400">received.</span></h1>
      <p class="mx-auto mt-6 max-w-[52ch] text-lead text-mute-300">Thank you. A strategist will review your details and reply by email to confirm scope and next steps. {{ site.contact.responseTime }}</p>
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <UiButton v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="signal" data-track="booking_click">Book your walkthrough call</UiButton>
        <UiButton to="/insights/" variant="outline-dark" :icon="false">Read our insights</UiButton>
        <UiButton to="/" variant="outline-dark" :icon="false">Back to home</UiButton>
      </div>
    </div>
  </section>
</template>
