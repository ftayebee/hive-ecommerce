<script setup lang="ts">
import { site } from '~/data/site'
defineProps<{ title: string; updated: string }>()
useStageContext({ form: 'technology', seed: 0.12 })
const pending = !site.legalName || !site.contact.email
</script>

<template>
  <div>
    <section data-hero data-stage="quiet" data-index="Policy" class="wrap pb-12 pt-[calc(var(--bar)+5rem)]">
      <UiRise tag="h1" :text="title" class="d-xl" />
      <p class="meta mt-6 text-mute">Last updated {{ updated }}</p>
      <p v-if="pending" role="note" class="mt-8 max-w-[70ch] border-l-2 border-deep pl-4 text-sm text-mute">
        <strong class="text-ink">Draft pending legal review.</strong> The legal entity, registered address, contact email and governing law must be confirmed by Hive Ecommerce and reviewed by a qualified lawyer before launch.
      </p>
    </section>
    <section data-stage="quiet" data-index="Text" class="wrap pb-[var(--sy)]"><div class="prose-hive md:ml-[25%]"><slot /></div></section>
  </div>
</template>
