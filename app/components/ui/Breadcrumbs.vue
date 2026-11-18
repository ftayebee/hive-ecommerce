<script setup lang="ts">
defineProps<{ items: { name: string; path: string }[]; dark?: boolean }>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="eyebrow">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1" :class="dark ? 'text-mute-300' : 'text-mute-500'">
      <li><NuxtLink to="/" class="hover:underline" :class="dark ? 'hover:text-paper-100' : 'hover:text-ink-900'">Home</NuxtLink></li>
      <li v-for="(c, i) in items" :key="c.path" class="flex items-center gap-2">
        <span aria-hidden="true" class="opacity-50">/</span>
        <NuxtLink
          v-if="i < items.length - 1" :to="c.path" class="hover:underline"
          :class="dark ? 'hover:text-paper-100' : 'hover:text-ink-900'"
        >
          {{ c.name }}
        </NuxtLink>
        <span v-else aria-current="page" :class="dark ? 'text-paper-100' : 'text-ink-900'">{{ c.name }}</span>
      </li>
    </ol>
  </nav>
</template>
