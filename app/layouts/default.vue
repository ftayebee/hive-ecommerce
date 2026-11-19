<script setup lang="ts">
const menu = ref(false)
</script>

<template>
  <div class="grain relative">
    <StageTheStage />
    <SiteTopBar v-model:open="menu" />
    <SiteMenu v-model:open="menu" />
    <SiteIndex />
    <main id="main" tabindex="-1" class="relative">
      <slot />
    </main>
    <SiteFooter />
    <SiteCursor />
  </div>
</template>
