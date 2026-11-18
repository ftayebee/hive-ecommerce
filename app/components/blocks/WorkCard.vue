<script setup lang="ts">
import type { WorkItem } from '~/types/content'
import { workCategoryLabel } from '~/data/work-meta'

defineProps<{ item: WorkItem; index?: number; large?: boolean }>()
</script>

<template>
  <NuxtLink :to="`/work/${item.slug}/`" class="group block" data-cursor="View">
    <div class="relative overflow-hidden rounded-lg bg-paper-200" :class="large ? 'aspect-[4/5] md:aspect-[5/6]' : 'aspect-[4/5]'">
      <div class="size-full transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.04]">
        <BlocksWorkArt :item="item" :variant="index" />
      </div>
      <span v-if="item.kind === 'demo'" class="eyebrow absolute left-4 top-4 rounded-xs bg-ink-900/90 px-2 py-1 text-[.65rem] text-signal-400 backdrop-blur">Demo concept</span>
    </div>
    <div class="mt-5 flex items-start justify-between gap-4">
      <div>
        <h3 class="text-[1.3rem] font-medium leading-tight tracking-[-.02em]">{{ item.title }}</h3>
        <p class="mt-1 text-mute-500">{{ item.client }}</p>
      </div>
      <span class="eyebrow mt-1.5 shrink-0 rounded-full border border-paper-300 px-2.5 py-1 text-mute-500">{{ workCategoryLabel[item.category] }}</span>
    </div>
  </NuxtLink>
</template>
