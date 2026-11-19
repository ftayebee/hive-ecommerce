<script setup lang="ts">
import { homeFaqs } from '~/data/faqs'

useStageContext({ form: 'organism', seed: 0 })
useHead({ link: [{ rel: 'preload', as: 'image', href: '/organism-poster.webp', type: 'image/webp', fetchpriority: 'high' }] })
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
  <div>
    <HomeHero />
    <HomePractice />
    <HomeEcosystem />
    <HomeServices />
    <HomeProcess />
    <HomeWork />
    <HomeProof />
    <HomeWhy />
    <section data-stage="quiet" data-index="Questions" class="sy wrap grid gap-12 md:grid-cols-12" aria-labelledby="faq-h">
      <div class="md:col-span-4">
        <p class="kicker mb-6" data-reveal>FAQ</p>
        <UiRise id="faq-h" text="Questions,|*answered.*" class="d-md" accent="text-deep" />
      </div>
      <div class="md:col-span-8"><UiFaq :items="homeFaqs" /></div>
    </section>
    <HomeCta />
  </div>
</template>
