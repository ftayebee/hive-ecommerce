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
  <section data-stage="hxGlobe" data-index="Ecosystem" class="relative flex min-h-[100svh] flex-col justify-center hx-sy" aria-labelledby="eco-h">
    <div class="mx-auto w-full max-w-[1240px] px-6 sm:px-10">
      <div class="max-w-xl max-md:mt-[46svh]">
        <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>Ecosystem</p>
        <HomeHxTitle id="eco-h" text="Every Marketplace,|*One Plan.*" class="hx-h2 mt-6" />
        <p class="hx-lede mt-5 max-w-[44ch]" data-reveal>Six regions, seven platforms, one team. Pick a platform to see how we run it.</p>
        <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a platform" data-reveal>
          <button
            v-for="p in platforms" :key="p" type="button" class="rounded-full px-4 py-2 text-[.9rem] font-medium transition-all duration-300"
            :class="active === p ? 'bg-navy text-white shadow-[0_10px_24px_-12px_rgb(19_37_58/.7)]' : 'bg-white text-navy shadow-[0_0_0_1px_rgb(19_37_58/.1)] hover:shadow-[0_0_0_1px_rgb(19_37_58/.35)]'"
            :aria-pressed="active === p" @click="active = p" @mouseenter="active = p"
          >{{ p }}</button>
        </div>
        <div class="hx-card mt-6 min-h-[9.5rem] max-w-[46ch] p-6" aria-live="polite">
          <p class="text-[1rem] text-navy">{{ notes[active]!.text }}</p>
          <NuxtLink :to="notes[active]!.to" class="mt-4 inline-flex items-center gap-2 font-semibold text-leaf">How we run {{ active }} <UiIcon name="arrow" :size="16" :stroke="2" /></NuxtLink>
        </div>
      </div>
    </div>
    <StageGlobeCards />
  </section>
</template>
