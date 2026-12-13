<script setup lang="ts">
/** Hive Ecommerce logo. `onDark` swaps in the variant with light lettering (footer). Files: tools/brand/build-brand-assets.mjs. */
defineProps<{ onDark?: boolean }>()
</script>

<template>
  <NuxtLink to="/" class="flex shrink-0 items-center">
    <img
      :src="onDark ? '/brand/hive-ecommerce-logo-light.png' : '/brand/hive-ecommerce-logo.png'"
      alt="Hive Ecommerce" width="276" height="80" class="h-9 w-auto sm:h-10" decoding="async"
    ><span class="sr-only"> home</span>
  </NuxtLink>
</template>
