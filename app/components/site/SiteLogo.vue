<script setup lang="ts">
defineProps<{ dark?: boolean }>()
</script>

<template>
  <NuxtLink to="/" class="group flex shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="Hive Ecommerce, home">
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" class="transition-transform duration-700 ease-(--ease-out-expo) group-hover:rotate-[60deg]">
      <path d="M15 2.2 26.1 8.6v12.8L15 27.8 3.9 21.4V8.6z" :stroke="dark ? '#61CE70' : '#237A38'" stroke-width="1.6" />
      <path d="M15 9.1l5.1 2.95v5.9L15 20.9l-5.1-2.95v-5.9z" :fill="dark ? '#61CE70' : '#111713'" />
    </svg>
    <span class="text-[1.12rem] font-semibold tracking-[-.03em]" :class="dark ? 'text-paper-100' : 'text-ink-900'">Hive<span class="font-normal opacity-70"> Ecommerce</span></span>
  </NuxtLink>
</template>
