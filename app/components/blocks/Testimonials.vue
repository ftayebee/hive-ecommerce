<script setup lang="ts">
import { site } from '~/data/site'
/** Renders ONLY approved testimonials from `site.testimonials`. With none, nothing is rendered. */
const items = site.testimonials
const i = ref(0)
</script>

<template>
  <section v-if="items.length" class="on-dark section-y bg-ink-900 text-paper-100" aria-labelledby="t-title">
    <div class="container-x">
      <p id="t-title" class="eyebrow text-signal-400">What clients say</p>
      <figure class="mt-10 max-w-[1100px]">
        <blockquote class="text-[clamp(1.6rem,3.2vw,3rem)] font-medium leading-[1.15] tracking-[-.03em]">“{{ items[i]!.quote }}”</blockquote>
        <figcaption class="mt-8 flex items-center gap-4">
          <span class="hex-clip h-12 w-10 bg-signal-400" aria-hidden="true" />
          <span>
            <span class="block font-medium">{{ items[i]!.name }}</span>
            <span class="block text-sm text-mute-300">{{ items[i]!.role }}, {{ items[i]!.company }}<template v-if="items[i]!.source"> · {{ items[i]!.source }}</template></span>
          </span>
        </figcaption>
      </figure>
      <div v-if="items.length > 1" class="mt-10 flex gap-2">
        <button v-for="(t, k) in items" :key="k" type="button" class="h-1.5 rounded-full transition-all" :class="k === i ? 'w-10 bg-signal-400' : 'w-4 bg-ink-700'" :aria-label="`Show testimonial ${k + 1}`" :aria-pressed="k === i" @click="i = k" />
      </div>
    </div>
  </section>
</template>
