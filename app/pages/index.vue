<script setup lang="ts">
import { homeFaqs } from '~/data/faqs'

definePageMeta({ theme: 'dark' })

usePageSeo({
  title: 'Hive Ecommerce: eCommerce Growth Agency for Amazon & Walmart',
  description: 'Hive Ecommerce helps brands grow on Amazon, Walmart and global marketplaces with connected strategy, PPC, listings, creative and operations. Get a free audit.',
  path: '/',
})

useSchemaOrg([
  {
    '@type': 'ProfessionalService',
    name: 'Hive Ecommerce',
    description: 'eCommerce growth agency for Amazon, Walmart and global marketplaces.',
    areaServed: ['US', 'GB', 'CA', 'EU', 'AU'],
    serviceType: ['Amazon account management', 'Amazon PPC management', 'Walmart marketplace management', 'Listing optimization', 'eCommerce creative'],
  },
])
</script>

<template>
  <div>
    <HomeHero />
    <HomeIntro />
    <HomeFacts />
    <HomeServices />
    <HomeEcosystem />
    <HomeWhy />
    <HomeProcess />
    <HomeWork />
    <HomeResults />
    <HomeAi />
    <HomeIndustries />
    <BlocksTestimonials />
    <HomeInsights />
    <section class="section-y bg-paper-100 pt-0!" aria-labelledby="faq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p data-reveal class="eyebrow mb-6 text-signal-700">FAQ</p>
          <UiSplitText id="faq-title" tag="h2" text="Questions,|*answered.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
          <p data-reveal class="mt-6 text-mute-500">Something else on your mind? <NuxtLink to="/contact/" class="text-signal-700 underline underline-offset-4">Ask us directly.</NuxtLink></p>
        </div>
        <div class="lg:col-span-8">
          <UiFaqList :items="homeFaqs" />
        </div>
      </div>
    </section>
    <BlocksCtaBand />
  </div>
</template>
