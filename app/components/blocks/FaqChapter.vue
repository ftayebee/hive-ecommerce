<script setup lang="ts">
import type { FaqItem } from '~/types/content'
withDefaults(defineProps<{ items: FaqItem[]; title?: string; stage?: string }>(), { title: 'Questions,|*answered.*', stage: 'quiet' })
</script>

<template>
  <section :data-stage="stage" data-index="Questions" class="sy wrap grid gap-12 md:grid-cols-12" aria-label="Frequently asked questions">
    <div class="md:col-span-4">
      <p class="kicker mb-6" data-reveal>FAQ</p>
      <UiRise :text="title" class="d-md" accent="text-deep" />
    </div>
    <div class="md:col-span-8"><UiFaq :items="items" /></div>
  </section>
</template>
