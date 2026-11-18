<script setup lang="ts">
import { servicePath, type NavService } from '~/data/catalog'

defineProps<{ service: NavService; index?: number; dark?: boolean }>()
</script>

<template>
  <NuxtLink
    :to="servicePath(service)"
    class="group relative flex h-full flex-col overflow-hidden rounded-lg border p-7 transition-colors duration-500 md:p-8"
    :class="dark ? 'border-ink-700 bg-ink-800 text-paper-100 hover:border-signal-400/50' : 'border-paper-300 bg-paper-50 hover:border-ink-900'"
  >
    <span aria-hidden="true" class="absolute inset-0 origin-bottom scale-y-0 bg-ink-900 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-y-100" :class="dark && 'hidden'" />
    <div class="relative flex items-start justify-between">
      <UiHexTile :icon="service.icon" :tone="dark ? 'ink' : 'paper'" class="transition-colors duration-500 group-hover:bg-signal-400! group-hover:text-ink-900!" />
      <span v-if="index !== undefined" class="eyebrow transition-colors duration-500" :class="dark ? 'text-mute-400' : 'text-mute-500 group-hover:text-mute-300'">{{ String(index + 1).padStart(2, '0') }}</span>
    </div>
    <h3 class="relative mt-10 text-[1.4rem] font-medium leading-tight tracking-[-.025em] transition-colors duration-500" :class="!dark && 'group-hover:text-paper-100'">{{ service.title }}</h3>
    <p class="relative mt-3 transition-colors duration-500" :class="dark ? 'text-mute-300' : 'text-mute-500 group-hover:text-mute-300'">{{ service.short }}</p>
    <span class="relative mt-auto inline-flex items-center gap-2 pt-8 font-medium transition-colors duration-500" :class="dark ? 'text-signal-400' : 'text-signal-700 group-hover:text-signal-400'">
      Learn more <UiIcon name="arrow-right" :size="16" class="transition-transform group-hover:translate-x-1" />
    </span>
  </NuxtLink>
</template>
