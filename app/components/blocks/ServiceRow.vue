<script setup lang="ts">
import { servicePath, type NavService } from '~/data/catalog'
/** Editorial list row: number · title · one-line outcome revealed on hover. */
defineProps<{ service: NavService; n?: number; light?: boolean }>()
</script>

<template>
  <NuxtLink :to="servicePath(service)" class="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b py-6 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)_auto]" :class="light ? 'border-rule-d' : 'border-rule'" data-cursor="Open">
    <span class="meta tabular-nums" :class="light ? 'text-mute-d' : 'text-mute'">{{ n !== undefined ? String(n + 1).padStart(2, '0') : '' }}</span>
    <span class="d-sm transition-transform duration-700 ease-(--ease-organic) group-hover:translate-x-2">{{ service.title }}</span>
    <span class="hidden text-[.98rem] md:block" :class="light ? 'text-mute-d' : 'text-mute'">{{ service.short }}</span>
    <span class="grid size-9 place-items-center rounded-full transition-colors duration-500" :class="light ? 'shadow-[inset_0_0_0_1px_var(--color-rule-d)] group-hover:bg-chloro group-hover:text-ink' : 'shadow-[inset_0_0_0_1px_var(--color-rule)] group-hover:bg-ink group-hover:text-bone'">
      <UiIcon name="arrow-ne" :size="15" />
    </span>
  </NuxtLink>
</template>
