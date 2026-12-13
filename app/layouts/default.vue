<script setup lang="ts">
const menu = ref(false)
// One visual system site-wide: every page uses the home ("hx") look.
useHead({ htmlAttrs: { class: 'home-hx' } })
</script>

<template>
  <div class="grain relative">
    <StageTheStage />
    <SiteTopBar v-model:open="menu" />
    <SiteMenu v-model:open="menu" />
    <SiteIndex />
    <main id="main" tabindex="-1" class="hx relative">
      <slot />
    </main>
    <SiteFooter />
    <SiteCursor />
  </div>
</template>
