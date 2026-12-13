<script setup lang="ts">
const items = ['Amazon PPC', 'Listing optimisation', 'A+ Content', 'Brand Stores', 'Walmart Connect', 'Account health', 'FBA & inventory', 'TikTok Shop', 'Shopify builds', 'Product research', 'Marketplace expansion', 'Reporting']
</script>

<template>
  <div class="relative overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
    <div class="flex w-max [animation:marquee_48s_linear_infinite] hover:[animation-play-state:paused]">
      <template v-for="n in 2" :key="n">
        <span v-for="it in items" :key="`${n}-${it}`" class="hx-chip mr-3 whitespace-nowrap px-5! py-2.5! text-[.95rem]! text-navy">
          <span class="size-1.5 rounded-full bg-chloro" />{{ it }}
        </span>
      </template>
    </div>
  </div>
  <p class="sr-only">Hive Ecommerce services include Amazon PPC, listing optimisation, A+ Content, Brand Stores, Walmart Connect, account health, FBA and inventory, TikTok Shop, Shopify builds, product research, marketplace expansion and reporting.</p>
</template>
