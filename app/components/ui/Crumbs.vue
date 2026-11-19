<script setup lang="ts">
defineProps<{ items: { name: string; path: string }[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="meta">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 opacity-80">
      <li><NuxtLink to="/" class="hover:underline">Home</NuxtLink></li>
      <li v-for="(c, i) in items" :key="c.path" class="flex items-center gap-2">
        <span aria-hidden="true">/</span>
        <NuxtLink v-if="i < items.length - 1" :to="c.path" class="hover:underline">{{ c.name }}</NuxtLink>
        <span v-else aria-current="page">{{ c.name }}</span>
      </li>
    </ol>
  </nav>
</template>
