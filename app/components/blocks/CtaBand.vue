<script setup lang="ts">
import { site } from '~/data/site'

withDefaults(defineProps<{ title?: string; text?: string; cta?: string; to?: string }>(), {
  title: 'Let’s find your next|*growth* lever.',
  text: 'Tell us about your store. We’ll review your accounts and send a prioritized plan, with no obligation.',
  cta: 'Get a Free Growth Audit',
  to: '/growth-audit/',
})
</script>

<template>
  <section class="relative overflow-hidden bg-paper-100 py-[clamp(4rem,8vw,7rem)]">
    <div class="container-x">
      <div class="on-dark relative overflow-hidden rounded-[clamp(20px,3vw,40px)] bg-ink-900 text-paper-100">
        <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-80" />
        <div aria-hidden="true" class="absolute -bottom-48 -right-24 size-[520px] rounded-full bg-signal-400/20 blur-[110px]" />
        <svg aria-hidden="true" class="absolute -right-10 top-1/2 hidden h-[130%] -translate-y-1/2 text-ink-700 lg:block" viewBox="0 0 200 230" fill="none">
          <path d="M100 4 196 59.5v111L100 226 4 170.5v-111z" stroke="currentColor" />
          <path d="M100 44 161.5 79.5v71L100 186l-61.5-35.5v-71z" stroke="currentColor" />
          <path d="M100 84 126.9 99.5v31L100 146l-26.9-15.5v-31z" fill="#61CE70" fill-opacity=".9" />
        </svg>
        <div class="relative grid gap-10 px-[clamp(24px,5vw,72px)] py-[clamp(48px,7vw,96px)] lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="eyebrow mb-6 text-signal-400">Free growth audit</p>
            <UiSplitText tag="h2" :text="title" class="text-display-lg [&_.serif-accent]:text-signal-400" />
          </div>
          <div class="lg:col-span-4 lg:col-start-9">
            <p data-reveal class="text-lead text-mute-300">{{ text }}</p>
            <div data-reveal style="--d:.15s" class="mt-8 flex flex-wrap gap-3">
              <UiButton :to="to" variant="signal">{{ cta }}</UiButton>
              <UiButton v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="outline-dark" :icon="false">Book a Consultation</UiButton>
              <UiButton v-else to="/contact/" variant="outline-dark" :icon="false">Book a Consultation</UiButton>
            </div>
            <ul data-reveal style="--d:.25s" class="mt-8 space-y-2 text-sm text-mute-300">
              <li class="flex items-center gap-2"><UiIcon name="check" :size="16" class="text-signal-400" />No commitment or contract</li>
              <li class="flex items-center gap-2"><UiIcon name="check" :size="16" class="text-signal-400" />{{ site.contact.responseTime }}</li>
              <li class="flex items-center gap-2"><UiIcon name="lock" :size="16" class="text-signal-400" />Read-only account access, only if you choose to share it</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
