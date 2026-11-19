<script setup lang="ts">
import { site } from '~/data/site'
import { categoryPath } from '~/data/catalog'

const notes: Record<string, { text: string; to: string }> = {
  Amazon: { text: 'Advertising, listings, brand protection, account health and FBA operations, tuned together around profit, in the US and every international marketplace we launch.', to: categoryPath('amazon') },
  Walmart: { text: 'Seller Center onboarding, Walmart Connect advertising and listing quality for brands ready to grow beyond Amazon.', to: categoryPath('walmart') },
  Shopify: { text: 'Your own storefront: built, connected to your marketplaces and optimised as the brand’s home base.', to: categoryPath('technology') },
  'TikTok Shop': { text: 'Shop setup, creator programmes and shoppable content for discovery-led demand.', to: '/services/marketplace-expansion/tiktok-shop/' },
  eBay: { text: 'Store operations and promoted listings to reach new demand pools with the same catalog.', to: '/services/marketplace-expansion/ebay/' },
  Etsy: { text: 'Shop SEO, ads and branding for handmade, design-led and gift catalogs.', to: '/services/marketplace-expansion/etsy/' },
  WooCommerce: { text: 'Custom WooCommerce builds and integrations when you need full control of your stack.', to: '/services/technology/woocommerce-development/' },
}
const platforms = site.platforms.filter(p => notes[p])
const active = ref(platforms[0]!)
</script>

<template>
  <section data-stage="globe" data-index="Ecosystem" class="relative min-h-[100svh] wrap flex flex-col justify-center sy" aria-labelledby="eco-h">
    <div class="max-w-xl max-md:mt-[48svh]">
      <p class="kicker mb-6" data-reveal>03 / Ecosystem</p>
      <UiRise id="eco-h" text="Every marketplace,|*one* nervous system." class="d-lg" accent="text-deep" />
      <p class="lede mt-6 max-w-[44ch] text-mute" data-reveal>Six regions, seven platforms, one plan. Pick a platform to see how we run it.</p>
      <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a platform" data-reveal>
        <button
          v-for="p in platforms" :key="p" type="button" class="rounded-full px-4 py-2 text-sm font-medium transition-colors"
          :class="active === p ? 'bg-ink text-bone' : 'bg-paper/80 shadow-[inset_0_0_0_1px_var(--color-rule)] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]'"
          :aria-pressed="active === p" @click="active = p" @mouseenter="active = p"
        >{{ p }}</button>
      </div>
      <div class="mt-6 min-h-[7.5rem] max-w-[46ch]" aria-live="polite">
        <p class="text-[1.05rem]">{{ notes[active]!.text }}</p>
        <NuxtLink :to="notes[active]!.to" class="mt-3 inline-flex items-center gap-2 font-medium text-deep underline underline-offset-4">How we run {{ active }} <UiIcon name="arrow" :size="16" /></NuxtLink>
      </div>
    </div>
    <StageGlobeCards />
  </section>
</template>
