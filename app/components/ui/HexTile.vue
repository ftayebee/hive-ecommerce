<script setup lang="ts">
import type { IconName } from '~/types/content'
withDefaults(defineProps<{ icon: IconName; tone?: 'paper' | 'ink' | 'signal'; size?: 'sm' | 'md' | 'lg' }>(), { tone: 'paper', size: 'md' })
</script>

<template>
  <span
    class="hex-clip grid shrink-0 place-items-center transition-colors duration-500"
    :class="[
      tone === 'paper' && 'bg-paper-200 text-signal-700',
      tone === 'ink' && 'bg-ink-800 text-signal-400',
      tone === 'signal' && 'bg-signal-400 text-ink-900',
      size === 'sm' && 'h-[46px] w-10',
      size === 'md' && 'h-[60px] w-[52px]',
      size === 'lg' && 'h-[80px] w-[70px]',
    ]"
  >
    <UiIcon :name="icon" :size="size === 'lg' ? 28 : size === 'sm' ? 18 : 22" />
  </span>
</template>
