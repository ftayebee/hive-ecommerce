<script setup lang="ts">
import { site } from '~/data/site'
defineProps<{ title: string; updated: string }>()
const pendingLegal = !site.legalName || !site.contact.email
</script>

<template>
  <div>
    <section class="bg-paper-100 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))] pb-10">
      <div class="container-x">
        <h1 class="text-display-lg">{{ title }}</h1>
        <p class="eyebrow mt-6 text-mute-500">Last updated {{ updated }}</p>
        <p v-if="pendingLegal" role="note" class="mt-8 max-w-[70ch] rounded-md border border-dashed border-signal-700 bg-paper-50 p-4 text-sm text-mute-500">
          <strong class="text-ink-900">Draft pending legal review.</strong> This page is a working template. The legal entity, registered address, contact email and governing law must be confirmed by Hive Ecommerce and reviewed by a qualified lawyer before launch.
        </p>
      </div>
    </section>
    <section class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x">
        <div class="prose-hive"><slot /></div>
      </div>
    </section>
  </div>
</template>
