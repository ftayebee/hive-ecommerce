<script setup lang="ts">
defineProps<{ status: string }>()
</script>

<template>
  <span class="hx-status" :class="`hx-status-${status}`">{{ status }}</span>
</template>
