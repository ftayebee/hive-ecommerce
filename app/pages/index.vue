<script setup lang="ts">
import { homeFaqs } from '~/data/faqs'

useStageContext({ form: 'organism', seed: 0, scene: 'hive' })
useHead({
  htmlAttrs: { class: 'home-hx' },
  link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-var-latin.woff2', crossorigin: '' }],
})
usePageSeo({
  title: 'Hive Ecommerce: eCommerce Growth Agency for Amazon & Walmart',
  description: 'Hive Ecommerce grows brands on Amazon, Walmart and global marketplaces with connected strategy, advertising, creative, technology and operations.',
  path: '/',
})
useSchemaOrg([{
  '@type': 'ProfessionalService', name: 'Hive Ecommerce',
  description: 'eCommerce growth agency for Amazon, Walmart and global marketplaces.',
  areaServed: ['US', 'GB', 'CA', 'EU', 'AU', 'AE'],
  serviceType: ['Amazon account management', 'Amazon PPC management', 'Walmart marketplace management', 'Listing optimization', 'eCommerce creative', 'Marketplace expansion'],
}])
</script>

<template>
  <div class="hx">
    <HomeHero />
    <HomeIdea />
    <HomeMarquee />
    <HomeServices />
    <HomeEcosystem />
    <HomeCompare />
    <HomeProcess />
    <HomeWork />
    <HomeStages />
    <HomeProof />
    <HomeWhy />
    <section data-stage="hxLight" data-index="Questions" class="hx-sy" aria-labelledby="faq-h">
      <div class="mx-auto grid max-w-[1240px] gap-12 px-6 sm:px-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="hx-eyebrow hx-eyebrow-dot" data-reveal>FAQ</p>
          <HomeHxTitle id="faq-h" text="Questions,|*Answered.*" class="hx-h2 mt-6" />
          <p class="hx-lede mt-5" data-reveal>Can’t find what you need? <NuxtLink to="/contact/" class="font-semibold text-leaf underline underline-offset-4">Ask us directly.</NuxtLink></p>
        </div>
        <div class="hx-faq lg:col-span-8"><UiFaq :items="homeFaqs" /></div>
      </div>
    </section>
    <HomeCta />
  </div>
</template>

<style scoped>
.hx-faq :deep(.d-sm) { font-weight: 600; letter-spacing: -.02em; color: var(--color-navy); font-size: clamp(1.1rem, 1.5vw, 1.35rem); }
.hx-faq :deep(ol), .hx-faq :deep(li) { border-color: var(--color-line); }
.hx-faq :deep(.lede) { font-size: 1.02rem; }
</style>
